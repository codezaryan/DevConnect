import axios from 'axios';

const api = axios.create({
  baseURL: 'https://devtinder-st4k.onrender.com',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const login = (email, password) => api.post('/login', { email, password });
export const signup = (userData) => api.post('/signup', userData);
export const getProfile = () => api.get('/profile');
export const sendRequest = () => api.post('/request', {});
export const chatWithAI = (prompt) => api.post('/ai', { prompt });

export default api;

