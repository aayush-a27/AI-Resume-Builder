import api from '@/lib/axios';

export const summaryApi = {
  generate: (payload) => api.post('/ai/summary', payload),
};
