const Gallery = require('../models/Gallery');
const { cloudinary } = require('../config/cloudinary');

// @desc  Get all gallery images
// @route GET /api/gallery
// @access Public
const getGallery = async (req, res, next) => {
  try {
    const { category, featured, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (featured === 'true') filter.featured = true;

    const total = await Gallery.countDocuments(filter);
    const images = await Gallery.find(filter)
      .sort({ featured: -1, order: 1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, total, page: Number(page), pages: Math.ceil(total / limit), images });
  } catch (error) {
    next(error);
  }
};

// @desc  Upload gallery image
// @route POST /api/gallery
// @access Private/Admin
const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No image file provided' });

    const { title, description, category, featured } = req.body;

    const image = await Gallery.create({
      title,
      description,
      category,
      imageUrl: req.file.path,
      publicId: req.file.filename,
      featured: featured === 'true',
    });

    res.status(201).json({ success: true, image });
  } catch (error) {
    next(error);
  }
};

// @desc  Update gallery image metadata
// @route PUT /api/gallery/:id
// @access Private/Admin
const updateImage = async (req, res, next) => {
  try {
    const image = await Gallery.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!image) return res.status(404).json({ success: false, message: 'Image not found' });
    res.json({ success: true, image });
  } catch (error) {
    next(error);
  }
};

// @desc  Delete gallery image
// @route DELETE /api/gallery/:id
// @access Private/Admin
const deleteImage = async (req, res, next) => {
  try {
    const image = await Gallery.findById(req.params.id);
    if (!image) return res.status(404).json({ success: false, message: 'Image not found' });

    // Delete from Cloudinary
    if (image.publicId) {
      await cloudinary.uploader.destroy(image.publicId);
    }

    await image.deleteOne();
    res.json({ success: true, message: 'Image deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getGallery, uploadImage, updateImage, deleteImage };
