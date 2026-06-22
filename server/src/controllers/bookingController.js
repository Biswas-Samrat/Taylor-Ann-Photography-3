const Booking = require('../models/Booking');
const { sendBookingConfirmationToClient, sendBookingNotificationToAdmin } = require('../services/emailService');

// @desc  Create a booking
// @route POST /api/bookings
// @access Public
const createBooking = async (req, res, next) => {
  try {
    const booking = await Booking.create(req.body);

    // Send emails (non-blocking)
    Promise.all([
      sendBookingConfirmationToClient(booking),
      sendBookingNotificationToAdmin(booking),
    ]).catch((err) => console.error('Email error:', err.message));

    res.status(201).json({ success: true, message: 'Booking received! Check your email for confirmation.', booking });
  } catch (error) {
    next(error);
  }
};

// @desc  Get all bookings
// @route GET /api/bookings
// @access Private/Admin
const getBookings = async (req, res, next) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { sessionType: { $regex: search, $options: 'i' } },
      ];
    }

    const total = await Booking.countDocuments(filter);
    const bookings = await Booking.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, total, page: Number(page), pages: Math.ceil(total / limit), bookings });
  } catch (error) {
    next(error);
  }
};

// @desc  Get a single booking
// @route GET /api/bookings/:id
// @access Private/Admin
const getBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.json({ success: true, booking });
  } catch (error) {
    next(error);
  }
};

// @desc  Update booking status
// @route PATCH /api/bookings/:id/status
// @access Private/Admin
const updateBookingStatus = async (req, res, next) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.json({ success: true, booking });
  } catch (error) {
    next(error);
  }
};

// @desc  Delete a booking
// @route DELETE /api/bookings/:id
// @access Private/Admin
const deleteBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.json({ success: true, message: 'Booking deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { createBooking, getBookings, getBooking, updateBookingStatus, deleteBooking };
