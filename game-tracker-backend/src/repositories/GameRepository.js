const BaseRepository = require('./BaseRepository');
const Game = require('../models/Game');

class GameRepository extends BaseRepository {
    constructor() {
        super(Game);
    }

    async findByTitle(title) {
        return this.getOne({ title });
    }

    async searchGames(searchTerm) {
        return this.getAll({
            title: { $regex: searchTerm, $options: 'i' }
        });
    }

    async filterGames({ genre, minRating, year }) {
        const filter = {};
        if (genre) filter.genre = genre;
        if (minRating) filter.averageRating = { $gte: parseFloat(minRating) };
        if (year) filter.releaseYear = year;
        return this.getAll(filter);
    }

    async updateAverageRating(gameId, avgRating) {
        return this.update(gameId, { averageRating: avgRating });
    }
}

module.exports = GameRepository;