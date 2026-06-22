const express = require('express');
const router = express.Router();
const { createContact, getContacts, markContactRead, deleteContact } = require('../controllers/contactController');
const { protect, adminOnly } = require('../middleware/auth');
const { body } = require('express-validator');
const validate = require('../middleware/validate');

router.post('/', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('subject').trim().notEmpty().withMessage('Subject is required'),
  body('message').trim().notEmpty().withMessage('Message is required'),
  validate,
], createContact);

router.get('/', protect, adminOnly, getContacts);
router.patch('/:id/read', protect, adminOnly, markContactRead);
router.delete('/:id', protect, adminOnly, deleteContact);

module.exports = router;
