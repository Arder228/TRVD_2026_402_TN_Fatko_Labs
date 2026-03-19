const GameService = require('../services/gameService');

class GameController {
    constructor() {
        this.gameService = new GameService();
    }

    /**
     * @swagger
     * /games:
     *   get:
     *     summary: Get all games with optional filters
     *     tags: [Games]
     *     parameters:
     *       - in: query
     *         name: genre
     *         schema:
     *           type: string
     *         description: Filter by genre
     *       - in: query
     *         name: minRating
     *         schema:
     *           type: number
     *         description: Minimum rating (0-10)
     *       - in: query
     *         name: year
     *         schema:
     *           type: integer
     *         description: Filter by release year
     *       - in: query
     *         name: search
     *         schema:
     *           type: string
     *         description: Search by title
     *     responses:
     *       200:
     *         description: List of games
     */
    getAllGames = async (req, res, next) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 9;
            const filters = {
                genre: req.query.genre,
                minRating: req.query.minRating,
                year: req.query.year,
                search: req.query.search
            };

            const result = await this.gameService.getGamesWithPagination(filters, page, limit);
            res.json(result);
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /games/{id}:
     *   get:
     *     summary: Get game by ID
     *     tags: [Games]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: Game details
     *       404:
     *         description: Game not found
     */
    getGameById = async (req, res, next) => {
        try {
            const game = await this.gameService.getGameById(req.params.id);
            res.json(game);
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /games:
     *   post:
     *     summary: Create a new game (admin only)
     *     tags: [Games]
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - title
     *               - genre
     *             properties:
     *               title:
     *                 type: string
     *               genre:
     *                 type: array
     *                 items:
     *                   type: string
     *               releaseYear:
     *                 type: integer
     *               developer:
     *                 type: string
     *               description:
     *                 type: string
     *     responses:
     *       201:
     *         description: Game created
     *       400:
     *         description: Validation error
     *       403:
     *         description: Not authorized as admin
     */
    createGame = async (req, res, next) => {
        try {
            const game = await this.gameService.createGame(req.body);
            res.status(201).json(game);
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /games/{id}:
     *   put:
     *     summary: Update game (admin only)
     *     tags: [Games]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *     responses:
     *       200:
     *         description: Game updated
     *       403:
     *         description: Not authorized as admin
     *       404:
     *         description: Game not found
     */
    updateGame = async (req, res, next) => {
        try {
            const game = await this.gameService.updateGame(req.params.id, req.body);
            res.json(game);
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /games/{id}:
     *   delete:
     *     summary: Delete game (admin only)
     *     tags: [Games]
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
     *         description: Game deleted
     *       403:
     *         description: Not authorized as admin
     *       404:
     *         description: Game not found
     */
    deleteGame = async (req, res, next) => {
        try {
            const result = await this.gameService.deleteGame(req.params.id);
            res.json(result);
        } catch (error) {
            next(error);
        }
    };
}

module.exports = GameController;