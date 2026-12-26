const { body, param } = require('express-validator');

const linkIdValidation = [
  param('id').isMongoId().withMessage('Invalid link ID'),
];

const createLinkValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 80 })
    .withMessage('Title cannot exceed 80 characters'),

  body('url')
    .trim()
    .notEmpty()
    .withMessage('URL is required')
    .isURL({
      protocols: ['http', 'https'],
      require_protocol: true,
      require_valid_protocol: true,
    })
    .withMessage('Please provide a valid URL starting with http:// or https://'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 140 })
    .withMessage('Description cannot exceed 140 characters'),

  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be a boolean'),

  body('order')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Order must be a non-negative integer'),
];

const updateLinkValidation = [
  ...linkIdValidation,
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty')
    .isLength({ max: 80 })
    .withMessage('Title cannot exceed 80 characters'),

  body('url')
    .optional()
    .trim()
    .isURL({
      protocols: ['http', 'https'],
      require_protocol: true,
      require_valid_protocol: true,
    })
    .withMessage('Please provide a valid URL starting with http:// or https://'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 140 })
    .withMessage('Description cannot exceed 140 characters'),

  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be a boolean'),

  body('order')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Order must be a non-negative integer'),
];

const reorderLinksValidation = [
  body('orderedIds')
    .isArray({ min: 1 })
    .withMessage('orderedIds must be a non-empty array of link IDs'),
  body('orderedIds.*')
    .isMongoId()
    .withMessage('Each item in orderedIds must be a valid link ID'),
];

const usernameParamValidation = [
  param('username')
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage('Username is required'),
];

module.exports = {
  linkIdValidation,
  createLinkValidation,
  updateLinkValidation,
  reorderLinksValidation,
  usernameParamValidation,
};
