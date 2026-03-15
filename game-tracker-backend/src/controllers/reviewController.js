const ReviewService = require('../services/reviewService');

class ReviewController {
    constructor() {
        this.reviewService = new ReviewService();
    }

    /**
     * @swagger
     * /reviews:
     *   post:
     *     summary: Create a review
     *     tags: [Reviews]
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - gameId
     *               - rating
     *             properties:
     *               gameId:
     *                 type: string
     *               rating:
     *                 type: integer
     *                 minimum: 0
     *                 maximum: 10
     *               comment:
     *                 type: string
     *     responses:
     *       201:
     *         description: Review created
     *       400:
     *         description: Already reviewed this game
     */
    createReview = async (req, res, next) => {
        try {
            const userId = req.user._id;
            const review = await this.reviewService.createReview(userId, req.body);
            res.status(201).json(review);
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /games/{gameId}/reviews:
     *   get:
     *     summary: Get all reviews for a game
     *     tags: [Reviews]
     *     parameters:
     *       - in: path
     *         name: gameId
     *         required: true
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: List of reviews
     *       404:
     *         description: Game not found
     */
    getGameReviews = async (req, res, next) => {
        try {
            const reviews = await this.reviewService.getGameReviews(req.params.gameId);
            res.json(reviews);
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /users/{userId}/reviews:
     *   get:
     *     summary: Get all reviews by a user
     *     tags: [Reviews]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: userId
     *         required: true
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: List of user's reviews
     */
    getUserReviews = async (req, res, next) => {
        try {
            const { userId } = req.params;

            if (req.user._id.toString() !== userId && !req.user.roles.includes('admin')) {
                return res.status(403).json({ message: 'You can only view your own reviews' });
            }

            const reviews = await this.reviewService.getUserReviews(userId);
            res.json(reviews);
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /reviews/{id}:
     *   delete:
     *     summary: Delete a review
     *     tags: [Reviews]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: Review deleted
     *       403:
     *         description: Not authorized
     *       404:
     *         description: Review not found
     */
    deleteReview = async (req, res, next) => {
        try {
            const userId = req.user._id;
            const isAdmin = req.user.roles.includes('admin');

            const result = await this.reviewService.deleteReview(req.params.id, userId, isAdmin);
            res.json(result);
        } catch (error) {
            next(error);
        }
    };
}

module.exports = ReviewController;