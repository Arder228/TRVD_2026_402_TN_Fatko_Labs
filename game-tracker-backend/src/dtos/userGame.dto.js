class UserGameDTO {
    constructor(userGame) {
        this.id = userGame._id;
        this.userId = userGame.userId;
        this.gameId = userGame.gameId;
        this.status = userGame.status;
        this.rating = userGame.rating;
        this.addedAt = userGame.addedAt;

        if (userGame.gameId && typeof userGame.gameId === 'object') {
            this.game = new (require('./game.dto'))(userGame.gameId);
        }
    }
}

module.exports = UserGameDTO;