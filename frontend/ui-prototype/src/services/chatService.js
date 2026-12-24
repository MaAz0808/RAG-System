import api from "./api";

export const chatService = {
  async getChats(config = {}) {
    const response = await api.get("/chats", config);
    return response.data.chats;
  },

  async createChat(documentIds) {
    const response = await api.post("/chats", {
      documentIds,
    });

    return response.data.chat;
  },

  async getChat(chatId, config = {}) {
    const response = await api.get(
      `/chats/${chatId}`,
      config
    );

    return response.data.chat;
  },

  async sendMessage(chatId, question) {
    const response = await api.post(
      `/chats/${chatId}/messages`,
      { question }
    );

    return response.data.chat;
  },

  async renameChat(chatId, title) {
    const response = await api.patch(
      `/chats/${chatId}`,
      { title }
    );

    return response.data.chat;
  },

  async deleteChat(chatId) {
    const response = await api.delete(
      `/chats/${chatId}`
    );

    return response.data;
  },
};