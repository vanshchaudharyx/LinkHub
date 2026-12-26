const { body } = require('express-validator');
const RESERVED_USERNAMES = require('../constants/reservedUsernames');

const registerValidation = [
  body('username')
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage('Username is required')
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

  body('email')
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8, max: 128 })
    .withMessage('Password must be between 8 and 128 characters'),

  body('displayName')
    .optional()
    .trim()
    .isLength({ max: 60 })
    .withMessage('Display name cannot exceed 60 characters'),
];

const loginValidation = [
  body('email')
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address'),

  body('password').notEmpty().withMessage('Password is required'),
];

module.exports = {
  registerValidation,
  loginValidation,
};
