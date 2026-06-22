const Testimonial = require('../models/Testimonial');
const { cloudinary } = require('../config/cloudinary');

const getTestimonials = async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find().sort({ featured: -1, createdAt: -1 });
    res.json({ success: true, testimonials });
  } catch (error) { next(error); }
};

const createTestimonial = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (req.file) { data.image = req.file.path; data.imagePublicId = req.file.filename; }
    const testimonial = await Testimonial.create(data);
    res.status(201).json({ success: true, testimonial });
  } catch (error) { next(error); }
};

const updateTestimonial = async (req, res, next) => {
  try {
    const existing = await Testimonial.findById(req.params.id);
    if (!existing) return res.status(404).json({ success: false, message: 'Testimonial not found' });

    const data = { ...req.body };
    if (req.file) {
      if (existing.imagePublicId) await cloudinary.uploader.destroy(existing.imagePublicId);
      data.image = req.file.path;
      data.imagePublicId = req.file.filename;
    }

    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json({ success: true, testimonial });
  } catch (error) { next(error); }
};

const deleteTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) return res.status(404).json({ success: false, message: 'Testimonial not found' });
    if (testimonial.imagePublicId) await cloudinary.uploader.destroy(testimonial.imagePublicId);
    await testimonial.deleteOne();
    res.json({ success: true, message: 'Testimonial deleted' });
  } catch (error) { next(error); }
};

module.exports = { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial };
