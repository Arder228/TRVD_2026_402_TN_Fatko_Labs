const BaseRepository = require('./BaseRepository');
const UserGame = require('../models/UserGame');

class UserGameRepository extends BaseRepository {
    constructor() {
        super(UserGame);
    }

    async getUserGames(userId) {
        return this.getAll({ userId }, 'gameId');
    }

    async getUserGameEntry(userId, gameId) {
        return this.getOne({ userId, gameId }, 'gameId');
    }

    async updateStatus(userId, gameId, status) {
        return this.updateOne({ userId, gameId }, { status });
    }

    async updateRating(userId, gameId, rating) {
        return this.updateOne({ userId, gameId }, { rating });
    }

    async deleteUserGame(userId, gameId) {
        return this.deleteOne({ userId, gameId });
    }
}

module.exports = UserGameRepository;