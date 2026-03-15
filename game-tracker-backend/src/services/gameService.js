const GameRepository = require('../repositories/GameRepository');
const GameDTO = require('../dtos/game.dto');

class GameService {
    constructor() {
        this.gameRepository = new GameRepository();
    }

    async getAllGames(filters = {}) {
        const games = await this.gameRepository.filterGames(filters);
        return games.map(game => new GameDTO(game));
    }

    async getGameById(gameId) {
        const game = await this.gameRepository.getById(gameId);
        if (!game) {
            throw new Error('Game not found');
        }
        return new GameDTO(game);
    }

    async searchGames(searchTerm) {
        const games = await this.gameRepository.searchGames(searchTerm);
        return games.map(game => new GameDTO(game));
    }

    async createGame(gameData) {
        const existingGame = await this.gameRepository.findByTitle(gameData.title);
        if (existingGame) {
            throw new Error('Game with this title already exists');
        }
        const game = await this.gameRepository.create(gameData);
        return new GameDTO(game);
    }

    async updateGame(gameId, gameData) {
        const game = await this.gameRepository.getById(gameId);
        if (!game) {
            throw new Error('Game not found');
        }
        if (gameData.title && gameData.title !== game.title) {
            const existingGame = await this.gameRepository.findByTitle(gameData.title);
            if (existingGame) {
                throw new Error('Game with this title already exists');
            }
        }
        const updatedGame = await this.gameRepository.update(gameId, gameData);
        return new GameDTO(updatedGame);
    }

    async deleteGame(gameId) {
        const game = await this.gameRepository.getById(gameId);
        if (!game) {
            throw new Error('Game not found');
        }
        await this.gameRepository.delete(gameId);
        return { message: 'Game deleted successfully' };
    }
}

module.exports = GameService;