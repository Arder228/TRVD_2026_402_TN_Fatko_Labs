const mongoose = require('mongoose');

const GameSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Game title is required'],
        unique: true,
        trim: true
    },
    genre: {
        type: [String],
        required: [true, 'At least one genre is required'],
        validate: {
            validator: function (v) {
                return Array.isArray(v) && v.length > 0;
            },
            message: 'Game must have at least one genre'
        }
    },
    releaseYear: {
        type: Number,
        min: [1950, 'Release year must be at least 1950'],
        max: [new Date().getFullYear(), 'Release year cannot be in the future']
    },
    developer: String,
    description: String,
    averageRating: {
        type: Number,
        default: 0,
        min: 0,
        max: 10
    }
});

module.exports = mongoose.model('Game', GameSchema);