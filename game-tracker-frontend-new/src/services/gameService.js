import api from './api';

export default {
    getGames: (params) => api.get('/games', { params }),
    getGameById: (id) => api.get(`/games/${id}`),
    createGame: (data) => api.post('/games', data),
    updateGame: (id, data) => api.put(`/games/${id}`, data),
    deleteGame: (id) => api.delete(`/games/${id}`),
};