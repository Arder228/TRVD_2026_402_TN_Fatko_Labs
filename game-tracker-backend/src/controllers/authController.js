const AuthService = require('../services/authService');
const AuthResponseDTO = require('../dtos/auth.dto');

class AuthController {
    constructor() {
        this.authService = new AuthService();
    }

    /**
     * @swagger
     * /auth/register:
     *   post:
     *     summary: Register a new user
     *     tags: [Auth]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - username
     *               - email
     *               - password
     *             properties:
     *               username:
     *                 type: string
     *               email:
     *                 type: string
     *               password:
     *                 type: string
     *     responses:
     *       201:
     *         description: User registered successfully
     *       400:
     *         description: Validation error or user already exists
     */
    register = async (req, res, next) => {
        try {
            const user = await this.authService.register(req.body);
            res.status(201).json({
                message: 'User registered successfully',
                userId: user._id
            });
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /auth/login:
     *   post:
     *     summary: Login user
     *     tags: [Auth]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - email
     *               - password
     *             properties:
     *               email:
     *                 type: string
     *               password:
     *                 type: string
     *     responses:
     *       200:
     *         description: Login successful
     *       401:
     *         description: Invalid credentials
     */
    login = async (req, res, next) => {
        try {
            const { email, password } = req.body;
            const { user, token } = await this.authService.login(email, password);

            res.json(new AuthResponseDTO(user, token));
        } catch (error) {
            next(error);
        }
    };

    /**
     * @swagger
     * /auth/me:
     *   get:
     *     summary: Get current user profile
     *     tags: [Auth]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: User profile
     *       401:
     *         description: Not authorized
     */
    getMe = async (req, res, next) => {
        try {
            res.json(req.user);
        } catch (error) {
            next(error);
        }
    };
}

module.exports = AuthController;