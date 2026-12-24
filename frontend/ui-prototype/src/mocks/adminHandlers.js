import { http, HttpResponse, delay } from "msw";

import { getUsers, saveUsers } from "./mockData";
import { getDocuments } from "./storage/documentStore";
import { getChats } from "./storage/chatStore";

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
  };
}

function withAdmin(resolver) {
  return async (context) => {
    try {
      const token = context.request.headers
        .get("Authorization")
        ?.replace("Bearer ", "");

      const admin = getUsers().find(
        (user) =>
          token === `mock-token-${user.id}` &&
          user.status === "ACTIVE"
      );

      if (!admin) {
        return HttpResponse.json(
          { message: "Authentication required" },
          { status: 401 }
        );
      }

      if (admin.role !== "ADMIN") {
        return HttpResponse.json(
          { message: "Administrator access required" },
          { status: 403 }
        );
      }

      return await resolver(context);
    } catch (error) {
      console.error("Admin API error:", error);

      return HttpResponse.json(
        { message: "Unable to process admin request" },
        { status: 500 }
      );
    }
  };
}

export const adminHandlers = [
  // Admin dashboard statistics

  http.get(
    "/api/admin/overview",
    withAdmin(async () => {
      await delay(300);

      const users = getUsers();

      const students = users.filter(
        (user) => user.role === "USER"
      );

      const activity = await Promise.all(
        students.map(async (user) => {
          const [documents, chats] = await Promise.all([
            getDocuments(user.id),
            getChats(user.id),
          ]);

          return {
            documents: documents.length,
            conversations: chats.length,
            messages: chats.reduce(
              (total, chat) => total + chat.messageCount,
              0
            ),
          };
        })
      );

      return HttpResponse.json({
        totalUsers: students.length,

        activeUsers: students.filter(
          (user) => user.status === "ACTIVE"
        ).length,

        disabledUsers: students.filter(
          (user) => user.status !== "ACTIVE"
        ).length,

        totalAdmins: users.filter(
          (user) => user.role === "ADMIN"
        ).length,

        totalDocuments: activity.reduce(
          (total, item) => total + item.documents,
          0
        ),

        totalConversations: activity.reduce(
          (total, item) => total + item.conversations,
          0
        ),

        totalMessages: activity.reduce(
          (total, item) => total + item.messages,
          0
        ),

        mode: "MOCK",
      });
    })
  ),

  // Retrieve registered accounts

  http.get(
    "/api/admin/users",
    withAdmin(async () => {
      await delay(250);

      return HttpResponse.json({
        users: getUsers().map(publicUser),
      });
    })
  ),

  // Activate or disable a USER account

  http.patch(
    "/api/admin/users/:id/status",
    withAdmin(async ({ request, params }) => {
      await delay(350);

      let body;

      try {
        body = await request.json();
      } catch {
        return HttpResponse.json(
          { message: "Invalid request body" },
          { status: 400 }
        );
      }

      const status = body?.status;

      if (!["ACTIVE", "DISABLED"].includes(status)) {
        return HttpResponse.json(
          { message: "Invalid account status" },
          { status: 400 }
        );
      }

      const users = getUsers();

      const selectedUser = users.find(
        (user) => String(user.id) === String(params.id)
      );

      if (!selectedUser) {
        return HttpResponse.json(
          { message: "User not found" },
          { status: 404 }
        );
      }

      if (selectedUser.role !== "USER") {
        return HttpResponse.json(
          {
            message: "Administrator accounts cannot be modified here",
          },
          { status: 403 }
        );
      }

      const updatedUser = {
        ...selectedUser,
        status,
      };

      saveUsers(
        users.map((user) =>
          String(user.id) === String(params.id)
            ? updatedUser
            : user
        )
      );

      return HttpResponse.json({
        message: "Account status updated successfully",
        user: publicUser(updatedUser),
      });
    })
  ),
];