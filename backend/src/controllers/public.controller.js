const User = require('../models/user.model');
const Link = require('../models/link.model');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get public profile and active links by username
// @route   GET /api/public/:username
// @access  Public
const getPublicProfile = asyncHandler(async (req, res) => {
  const username = req.params.username.toLowerCase();

  const user = await User.findOne({ username }).select(
    'username displayName bio avatarUrl createdAt'
  );

  if (!user) {
    throw new ApiError(404, 'Profile not found');
  }

  const links = await Link.find({
    user: user._id,
    isActive: true,
  })
    .sort({ order: 1, createdAt: 1 })
    .select('title url description order');

  res.status(200).json({
    success: true,
    data: {
      profile: user.toPublicJSON(),
      links,
    },
  });
});

module.exports = {
  getPublicProfile,
};
