const UserRepository = require('../repositories/UserRepository');
const RefreshToken = require('../models/RefreshToken');
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class AuthService {
    constructor() {
        this.userRepository = new UserRepository();
    }

    async register(userData) {
        const { username, email, password } = userData;

        const existingUser = await this.userRepository.findByEmail(email);
        if (existingUser) {
            throw new Error('User with this email already exists');
        }

        const existingUsername = await this.userRepository.findByUsername(username);
        if (existingUsername) {
            throw new Error('Username already taken');
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await this.userRepository.create({
            username,
            email,
            passwordHash
        });

        return user;
    }

    async login(email, password) {
        const user = await this.userRepository.findByEmail(email);
        if (!user) throw new Error('Invalid credentials');
        if (user.isBlocked) throw new Error('Your account has been blocked');

        const isValid = await bcrypt.compare(password, user.passwordHash);
        if (!isValid) throw new Error('Invalid credentials');

        const accessToken = jwt.sign(
            { userId: user._id, email: user.email, roles: user.roles },
            process.env.JWT_SECRET,
            { expiresIn: '15m' }
        );

        const refreshToken = await RefreshToken.createToken(user._id);

        return { user, accessToken, refreshToken };
    }

    async refreshAccessToken(refreshTokenValue) {
        const tokenDoc = await RefreshToken.findValidToken(refreshTokenValue);
        if (!tokenDoc) throw new Error('Invalid or expired refresh token');

        const user = tokenDoc.userId;

        const newAccessToken = jwt.sign(
            { userId: user._id, email: user.email, roles: user.roles },
            process.env.JWT_SECRET,
            { expiresIn: '15m' }
        );

        return { accessToken: newAccessToken };
    }

    async logout(refreshTokenValue) {
        const tokenHash = crypto.createHash('sha256').update(refreshTokenValue).digest('hex');
        await RefreshToken.findOneAndDelete({ token: tokenHash });
    }

    async verifyToken(token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await this.userRepository.getById(decoded.userId);
            if (!user || user.isBlocked) {
                throw new Error('User not found or blocked');
            }
            return { user, decoded };
        } catch (error) {
            throw new Error('Invalid token');
        }
    }
}

module.exports = AuthService;