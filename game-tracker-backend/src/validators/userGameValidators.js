const { body, param } = require('express-validator');

const addGameValidator = [
    param('userId')
        .isMongoId().withMessage('Invalid user ID'),
    body('gameId')
        .isMongoId().withMessage('Invalid game ID'),
    body('status')
        .optional()
        .isIn(['want', 'playing', 'played']).withMessage('Status must be one of: want, playing, played')
];

const updateStatusValidator = [
    param('userId')
        .isMongoId().withMessage('Invalid user ID'),
    param('gameId')
        .isMongoId().withMessage('Invalid game ID'),
    body('status')
        .isIn(['want', 'playing', 'played']).withMessage('Status must be one of: want, playing, played')
];

const updateRatingValidator = [
    param('userId')
        .isMongoId().withMessage('Invalid user ID'),
    param('gameId')
        .isMongoId().withMessage('Invalid game ID'),
    body('rating')
        .isInt({ min: 0, max: 10 }).withMessage('Rating must be between 0 and 10')
];

module.exports = { addGameValidator, updateStatusValidator, updateRatingValidator };