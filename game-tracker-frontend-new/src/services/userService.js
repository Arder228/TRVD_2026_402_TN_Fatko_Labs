import api from './api';

export default {
    getAllUsers: () => api.get('/users'),
    blockUser: (userId) => api.patch(`/users/${userId}/block`),
    unblockUser: (userId) => api.patch(`/users/${userId}/unblock`),
};