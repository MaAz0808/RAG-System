import { http, HttpResponse, delay } from "msw";

import { getUsers } from "./mockData";
import { getDocuments } from "./storage/documentStore";

import {
  createChat,
  getChats,
  getChat,
  addMessages,
  renameChat,
  deleteChat,
} from "./storage/chatStore";

function withChatUser(resolver) {
  return async (context) => {
    try {
      const authorization =
        context.request.headers.get("Authorization");

      const token = authorization?.startsWith("Bearer ")
        ? authorization.slice(7)
        : null;

      const user = getUsers().find(
        (item) =>
          token === `mock-token-${item.id}` &&
          item.status === "ACTIVE"
      );

      if (!user) {
        return HttpResponse.json(
          { message: "Unauthorized" },
          { status: 401 }
        );
      }

      if (user.role !== "USER") {
        return HttpResponse.json(
          { message: "Access denied" },
          { status: 403 }
        );
      }

      return await resolver({
        ...context,
        user,
      });

    } catch (error) {
      console.error("Chat API error:", error);

      return HttpResponse.json(
        { message: "Unable to complete chat operation" },
        { status: 500 }
      );
    }
  };
}

async function readBody(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export const chatHandlers = [

  // CREATE A NEW CHAT

  http.post(
    "/api/chats",
    withChatUser(async ({ request, user }) => {
      await delay(300);

      const body = await readBody(request);

      const documentIds = body?.documentIds;

      if (
        !Array.isArray(documentIds) ||
        documentIds.length === 0 ||
        documentIds.some(
          (id) => typeof id !== "string" || !id
        )
      ) {
        return HttpResponse.json(
          { message: "Select at least one document" },
          { status: 400 }
        );
      }

      const documents = await getDocuments(user.id);

      const allowedIds = new Set(
        documents.map((document) => document.id)
      );

      const selectedIds = [...new Set(documentIds)];

      const invalidDocument = selectedIds.some(
        (id) => !allowedIds.has(id)
      );

      if (invalidDocument) {
        return HttpResponse.json(
          { message: "One or more documents are unavailable" },
          { status: 400 }
        );
      }

      const chat = await createChat(
        user.id,
        selectedIds
      );

      return HttpResponse.json(
        {
          message: "Conversation created",
          chat,
        },
        { status: 201 }
      );
    })
  ),


  // GET ALL CONVERSATIONS

  http.get(
    "/api/chats",
    withChatUser(async ({ user }) => {
      await delay(200);

      const chats = await getChats(user.id);

      return HttpResponse.json({
        chats,
      });
    })
  ),


  // GET A PARTICULAR CONVERSATION

  http.get(
    "/api/chats/:id",
    withChatUser(async ({ params, user }) => {
      const chat = await getChat(
        user.id,
        params.id
      );

      if (!chat) {
        return HttpResponse.json(
          { message: "Conversation not found" },
          { status: 404 }
        );
      }

      return HttpResponse.json({
        chat,
      });
    })
  ),


  // SEND A MESSAGE

  http.post(
    "/api/chats/:id/messages",
    withChatUser(async ({ request, params, user }) => {
      await delay(800);

      const body = await readBody(request);

      const question =
        typeof body?.question === "string"
          ? body.question.trim()
          : "";

      if (!question) {
        return HttpResponse.json(
          { message: "Please enter a question" },
          { status: 400 }
        );
      }

      if (question.length > 3000) {
        return HttpResponse.json(
          { message: "Question exceeds 3000 characters" },
          { status: 400 }
        );
      }

      const chat = await getChat(
        user.id,
        params.id
      );

      if (!chat) {
        return HttpResponse.json(
          { message: "Conversation not found" },
          { status: 404 }
        );
      }

      const documents = await getDocuments(user.id);

      const selectedDocuments = documents.filter(
        (document) =>
          chat.documentIds.includes(document.id)
      );

      if (
        selectedDocuments.length !==
        chat.documentIds.length
      ) {
        return HttpResponse.json(
          {
            message:
              "A selected document is no longer available. Start a new conversation.",
          },
          { status: 409 }
        );
      }

      // Simulated response for frontend testing.
      // Actual retrieval and AI generation are pending.

      const answer =
        `Your question has been received with ` +
        `${selectedDocuments.length} selected document(s).\n\n` +
        `This is a mock response for testing the chat interface. ` +
        `Actual document retrieval and AI-generated answers ` +
        `will be available after RAG integration.`;

      const updatedChat = await addMessages(
        user.id,
        params.id,
        question,
        answer
      );

      if (!updatedChat) {
        return HttpResponse.json(
          { message: "Conversation not found" },
          { status: 404 }
        );
      }

      return HttpResponse.json(
        {
          message: "Message added successfully",
          mode: "MOCK",
          chat: updatedChat,
        },
        { status: 201 }
      );
    })
  ),


  // RENAME A CONVERSATION

  http.patch(
    "/api/chats/:id",
    withChatUser(async ({ request, params, user }) => {
      const body = await readBody(request);

      const title =
        typeof body?.title === "string"
          ? body.title.trim()
          : "";

      if (!title || title.length > 100) {
        return HttpResponse.json(
          {
            message:
              "Enter a title between 1 and 100 characters",
          },
          { status: 400 }
        );
      }

      const chat = await renameChat(
        user.id,
        params.id,
        title
      );

      if (!chat) {
        return HttpResponse.json(
          { message: "Conversation not found" },
          { status: 404 }
        );
      }

      return HttpResponse.json({
        message: "Conversation renamed successfully",
        chat,
      });
    })
  ),


  // DELETE A CONVERSATION

  http.delete(
    "/api/chats/:id",
    withChatUser(async ({ params, user }) => {
      await delay(300);

      const deleted = await deleteChat(
        user.id,
        params.id
      );

      if (!deleted) {
        return HttpResponse.json(
          { message: "Conversation not found" },
          { status: 404 }
        );
      }

      return HttpResponse.json({
        message: "Conversation deleted successfully",
      });
    })
  ),
];