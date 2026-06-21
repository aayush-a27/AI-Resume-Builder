import api from '@/lib/axios';

export const resumeApi = {
  list: () => api.get('/resumes'),
  get: (id) => api.get(`/resumes/${id}`),
  create: (data) => api.post('/resumes', data),
  update: (id, data) => api.patch(`/resumes/${id}`, data),
  delete: (id) => api.delete(`/resumes/${id}`),
};
