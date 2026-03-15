const express = require('express');
const ReviewController = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');
const { createReviewValidator, deleteReviewValidator } = require('../validators/reviewValidators');

const router = express.Router();
const reviewController = new ReviewController();

router.post('/', protect, createReviewValidator, validate, reviewController.createReview);
router.get('/games/:gameId/reviews', reviewController.getGameReviews);
router.get('/users/:userId/reviews', protect, reviewController.getUserReviews);
router.delete('/:id', protect, deleteReviewValidator, validate, reviewController.deleteReview);

module.exports = router;