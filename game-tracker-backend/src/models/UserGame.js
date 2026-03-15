const mongoose = require('mongoose');

const UserGameSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    gameId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Game',
        required: true
    },
    status: {
        type: String,
        enum: ['want', 'playing', 'played'],
        default: 'want'
    },
    rating: {
        type: Number,
        min: 0,
        max: 10
    },
    addedAt: {
        type: Date,
        default: Date.now
    }
});

UserGameSchema.index({ userId: 1, gameId: 1 }, { unique: true });

module.exports = mongoose.model('UserGame', UserGameSchema);