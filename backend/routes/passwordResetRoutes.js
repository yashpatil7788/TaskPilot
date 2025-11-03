const express = require('express');
const router = express.Router();
const {
  requestReset,
  resetPassword,
  validateResetToken
} = require('../controllers/passwordResetController');

// Request password reset (sends email)
router.post('/forgot-password', requestReset);

// Reset password with token
router.post('/reset-password', resetPassword);

// Validate reset token
router.get('/reset-password/:token', validateResetToken);

module.exports = router;