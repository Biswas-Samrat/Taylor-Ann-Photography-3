const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    sessionType: {
      type: String,
      required: true,
      enum: ['Wedding', 'Engagement', 'Family Portraits', 'Maternity', 'Newborn', 'Senior Portraits', 'Mini Session', 'Other'],
    },
    date: { type: Date },
    location: { type: String, trim: true },
    message: { type: String, trim: true },
    referral: { type: String, trim: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
