import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const login = (email, password) => api.post('/login', { email, password });
export const signup = (userData) => api.post('/signup', userData);
export const getProfile = () => api.get('/profile');
export const sendRequest = () => api.post('/sendRequest', {});
export const chatWithAI = (prompt) => api.post('/ai/chat', { prompt });

export default api;

