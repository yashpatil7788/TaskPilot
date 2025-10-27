// In backend/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { getUserProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// This route is protected. You must send a valid token to access it.
router.get('/profile', protect, getUserProfile);

module.exports = router;