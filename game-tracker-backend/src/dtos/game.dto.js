class GameDTO {
    constructor(game) {
        this.id = game._id;
        this.title = game.title;
        this.genre = game.genre;
        this.releaseYear = game.releaseYear;
        this.developer = game.developer;
        this.description = game.description;
        this.averageRating = game.averageRating;
    }
}

module.exports = GameDTO;