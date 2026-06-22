const Booking = require('../models/Booking');
const Gallery = require('../models/Gallery');
const Blog = require('../models/Blog');
const Testimonial = require('../models/Testimonial');
const Contact = require('../models/Contact');

const getDashboard = async (req, res, next) => {
  try {
    const [
      totalBookings,
      totalContacts,
      totalGalleryImages,
      totalBlogs,
      totalTestimonials,
      recentBookings,
      recentContacts,
      bookingsByStatus,
    ] = await Promise.all([
      Booking.countDocuments(),
      Contact.countDocuments(),
      Gallery.countDocuments(),
      Blog.countDocuments(),
      Testimonial.countDocuments(),
      Booking.find().sort({ createdAt: -1 }).limit(5),
      Contact.find({ read: false }).sort({ createdAt: -1 }).limit(5),
      Booking.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
    ]);

    res.json({
      success: true,
      stats: {
        totalBookings,
        totalContacts,
        totalGalleryImages,
        totalBlogs,
        totalTestimonials,
      },
      recentBookings,
      recentContacts,
      bookingsByStatus,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboard };
