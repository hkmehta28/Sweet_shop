import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:4000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

client.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('admin_token') || localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default client;
