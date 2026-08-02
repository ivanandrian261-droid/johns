import api from './api';

export const botService = {
  getBots: async () => {
    const res = await api.get('/bots');
    return res.data;
  },
  createBot: async (data) => {
    const res = await api.post('/bots', data);
    return res.data;
  },
  updateBot: async (id, data) => {
    const res = await api.put(`/bots/${id}`, data);
    return res.data;
  },
  deleteBot: async (id) => {
    await api.delete(`/bots/${id}`);
    return true;
  },
  startBot: async (id) => {
    const res = await api.post(`/bots/${id}/start`);
    return res.data;
  },
  stopBot: async (id) => {
    const res = await api.post(`/bots/${id}/stop`);
    return res.data;
  },
};
