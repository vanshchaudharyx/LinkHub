const Link = require('../models/link.model');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get all links for authenticated user
// @route   GET /api/links
// @access  Private
const getLinks = asyncHandler(async (req, res) => {
  const links = await Link.find({ user: req.user._id }).sort({
    order: 1,
    createdAt: 1,
  });

  res.status(200).json({
    success: true,
    count: links.length,
    data: { links },
  });
});

// @desc    Create a new link for authenticated user
// @route   POST /api/links
// @access  Private
const createLink = asyncHandler(async (req, res) => {
  const { title, url, description, isActive, order } = req.body;

  let nextOrder = order;
  if (nextOrder === undefined) {
    const lastLink = await Link.findOne({ user: req.user._id })
      .sort({ order: -1 })
      .select('order');
    nextOrder = lastLink ? lastLink.order + 1 : 0;
  }

  const link = await Link.create({
    user: req.user._id,
    title,
    url,
    description: description ?? '',
    isActive: isActive ?? true,
    order: nextOrder,
  });

  res.status(201).json({
    success: true,
    message: 'Link created successfully',
    data: { link },
  });
});

// @desc    Update a link owned by authenticated user
// @route   PATCH /api/links/:id
// @access  Private (owner only)
const updateLink = asyncHandler(async (req, res) => {
  const link = await Link.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!link) {
    throw new ApiError(404, 'Link not found');
  }

  const { title, url, description, isActive, order } = req.body;

  if (title !== undefined) link.title = title;
  if (url !== undefined) link.url = url;
  if (description !== undefined) link.description = description;
  if (isActive !== undefined) link.isActive = isActive;
  if (order !== undefined) link.order = order;

  await link.save();

  res.status(200).json({
    success: true,
    message: 'Link updated successfully',
    data: { link },
  });
});

// @desc    Toggle link active/inactive status
// @route   PATCH /api/links/:id/toggle
// @access  Private (owner only)
const toggleLink = asyncHandler(async (req, res) => {
  const link = await Link.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!link) {
    throw new ApiError(404, 'Link not found');
  }

  link.isActive = !link.isActive;
  await link.save();

  res.status(200).json({
    success: true,
    message: `Link ${link.isActive ? 'enabled' : 'disabled'} successfully`,
    data: { link },
  });
});

// @desc    Reorder authenticated user's links
// @route   PATCH /api/links/reorder
// @access  Private (owner only)
const reorderLinks = asyncHandler(async (req, res) => {
  const { orderedIds } = req.body;

  const uniqueIds = [...new Set(orderedIds)];
  if (uniqueIds.length !== orderedIds.length) {
    throw new ApiError(400, 'orderedIds must not contain duplicate IDs');
  }

  const ownedCount = await Link.countDocuments({
    _id: { $in: uniqueIds },
    user: req.user._id,
  });

  if (ownedCount !== uniqueIds.length) {
    throw new ApiError(404, 'One or more links were not found');
  }

  const operations = uniqueIds.map((id, index) => ({
    updateOne: {
      filter: { _id: id, user: req.user._id },
      update: { $set: { order: index } },
    },
  }));

  await Link.bulkWrite(operations);

  const links = await Link.find({ user: req.user._id }).sort({
    order: 1,
    createdAt: 1,
  });

  res.status(200).json({
    success: true,
    message: 'Links reordered successfully',
    data: { links },
  });
});

// @desc    Delete a link owned by authenticated user
// @route   DELETE /api/links/:id
// @access  Private (owner only)
const deleteLink = asyncHandler(async (req, res) => {
  const link = await Link.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!link) {
    throw new ApiError(404, 'Link not found');
  }

  res.status(200).json({
    success: true,
    message: 'Link deleted successfully',
  });
});

module.exports = {
  getLinks,
  createLink,
  updateLink,
  toggleLink,
  reorderLinks,
  deleteLink,
};
