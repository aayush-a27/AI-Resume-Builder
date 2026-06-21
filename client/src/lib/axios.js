import axios from 'axios';
import { API_URL } from '@/lib/constants';

const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

import Cookies from 'js-cookie';

api.interceptors.request.use((config) => {
  const token = Cookies.get('resumind_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error.response?.data || error),
);

export default api;
