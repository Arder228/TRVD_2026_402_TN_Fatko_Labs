const ReviewRepository = require('../repositories/ReviewRepository');
const GameRepository = require('../repositories/GameRepository');
const UserGameRepository = require('../repositories/UserGameRepository');
const ReviewDTO = require('../dtos/review.dto');

class ReviewService {
    constructor() {
        this.reviewRepository = new ReviewRepository();
        this.gameRepository = new GameRepository();
        this.userGameRepository = new UserGameRepository();
    }

    async createReview(userId, reviewData) {
        const { gameId, rating, comment } = reviewData;

        const game = await this.gameRepository.getById(gameId);
        if (!game) {
            throw new Error('Game not found');
        }

        const existingReview = await this.reviewRepository.getUserReviewForGame(userId, gameId);
        if (existingReview) {
            throw new Error('You have already reviewed this game');
        }

        const review = await this.reviewRepository.create({
            userId,
            gameId,
            rating,
            comment
        });

        const avgRating = await this.reviewRepository.getAverageRatingForGame(gameId);
        await this.gameRepository.updateAverageRating(gameId, avgRating);

        const userGame = await this.userGameRepository.getUserGameEntry(userId, gameId);
        if (userGame) {
            await this.userGameRepository.updateRating(userId, gameId, rating);
        }

        return new ReviewDTO(review);
    }

    async getGameReviews(gameId) {
        const game = await this.gameRepository.getById(gameId);
        if (!game) {
            throw new Error('Game not found');
        }

        const reviews = await this.reviewRepository.getGameReviews(gameId);
        return reviews.map(review => new ReviewDTO(review));
    }

    async getUserReviews(userId) {
        const reviews = await this.reviewRepository.getUserReviews(userId);
        return reviews.map(review => new ReviewDTO(review));
    }

    async deleteReview(reviewId, userId, isAdmin = false) {
        const review = await this.reviewRepository.getById(reviewId);
        if (!review) {
            throw new Error('Review not found');
        }

        if (!isAdmin && review.userId.toString() !== userId.toString()) {
            throw new Error('You are not authorized to delete this review');
        }

        const gameId = review.gameId;
        await this.reviewRepository.delete(reviewId);

        const avgRating = await this.reviewRepository.getAverageRatingForGame(gameId);
        await this.gameRepository.updateAverageRating(gameId, avgRating);

        return { message: 'Review deleted successfully' };
    }
}

module.exports = ReviewService;