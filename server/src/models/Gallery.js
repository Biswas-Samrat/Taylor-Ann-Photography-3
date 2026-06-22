const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, default: '' },
    description: { type: String, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Wedding', 'Engagement', 'Family', 'Maternity', 'Lifestyle'],
    },
    imageUrl: { type: String, required: true },
    publicId: { type: String, required: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Gallery', gallerySchema);
