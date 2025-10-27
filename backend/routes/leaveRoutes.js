// In backend/routes/leaveRoutes.js
const express = require('express');
const router = express.Router();
const {
  applyForLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus,
} = require('../controllers/leaveController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Employee routes
router.route('/').post(protect, applyForLeave);
router.route('/my').get(protect, getMyLeaves);

// Admin/HR routes
router
  .route('/')
  .get(protect, authorize('Admin', 'HR'), getAllLeaves);

router
  .route('/:id')
  .put(protect, authorize('Admin', 'HR'), updateLeaveStatus);

module.exports = router;