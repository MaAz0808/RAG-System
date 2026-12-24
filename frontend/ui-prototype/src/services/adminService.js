import api from "./api";

export const adminService = {
  async getOverview(config = {}) {
    const response = await api.get(
      "/admin/overview",
      config
    );

    return response.data;
  },

  async getUsers(config = {}) {
    const response = await api.get(
      "/admin/users",
      config
    );

    return response.data.users;
  },

  async updateUserStatus(userId, status) {
    const response = await api.patch(
      `/admin/users/${userId}/status`,
      { status }
    );

    return response.data;
  },
};