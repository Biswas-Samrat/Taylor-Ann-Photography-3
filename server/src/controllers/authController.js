const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

// @desc  Login admin
// @route POST /api/auth/login
// @access Public
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = signToken(user._id);
    res.json({ success: true, token, user });
  } catch (error) {
    next(error);
  }
};

// @desc  Get current logged-in user
// @route GET /api/auth/me
// @access Private
const getMe = async (req, res, next) => {
  try {
    res.json({ success: true, user: req.user });
  } catch (error) {
    next(error);
  }
};

// @desc  Create initial admin (run once during setup)
// @route POST /api/auth/setup
// @access Public (disabled after first admin created)
const setup = async (req, res, next) => {
  try {
    const count = await User.countDocuments();
    if (count > 0) {
      return res.status(403).json({ success: false, message: 'Setup already completed' });
    }
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password, role: 'admin' });
    const token = signToken(user._id);
    res.status(201).json({ success: true, token, user });
  } catch (error) {
    next(error);
  }
};

// @desc  Update admin credentials (email and/or password)
// @route PUT /api/auth/credentials
// @access Private
const updateCredentials = async (req, res, next) => {
  try {
    const { currentPassword, newEmail, newPassword, name } = req.body;

    // Fetch with password for verification
    const user = await User.findById(req.user._id).select('+password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    // Verify current password
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect.' });
    }

    // Apply changes
    if (name && name.trim()) user.name = name.trim();
    if (newEmail && newEmail.trim()) user.email = newEmail.trim().toLowerCase();
    if (newPassword && newPassword.length >= 8) user.password = newPassword;

    await user.save();

    // Re-sign token with potentially updated info
    const token = signToken(user._id);
    res.json({ success: true, message: 'Credentials updated successfully.', token, user });
  } catch (error) {
    next(error);
  }
};

module.exports = { login, getMe, setup, updateCredentials };
