// In backend/routes/attendanceRoutes.js
const express = require('express');
const router = express.Router();
const {
  clockIn,
  clockOut,
  getMyAttendance,
  getTodayAttendance,
} = require('../controllers/attendanceController');
const { protect } = require('../middleware/authMiddleware');

router.post('/clockin', protect, clockIn);
router.post('/clockout', protect, clockOut);
router.get('/my', protect, getMyAttendance);
router.get('/today', protect, getTodayAttendance);

module.exports = router;