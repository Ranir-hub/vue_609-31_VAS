import { apiClient } from './http';

export const ordersApi = {
  async getByUser(userId) {
    return apiClient.get('/orders', { params: { userId } });
  },

  create(userId, items) {
    return apiClient.post('/orders', { userId, items });
  }
}