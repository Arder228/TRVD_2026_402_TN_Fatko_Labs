const mongoose = require('mongoose');
const crypto = require('crypto');

const RefreshTokenSchema = new mongoose.Schema({
  token: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  expiresAt: {
    type: Date,
    required: true
  },
  revokedAt: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

RefreshTokenSchema.statics.createToken = async function(userId) {
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  const tokenValue = crypto.randomBytes(40).toString('hex');
  const tokenHash = crypto.createHash('sha256').update(tokenValue).digest('hex');

  const refreshToken = new this({
    token: tokenHash,
    userId,
    expiresAt
  });

  await refreshToken.save();
  return tokenValue;
};

RefreshTokenSchema.statics.findValidToken = async function(tokenValue) {
  const tokenHash = crypto.createHash('sha256').update(tokenValue).digest('hex');
  return this.findOne({
    token: tokenHash,
    expiresAt: { $gt: new Date() },
    revokedAt: null
  }).populate('userId');
};

module.exports = mongoose.model('RefreshToken', RefreshTokenSchema);