const User = require('../models/user.model');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Update authenticated user's profile
// @route   PATCH /api/users/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
  const { username, displayName, bio, avatarUrl } = req.body;
  const user = req.user;

  if (username !== undefined && username !== user.username) {
    const existing = await User.findOne({
      username,
      _id: { $ne: user._id },
    });

    if (existing) {
      throw new ApiError(409, 'Username is already in use');
    }

    user.username = username;
  }

  if (displayName !== undefined) {
    user.displayName = displayName || user.username;
  }

  if (bio !== undefined) {
    user.bio = bio;
  }

  if (avatarUrl !== undefined) {
    user.avatarUrl = avatarUrl;
  }

  await user.save();

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data: {
      user: user.toSafeJSON(),
    },
  });
});

module.exports = {
  updateProfile,
};
