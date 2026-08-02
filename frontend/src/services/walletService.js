import api from './api';

export const walletService = {
  getBalance: async () => {
    const res = await api.get('/wallet');
    return res.data;
  },
  getTransactions: async (limit = 50, offset = 0) => {
    const res = await api.get(`/wallet/transactions?limit=${limit}&offset=${offset}`);
    return res.data;
  },
  deposit: async (amount, paymentMethod) => {
    const res = await api.post('/wallet/deposit', { amount, paymentMethod });
    return res.data;
  },
  withdraw: async (amount, walletAddress) => {
    const res = await api.post('/wallet/withdraw', { amount, walletAddress });
    return res.data;
  },
};
