const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
    getAllPayrolls,
    getEmployeePayroll,
    createPayroll,
    updatePayrollStatus,
    getPayrollStats
} = require('../controllers/payrollController');

// Admin routes
router.get('/all', protect, authorize('Admin', 'HR'), getAllPayrolls);
router.post('/', protect, authorize('Admin', 'HR'), createPayroll);
router.patch('/:id/status', protect, authorize('Admin', 'HR'), updatePayrollStatus);
router.get('/stats', protect, authorize('Admin', 'HR'), getPayrollStats);

// Employee routes
router.get('/my', protect, getEmployeePayroll);

module.exports = router;