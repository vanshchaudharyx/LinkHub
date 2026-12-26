const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { COOKIE_NAME } = require('../utils/generateToken');

const protect = asyncHandler(async (req, _res, next) => {
  const token = req.cookies?.[COOKIE_NAME];

  if (!token) {
    throw new ApiError(401, 'Not authenticated. Please log in.');
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }

  const decoded = jwt.verify(token, secret);
  const user = await User.findById(decoded.id);

  if (!user) {
    throw new ApiError(401, 'Account associated with this token no longer exists.');
  }

  req.user = user;
  next();
});

module.exports = { protect };
