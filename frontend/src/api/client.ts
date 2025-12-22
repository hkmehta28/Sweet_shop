import axios from 'axios';

const client = axios.create({
  // Force using the working backend URL (ignoring Vercel env var for now)
  baseURL: 'https://sweet-shop-backend-a94t.onrender.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

client.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('admin_token') || localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default client;
