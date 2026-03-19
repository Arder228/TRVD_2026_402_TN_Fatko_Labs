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

    async getGamesWithPagination(filters = {}, page = 1, limit = 9) {
        const filter = {};

        if (filters.genre) {
            filter.genre = filters.genre;
        }

        if (filters.minRating) {
            filter.averageRating = { $gte: parseFloat(filters.minRating) };
        }

        if (filters.year) {
            filter.releaseYear = parseInt(filters.year);
        }

        if (filters.search) {
            filter.title = { $regex: filters.search, $options: 'i' };
        }

        const skip = (page - 1) * limit;

        const total = await this.gameRepository.count(filter);

        const games = await this.gameRepository.model.find(filter).skip(skip).limit(limit);

        const totalPages = Math.ceil(total / limit);

        return {
            games: games.map(g => new GameDTO(g)),
            totalPages,
            currentPage: page,
            totalGames: total
        };
    }

    buildQuery(filters) {
        const query = {};
        if (filters.genre) query.genre = filters.genre;
        if (filters.minRating) query.averageRating = { $gte: parseFloat(filters.minRating) };
        if (filters.year) query.releaseYear = filters.year;
        if (filters.search) {
            query.title = { $regex: filters.search, $options: 'i' };
        }
        return query;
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