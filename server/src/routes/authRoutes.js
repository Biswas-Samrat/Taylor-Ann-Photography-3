const express = require('express');
const router = express.Router();
const { login, getMe, setup, updateCredentials } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { body } = require('express-validator');
const validate = require('../middleware/validate');

router.post('/login', [
  body('email').isEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password required'),
  validate,
], login);

router.get('/me', protect, getMe);
router.post('/setup', setup);

router.put('/credentials', protect, [
  body('currentPassword').notEmpty().withMessage('Current password required'),
  validate,
], updateCredentials);

module.exports = router;
