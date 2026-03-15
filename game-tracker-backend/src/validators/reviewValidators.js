const { body, param } = require('express-validator');

const createReviewValidator = [
    body('gameId')
        .isMongoId().withMessage('Invalid game ID'),
    body('rating')
        .isInt({ min: 0, max: 10 }).withMessage('Rating must be between 0 and 10'),
    body('comment')
        .optional()
        .isLength({ max: 1000 }).withMessage('Comment cannot exceed 1000 characters')
];

const deleteReviewValidator = [
    param('id')
        .isMongoId().withMessage('Invalid review ID')
];

module.exports = { createReviewValidator, deleteReviewValidator };