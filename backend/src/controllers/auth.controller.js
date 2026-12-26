const User = require('../models/user.model');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { setAuthCookie, clearAuthCookie } = require('../utils/generateToken');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const register = asyncHandler(async (req, res) => {
  const { username, email, password, displayName } = req.body;

  const existingUser = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (existingUser) {
    const field = existingUser.email === email ? 'Email' : 'Username';
    throw new ApiError(409, `${field} is already in use`);
  }

  const user = await User.create({
    username,
    email,
    password,
    displayName: displayName || username,
  });

  setAuthCookie(res, user._id);

  res.status(201).json({
    success: true,
    message: 'Account created successfully',
    data: {
      user: user.toSafeJSON(),
    },
  });
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password');
  }

  setAuthCookie(res, user._id);

  res.status(200).json({
    success: true,
    message: 'Logged in successfully',
    data: {
      user: user.toSafeJSON(),
    },
  });
});

// @desc    Logout user (clear auth cookie)
// @route   POST /api/auth/logout
// @access  Private
const logout = asyncHandler(async (_req, res) => {
  clearAuthCookie(res);

  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
});

// @desc    Get currently authenticated user
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      user: req.user.toSafeJSON(),
    },
  });
});

module.exports = {
  register,
  login,
  logout,
  getMe,
};
