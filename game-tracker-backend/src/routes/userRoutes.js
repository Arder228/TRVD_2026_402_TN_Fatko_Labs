const express = require('express');
const UserController = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();
const userController = new UserController();

router.get('/', protect, admin, userController.getAllUsers);
router.get('/:id', protect, userController.getUserById);
router.patch('/:id/block', protect, admin, userController.blockUser);
router.patch('/:id/unblock', protect, admin, userController.unblockUser);

module.exports = router;