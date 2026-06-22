const mongoose = require('mongoose');
const slugify = require('slugify');

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    excerpt: { type: String, trim: true },
    content: { type: String, default: '' },
    coverImage: { type: String },
    coverImagePublicId: { type: String },
    category: { type: String, trim: true },
    readTime: { type: Number, default: 5 },
    published: { type: Boolean, default: false },
    author: { type: String, default: 'Taylor Ann' },
  },
  { timestamps: true }
);

blogSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('Blog', blogSchema);
