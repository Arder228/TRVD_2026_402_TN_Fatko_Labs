const express = require('express');
const GameController = require('../controllers/gameController');
const { protect, admin } = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');
const { createGameValidator, updateGameValidator, filterGamesValidator } = require('../validators/gameValidators');

const router = express.Router();
const gameController = new GameController();

router.get('/', filterGamesValidator, validate, gameController.getAllGames);
router.get('/:id', gameController.getGameById);
router.post('/', protect, admin, createGameValidator, validate, gameController.createGame);
router.put('/:id', protect, admin, updateGameValidator, validate, gameController.updateGame);
router.delete('/:id', protect, admin, gameController.deleteGame);

module.exports = router;