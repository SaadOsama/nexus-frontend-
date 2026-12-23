import axios from 'axios';
import { store } from '@/redux/slices/store';
import { logout } from '@/redux/slices/userSlices';

const rawBase = (import.meta.env.VITE_API_BASE_URL || 'https://nexus-backend-alpha-orpin.vercel.app/api').replace(/\uFEFF/g, '').trim().replace(/\/+$/, '');
const baseURL = rawBase.endsWith('/api') ? rawBase : `${rawBase}/api`;

const api = axios.create({
  baseURL: baseURL,
});

// Har request ke saath token attach karo
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nexus_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Agar token expire/invalid ho (401) to auto-logout + redirect
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      store.dispatch(logout());
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
