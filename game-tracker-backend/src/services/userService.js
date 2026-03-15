const UserRepository = require('../repositories/UserRepository');
const UserDTO = require('../dtos/user.dto');

class UserService {
    constructor() {
        this.userRepository = new UserRepository();
    }

    async getUserProfile(userId) {
        const user = await this.userRepository.getById(userId);
        if (!user) {
            throw new Error('User not found');
        }
        return new UserDTO(user);
    }

    async getAllUsers() {
        const users = await this.userRepository.getAll();
        return users.map(user => new UserDTO(user));
    }

    async blockUser(userId) {
        const user = await this.userRepository.getById(userId);
        if (!user) {
            throw new Error('User not found');
        }
        if (user.roles.includes('admin')) {
            throw new Error('Cannot block admin user');
        }
        return this.userRepository.blockUser(userId);
    }

    async unblockUser(userId) {
        const user = await this.userRepository.getById(userId);
        if (!user) {
            throw new Error('User not found');
        }
        return this.userRepository.unblockUser(userId);
    }
}

module.exports = UserService;