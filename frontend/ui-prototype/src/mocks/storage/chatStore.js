import { openDB } from "idb";

let databasePromise;

function getDatabase() {
  if (!databasePromise) {
    databasePromise = openDB("intellistudy_chats", 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains("chats")) {
          const store = db.createObjectStore("chats", {
            keyPath: "id",
          });

          store.createIndex("ownerId", "ownerId");
        }
      },
    });
  }

  return databasePromise;
}

// Create a new conversation.

export async function createChat(ownerId, documentIds) {
  const db = await getDatabase();

  const now = new Date().toISOString();

  const chat = {
    id: crypto.randomUUID(),
    ownerId: String(ownerId),
    title: "New conversation",
    documentIds: [...new Set(documentIds)],
    messages: [],
    createdAt: now,
    updatedAt: now,
  };

  await db.add("chats", chat);

  return chat;
}

// Retrieve conversations for the current user.

export async function getChats(ownerId) {
  const db = await getDatabase();

  const chats = await db.getAllFromIndex(
    "chats",
    "ownerId",
    String(ownerId)
  );

  return chats
    .map((chat) => ({
      id: chat.id,
      title: chat.title,
      documentIds: chat.documentIds,
      messageCount: chat.messages.length,
      createdAt: chat.createdAt,
      updatedAt: chat.updatedAt,
    }))
    .sort(
      (a, b) =>
        new Date(b.updatedAt) - new Date(a.updatedAt)
    );
}

// Retrieve one conversation.

export async function getChat(ownerId, chatId) {
  const db = await getDatabase();

  const chat = await db.get("chats", chatId);

  if (!chat || chat.ownerId !== String(ownerId)) {
    return null;
  }

  return chat;
}

// Store user question and assistant response.

export async function addMessages(
  ownerId,
  chatId,
  question,
  answer
) {
  const db = await getDatabase();

  const transaction = db.transaction(
    "chats",
    "readwrite"
  );

  const chat = await transaction.store.get(chatId);

  if (!chat || chat.ownerId !== String(ownerId)) {
    await transaction.done;
    return null;
  }

  const userMessage = {
    id: crypto.randomUUID(),
    role: "USER",
    content: question,
    createdAt: new Date().toISOString(),
  };

  const assistantMessage = {
    id: crypto.randomUUID(),
    role: "ASSISTANT",
    content: answer,
    citations: [],
    createdAt: new Date().toISOString(),
    mode: "MOCK",
  };

  if (chat.messages.length === 0) {
    chat.title =
      question.length > 45
        ? `${question.slice(0, 45)}...`
        : question;
  }

  chat.messages.push(
    userMessage,
    assistantMessage
  );

  chat.updatedAt = new Date().toISOString();

  await transaction.store.put(chat);

  await transaction.done;

  return chat;
}

// Rename a conversation.

export async function renameChat(
  ownerId,
  chatId,
  title
) {
  const db = await getDatabase();

  const transaction = db.transaction(
    "chats",
    "readwrite"
  );

  const chat = await transaction.store.get(chatId);

  if (!chat || chat.ownerId !== String(ownerId)) {
    await transaction.done;
    return null;
  }

  chat.title = title.trim();
  chat.updatedAt = new Date().toISOString();

  await transaction.store.put(chat);

  await transaction.done;

  return chat;
}

// Delete an existing conversation.

export async function deleteChat(ownerId, chatId) {
  const db = await getDatabase();

  const transaction = db.transaction(
    "chats",
    "readwrite"
  );

  const chat = await transaction.store.get(chatId);

  if (!chat || chat.ownerId !== String(ownerId)) {
    await transaction.done;
    return false;
  }

  await transaction.store.delete(chatId);

  await transaction.done;

  return true;
}