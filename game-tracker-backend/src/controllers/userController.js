const UserService = require('../services/userService');
const UserDTO = require('../dtos/user.dto');

class UserController {
    constructor() {
        this.userService = new UserService();
    }

    /**
     * @swagger
     * /users:
     *   get:
     *     summary: Get all users (admin only)
     *     tags: [Users]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: List of users
     *       403:
     *         description: Not authorized as admin
     */
    getAllUsers = async (req, res, next) => {
        try {
            const users = await this.userService.getAllUsers();
            res.json(users);
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /users/{id}:
     *   get:
     *     summary: Get user by ID
     *     tags: [Users]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: User profile
     *       404:
     *         description: User not found
     */
    getUserById = async (req, res, next) => {
        try {
            const user = await this.userService.getUserProfile(req.params.id);
            res.json(user);
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /users/{id}/block:
     *   patch:
     *     summary: Block user (admin only)
     *     tags: [Users]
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
     *         description: User blocked successfully
     *       403:
     *         description: Not authorized as admin
     *       404:
     *         description: User not found
     */
    blockUser = async (req, res, next) => {
        try {
            const user = await this.userService.blockUser(req.params.id);
            res.json({ message: 'User blocked successfully', user: new UserDTO(user) });
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /users/{id}/unblock:
     *   patch:
     *     summary: Unblock user (admin only)
     *     tags: [Users]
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
     *         description: User unblocked successfully
     *       403:
     *         description: Not authorized as admin
     *       404:
     *         description: User not found
     */
    unblockUser = async (req, res, next) => {
        try {
            const user = await this.userService.unblockUser(req.params.id);
            res.json({ message: 'User unblocked successfully', user: new UserDTO(user) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = UserController;