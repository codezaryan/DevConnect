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
export const getProfile = () => api.get('/profile/view');
export const updateProfile = (data) => api.patch('/profile/edit', data);
export const logout = () => api.post('/logout', {});
export const sendRequest = () => api.post('/request', {});
export const chatWithAI = (prompt) => api.post('/ai', { prompt });

export default api;

