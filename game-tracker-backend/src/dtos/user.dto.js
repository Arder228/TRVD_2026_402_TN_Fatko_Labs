class UserDTO {
    constructor(user) {
        this.id = user._id;
        this.username = user.username;
        this.email = user.email;
        this.roles = user.roles;
        this.isBlocked = user.isBlocked;
        this.createdAt = user.createdAt;
    }
}

module.exports = UserDTO;