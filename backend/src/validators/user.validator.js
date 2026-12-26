const { body } = require('express-validator');
const RESERVED_USERNAMES = require('../constants/reservedUsernames');

const updateProfileValidation = [
  body('username')
    .optional()
    .trim()
    .toLowerCase()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-z0-9_]+$/)
    .withMessage(
      'Username may only contain lowercase letters, numbers, and underscores'
    )
    .custom((value) => {
      if (RESERVED_USERNAMES.has(value)) {
        throw new Error('This username is reserved and cannot be used');
      }
      return true;
    }),

  body('displayName')
    .optional()
    .trim()
    .isLength({ max: 60 })
    .withMessage('Display name cannot exceed 60 characters'),

  body('bio')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Bio cannot exceed 200 characters'),

  body('avatarUrl')
    .optional()
    .trim()
    .custom((value) => {
      if (!value) return true;
      if (!/^https?:\/\/.+/i.test(value)) {
        throw new Error('Avatar URL must start with http:// or https://');
      }
      return true;
    }),
];

module.exports = {
  updateProfileValidation,
};
