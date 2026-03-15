const express = require('express');
const UserGameController = require('../controllers/userGameController');
const { protect } = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');
const { addGameValidator, updateStatusValidator } = require('../validators/userGameValidators');

const router = express.Router();
const userGameController = new UserGameController();

router.post('/:userId/games', protect, addGameValidator, validate, userGameController.addGame);
router.get('/:userId/games', protect, userGameController.getUserGames);
router.patch('/:userId/games/:gameId/status', protect, updateStatusValidator, validate, userGameController.updateStatus);
router.delete('/:userId/games/:gameId', protect, userGameController.removeGame);

module.exports = router;