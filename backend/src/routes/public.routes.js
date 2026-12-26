const express = require('express');
const { getPublicProfile } = require('../controllers/public.controller');
const validate = require('../middleware/validate.middleware');
const { usernameParamValidation } = require('../validators/link.validator');

const router = express.Router();

router.get('/:username', usernameParamValidation, validate, getPublicProfile);

module.exports = router;
