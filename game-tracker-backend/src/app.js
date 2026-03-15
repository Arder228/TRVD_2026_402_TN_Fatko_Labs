const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const gameRoutes = require('./routes/gameRoutes');
const userGameRoutes = require('./routes/userGameRoutes');
const reviewRoutes = require('./routes/reviewRoutes');

const errorHandler = require('./middleware/errorMiddleware');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/games', gameRoutes);
app.use('/api/users', userGameRoutes);
app.use('/api/reviews', reviewRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Game Tracker API is running', docs: '/api-docs' });
});

app.use(errorHandler);

module.exports = app;