const express = require('express');
const { updateProfile } = require('../controllers/user.controller');
const { protect } = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { updateProfileValidation } = require('../validators/user.validator');

const router = express.Router();

router.use(protect);
router.patch('/profile', updateProfileValidation, validate, updateProfile);

module.exports = router;
