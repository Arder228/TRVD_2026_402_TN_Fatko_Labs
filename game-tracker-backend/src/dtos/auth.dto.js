class AuthResponseDTO {
    constructor(user, token) {
        this.user = new (require('./user.dto'))(user);
        this.token = token;
    }
}

module.exports = AuthResponseDTO;