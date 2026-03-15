const UserGameRepository = require('../repositories/UserGameRepository');
const GameRepository = require('../repositories/GameRepository');
const UserGameDTO = require('../dtos/userGame.dto');

class UserGameService {
    constructor() {
        this.userGameRepository = new UserGameRepository();
        this.gameRepository = new GameRepository();
    }

    async addGameToUser(userId, gameId, status = 'want') {
        const game = await this.gameRepository.getById(gameId);
        if (!game) {
            throw new Error('Game not found');
        }

        const existing = await this.userGameRepository.getUserGameEntry(userId, gameId);
        if (existing) {
            throw new Error('Game already added to user list');
        }

        const userGame = await this.userGameRepository.create({
            userId,
            gameId,
            status
        });

        return new UserGameDTO(userGame);
    }

    async updateStatus(userId, gameId, status) {
        const entry = await this.userGameRepository.getUserGameEntry(userId, gameId);
        if (!entry) {
            throw new Error('Game entry not found');
        }

        const updated = await this.userGameRepository.updateStatus(userId, gameId, status);
        return new UserGameDTO(updated);
    }

    async updateRating(userId, gameId, rating) {
        const entry = await this.userGameRepository.getUserGameEntry(userId, gameId);
        if (!entry) {
            throw new Error('Game entry not found');
        }

        const updated = await this.userGameRepository.updateRating(userId, gameId, rating);
        return new UserGameDTO(updated);
    }

    async getUserGames(userId) {
        const userGames = await this.userGameRepository.getUserGames(userId);
        return userGames.map(ug => new UserGameDTO(ug));
    }

    async removeGameFromUser(userId, gameId) {
        const entry = await this.userGameRepository.getUserGameEntry(userId, gameId);
        if (!entry) {
            throw new Error('Game entry not found');
        }

        await this.userGameRepository.deleteUserGame(userId, gameId);
        return { message: 'Game removed from user list' };
    }
}

module.exports = UserGameService;