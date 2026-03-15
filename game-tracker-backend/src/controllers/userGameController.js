const UserGameService = require('../services/userGameService');

class UserGameController {
    constructor() {
        this.userGameService = new UserGameService();
    }

    /**
     * @swagger
     * /users/{userId}/games:
     *   post:
     *     summary: Add game to user's list
     *     tags: [UserGames]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: userId
     *         required: true
     *         schema:
     *           type: string
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - gameId
     *             properties:
     *               gameId:
     *                 type: string
     *               status:
     *                 type: string
     *                 enum: [want, playing, played]
     *                 default: want
     *     responses:
     *       201:
     *         description: Game added to list
     *       400:
     *         description: Game already added
     *       404:
     *         description: Game not found
     */
    addGame = async (req, res, next) => {
        try {
            const { userId } = req.params;
            const { gameId, status } = req.body;

            // Перевірка чи користувач додає гру собі
            if (req.user._id.toString() !== userId && !req.user.roles.includes('admin')) {
                return res.status(403).json({ message: 'You can only add games to your own list' });
            }

            const entry = await this.userGameService.addGameToUser(userId, gameId, status);
            res.status(201).json(entry);
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /users/{userId}/games:
     *   get:
     *     summary: Get user's game list
     *     tags: [UserGames]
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
     *         description: User's game list
     */
    getUserGames = async (req, res, next) => {
        try {
            const { userId } = req.params;

            // Перевірка доступу
            if (req.user._id.toString() !== userId && !req.user.roles.includes('admin')) {
                return res.status(403).json({ message: 'You can only view your own game list' });
            }

            const games = await this.userGameService.getUserGames(userId);
            res.json(games);
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /users/{userId}/games/{gameId}/status:
     *   patch:
     *     summary: Update game status
     *     tags: [UserGames]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: userId
     *         required: true
     *         schema:
     *           type: string
     *       - in: path
     *         name: gameId
     *         required: true
     *         schema:
     *           type: string
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - status
     *             properties:
     *               status:
     *                 type: string
     *                 enum: [want, playing, played]
     *     responses:
     *       200:
     *         description: Status updated
     *       404:
     *         description: Entry not found
     */
    updateStatus = async (req, res, next) => {
        try {
            const { userId, gameId } = req.params;
            const { status } = req.body;

            if (req.user._id.toString() !== userId && !req.user.roles.includes('admin')) {
                return res.status(403).json({ message: 'You can only update your own game list' });
            }

            const entry = await this.userGameService.updateStatus(userId, gameId, status);
            res.json(entry);
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /users/{userId}/games/{gameId}:
     *   delete:
     *     summary: Remove game from user's list
     *     tags: [UserGames]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: userId
     *         required: true
     *         schema:
     *           type: string
     *       - in: path
     *         name: gameId
     *         required: true
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: Game removed
     *       404:
     *         description: Entry not found
     */
    removeGame = async (req, res, next) => {
        try {
            const { userId, gameId } = req.params;

            if (req.user._id.toString() !== userId && !req.user.roles.includes('admin')) {
                return res.status(403).json({ message: 'You can only remove games from your own list' });
            }

            const result = await this.userGameService.removeGameFromUser(userId, gameId);
            res.json(result);
        } catch (error) {
            next(error);
        }
    };
}

module.exports = UserGameController;