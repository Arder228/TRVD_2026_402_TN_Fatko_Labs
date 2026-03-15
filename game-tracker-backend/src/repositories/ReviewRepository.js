const BaseRepository = require('./BaseRepository');
const Review = require('../models/Review');

class ReviewRepository extends BaseRepository {
    constructor() {
        super(Review);
    }

    async getGameReviews(gameId) {
        return this.getAll({ gameId }, 'userId');
    }

    async getUserReviewForGame(userId, gameId) {
        return this.getOne({ userId, gameId });
    }

    async getUserReviews(userId) {
        return this.getAll({ userId }, 'gameId');
    }

    async getAverageRatingForGame(gameId) {
        const result = await this.model.aggregate([
            { $match: { gameId: gameId } },
            { $group: { _id: '$gameId', avgRating: { $avg: '$rating' } } }
        ]);
        return result.length > 0 ? result[0].avgRating : 0;
    }
}

module.exports = ReviewRepository;