// In backend/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { 
  register, 
  login, 
  registerAdmin, 
  getMe 
} = require('../controllers/authController');
const { 
  createInvite, 
  validateInvite,
  listInvites
} = require('../controllers/inviteController');
const {
  requestReset,
  resetPassword,
  validateResetToken
} = require('../controllers/passwordResetController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Authentication routes
router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);

// Admin-only routes
router.post('/register/admin', protect, authorize('Admin'), registerAdmin);
router.post('/invite', protect, authorize('Admin', 'HR'), createInvite);

// Password reset routes
router.post('/forgot-password', requestReset);
router.post('/reset-password', resetPassword);
router.get('/reset-password/:token', validateResetToken);

// Invite routes
router.get('/invite/:token', validateInvite);
router.get('/invite', protect, authorize('Admin', 'HR'), listInvites);

module.exports = router;