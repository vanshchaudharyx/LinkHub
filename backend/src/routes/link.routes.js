const express = require('express');
const {
  getLinks,
  createLink,
  updateLink,
  toggleLink,
  reorderLinks,
  deleteLink,
} = require('../controllers/link.controller');
const { protect } = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const {
  linkIdValidation,
  createLinkValidation,
  updateLinkValidation,
  reorderLinksValidation,
} = require('../validators/link.validator');

const router = express.Router();

router.use(protect);

router.get('/', getLinks);
router.post('/', createLinkValidation, validate, createLink);
router.patch('/reorder', reorderLinksValidation, validate, reorderLinks);
router.patch('/:id/toggle', linkIdValidation, validate, toggleLink);
router.patch('/:id', updateLinkValidation, validate, updateLink);
router.delete('/:id', linkIdValidation, validate, deleteLink);

module.exports = router;
