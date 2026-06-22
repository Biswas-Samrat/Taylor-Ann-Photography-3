const Blog = require('../models/Blog');
const { cloudinary } = require('../config/cloudinary');

// @desc  Get all blogs (public)
// @route GET /api/blogs
// @access Public
const getBlogs = async (req, res, next) => {
  try {
    const { page = 1, limit = 9 } = req.query;
    const filter = { published: true };

    const total = await Blog.countDocuments(filter);
    const blogs = await Blog.find(filter)
      .select('-content')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, total, page: Number(page), pages: Math.ceil(total / limit), blogs });
  } catch (error) {
    next(error);
  }
};

// @desc  Get all blogs including drafts (admin)
// @route GET /api/blogs/all
// @access Private/Admin
const getAllBlogs = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const total = await Blog.countDocuments();
    const blogs = await Blog.find()
      .select('-content')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, total, page: Number(page), pages: Math.ceil(total / limit), blogs });
  } catch (error) {
    next(error);
  }
};

// @desc  Get single blog by slug
// @route GET /api/blogs/:slug
// @access Public
const getBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug, published: true });
    if (!blog) return res.status(404).json({ success: false, message: 'Blog post not found' });
    res.json({ success: true, blog });
  } catch (error) {
    next(error);
  }
};

// @desc  Create blog post
// @route POST /api/blogs
// @access Private/Admin
const createBlog = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.coverImage = req.file.path;
      data.coverImagePublicId = req.file.filename;
    }
    const blog = await Blog.create(data);
    res.status(201).json({ success: true, blog });
  } catch (error) {
    next(error);
  }
};

// @desc  Update blog post
// @route PUT /api/blogs/:id
// @access Private/Admin
const updateBlog = async (req, res, next) => {
  try {
    const existing = await Blog.findById(req.params.id);
    if (!existing) return res.status(404).json({ success: false, message: 'Blog not found' });

    const data = { ...req.body };
    if (req.file) {
      if (existing.coverImagePublicId) {
        await cloudinary.uploader.destroy(existing.coverImagePublicId);
      }
      data.coverImage = req.file.path;
      data.coverImagePublicId = req.file.filename;
    }

    const blog = await Blog.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    res.json({ success: true, blog });
  } catch (error) {
    next(error);
  }
};

// @desc  Delete blog post
// @route DELETE /api/blogs/:id
// @access Private/Admin
const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });

    if (blog.coverImagePublicId) {
      await cloudinary.uploader.destroy(blog.coverImagePublicId);
    }

    await blog.deleteOne();
    res.json({ success: true, message: 'Blog deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getBlogs, getAllBlogs, getBlog, createBlog, updateBlog, deleteBlog };
