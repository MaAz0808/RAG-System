import api from "./api";

export const documentService = {
  async getDocuments(config = {}) {
    const response = await api.get("/documents", config);
    return response.data.documents;
  },

  async uploadDocuments(files) {
    const formData = new FormData();

    for (const file of files) {
      formData.append("files", file);
    }

    const response = await api.post(
      "/documents",
      formData,
      { timeout: 60000 }
    );

    return response.data;
  },

  async getDocument(id) {
    const response = await api.get(`/documents/${id}`);

    return response.data.document;
  },

  async getDocumentFile(id) {
    const response = await api.get(
      `/documents/${id}/file`,
      {
        responseType: "blob",
        timeout: 60000,
      }
    );

    return response.data;
  },

  async deleteDocument(id) {
    const response = await api.delete(`/documents/${id}`);

    return response.data;
  },
};