const BaseRepository = require('./BaseRepository');
const User = require('../models/User');

class UserRepository extends BaseRepository {
    constructor() {
        super(User);
    }

    async findByEmail(email) {
        return this.getOne({ email });
    }

    async findByUsername(username) {
        return this.getOne({ username });
    }

    async blockUser(userId) {
        return this.update(userId, { isBlocked: true });
    }

    async unblockUser(userId) {
        return this.update(userId, { isBlocked: false });
    }
}

module.exports = UserRepository;