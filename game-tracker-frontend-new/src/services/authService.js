import api from './api';

export default {
    register: (userData) => api.post('/auth/register', userData),
    login: (credentials) => api.post('/auth/login', credentials),
    logout: (refreshToken) => api.post('/auth/logout', { refreshToken }),
    refreshToken: (token) => api.post('/auth/refresh', { refreshToken: token }),
    getProfile: () => api.get('/auth/me'),
};