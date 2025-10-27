// In backend/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { register, login, registerAdmin } = require('../controllers/authController');
const { createInvite, validateInvite } = require('../controllers/inviteController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public - register using an invite token
router.post('/register', register);

// Admin-only: create users directly
router.post('/register/admin', protect, authorize('Admin'), registerAdmin);

// Login
router.post('/login', login);

// Admin creates invites for emails
router.post('/invite', protect, authorize('Admin'), createInvite);

// Validate invite token
router.get('/invite/:token', validateInvite);

module.exports = router;