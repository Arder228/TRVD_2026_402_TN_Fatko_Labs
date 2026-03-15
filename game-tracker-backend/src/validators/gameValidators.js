const { body, query } = require('express-validator');

const createGameValidator = [
    body('title')
        .notEmpty().withMessage('Game title is required')
        .isLength({ min: 2, max: 100 }).withMessage('Title must be between 2 and 100 characters'),
    body('genre')
        .isArray({ min: 1 }).withMessage('At least one genre is required')
        .custom((genres) => {
            if (!genres.every(g => typeof g === 'string')) {
                throw new Error('All genres must be strings');
            }
            return true;
        }),
    body('releaseYear')
        .optional()
        .isInt({ min: 1950, max: new Date().getFullYear() })
        .withMessage(`Release year must be between 1950 and ${new Date().getFullYear()}`),
    body('developer')
        .optional()
        .isString().withMessage('Developer must be a string'),
    body('description')
        .optional()
        .isLength({ max: 2000 }).withMessage('Description cannot exceed 2000 characters')
];

const updateGameValidator = [
    body('title')
        .optional()
        .isLength({ min: 2, max: 100 }).withMessage('Title must be between 2 and 100 characters'),
    body('genre')
        .optional()
        .isArray({ min: 1 }).withMessage('At least one genre is required'),
    body('releaseYear')
        .optional()
        .isInt({ min: 1950, max: new Date().getFullYear() })
        .withMessage(`Release year must be between 1950 and ${new Date().getFullYear()}`)
];

const filterGamesValidator = [
    query('genre')
        .optional()
        .isString().withMessage('Genre must be a string'),
    query('minRating')
        .optional()
        .isFloat({ min: 0, max: 10 }).withMessage('minRating must be between 0 and 10'),
    query('year')
        .optional()
        .isInt({ min: 1950 }).withMessage('Year must be a valid number')
];

module.exports = { createGameValidator, updateGameValidator, filterGamesValidator };