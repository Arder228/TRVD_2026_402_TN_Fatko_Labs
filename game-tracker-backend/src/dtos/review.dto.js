class ReviewDTO {
  constructor(review) {
    this.id = review._id;
    this.userId = review.userId;
    this.gameId = review.gameId;
    this.rating = review.rating;
    this.comment = review.comment;
    this.createdAt = review.createdAt;
    
    if (review.userId && typeof review.userId === 'object') {
      this.user = {
        id: review.userId._id,
        username: review.userId.username
      };
    }
    
    if (review.gameId && typeof review.gameId === 'object') {
      this.game = {
        id: review.gameId._id,
        title: review.gameId.title
      };
    }
  }
}

module.exports = ReviewDTO;