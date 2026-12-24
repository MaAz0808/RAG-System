
import { http, HttpResponse, delay } from "msw";
import { getUsers, saveUsers } from "./mockData";
import { documentHandlers } from "./documentHandlers";
import { chatHandlers } from "./chatHandlers";
import { adminHandlers } from "./adminHandlers";

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
  };
}

export const handlers = [

  // LOGIN API

  http.post("/api/auth/login", async ({ request }) => {
    await delay(600);

    const { email, password } = await request.json();

    const user = getUsers().find(
      (item) =>
        item.email === email?.trim().toLowerCase() &&
        item.password === password
    );

    if (!user) {
      return HttpResponse.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }

    if (user.status !== "ACTIVE") {
      return HttpResponse.json(
        { message: "Your account is disabled" },
        { status: 403 }
      );
    }

    return HttpResponse.json({
      message: "Login successful",
      token: `mock-token-${user.id}`,
      user: publicUser(user),
    });
  }),

  // REGISTRATION API

  http.post("/api/auth/register", async ({ request }) => {
    await delay(600);

    const { name, email, password } = await request.json();

    if (!name?.trim() || !email?.trim() || !password) {
      return HttpResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return HttpResponse.json(
        { message: "Enter a valid email address" },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return HttpResponse.json(
        { message: "Password must contain at least 8 characters" },
        { status: 400 }
      );
    }

    const users = getUsers();
    const normalizedEmail = email.trim().toLowerCase();

    if (users.some((user) => user.email === normalizedEmail)) {
      return HttpResponse.json(
        { message: "Email already registered" },
        { status: 409 }
      );
    }

    const newUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: "USER",
      status: "ACTIVE",
    };

    saveUsers([...users, newUser]);

    return HttpResponse.json(
      {
        message: "Registration successful",
        user: publicUser(newUser),
      },
      { status: 201 }
    );
  }),

  // CURRENT USER API

  http.get("/api/auth/me", ({ request }) => {
    const token = request.headers
      .get("Authorization")
      ?.replace("Bearer ", "");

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

    return HttpResponse.json(publicUser(user));
  }),

  // LOGOUT API

  http.post("/api/auth/logout", () => {
    return HttpResponse.json({
      message: "Logout successful",
    });
  }),

  // HEALTH CHECK API

  http.get("/api/health", () => {
    return HttpResponse.json({
      status: "UP",
      mode: "MOCK",
      service: "IntelliStudy API",
    });
  }),

  //document handlers
  ...documentHandlers,

  //chat handlers
  ...chatHandlers,

  //admin handlers
  ...adminHandlers,
];
