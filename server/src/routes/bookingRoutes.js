const express = require('express');
const router = express.Router();
const { createBooking, getBookings, getBooking, updateBookingStatus, deleteBooking } = require('../controllers/bookingController');
const { protect, adminOnly } = require('../middleware/auth');
const { body } = require('express-validator');
const validate = require('../middleware/validate');

const bookingValidation = [
  body('firstName').trim().notEmpty().withMessage('First name is required'),
  body('lastName').trim().notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('sessionType').notEmpty().withMessage('Session type is required'),
  validate,
];

router.post('/', bookingValidation, createBooking);
router.get('/', protect, adminOnly, getBookings);
router.get('/:id', protect, adminOnly, getBooking);
router.patch('/:id/status', protect, adminOnly, [
  body('status').isIn(['pending', 'confirmed', 'completed', 'cancelled']),
  validate,
], updateBookingStatus);
router.delete('/:id', protect, adminOnly, deleteBooking);

module.exports = router;
