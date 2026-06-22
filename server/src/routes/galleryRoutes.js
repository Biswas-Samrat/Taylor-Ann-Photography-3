const express = require('express');
const router = express.Router();
const { getGallery, uploadImage, updateImage, deleteImage } = require('../controllers/galleryController');
const { protect, adminOnly } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

router.get('/', getGallery);
router.post('/', protect, adminOnly, upload.single('image'), uploadImage);
router.put('/:id', protect, adminOnly, updateImage);
router.delete('/:id', protect, adminOnly, deleteImage);

module.exports = router;
