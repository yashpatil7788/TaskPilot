// In backend/controllers/leaveController.js
const Leave = require('../models/Leave');
const User = require('../models/User');

// @desc    Apply for leave
// @route   POST /api/leaves
// @access  Private (Employee)
exports.applyForLeave = async (req, res) => {
  const { startDate, endDate, reason } = req.body;

  try {
    const leave = new Leave({
      user: req.user.id, // from 'protect' middleware
      startDate,
      endDate,
      reason,
    });

    const createdLeave = await leave.save();
    res.status(201).json(createdLeave);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get all leaves for the logged-in user
// @route   GET /api/leaves/my
// @access  Private (Employee)
exports.getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get all leaves (for Admin/HR)
// @route   GET /api/leaves
// @access  Private (Admin, HR)
exports.getAllLeaves = async (req, res) => {
  try {
    // Populate user details (name, employeeId) along with the leave
    const leaves = await Leave.find().populate('user', 'name employeeId').sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Update leave status (Approve/Reject)
// @route   PUT /api/leaves/:id
// @access  Private (Admin, HR)
exports.updateLeaveStatus = async (req, res) => {
  const { status, managerNotes } = req.body;

  try {
    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({ msg: 'Leave not found' });
    }

    leave.status = status;
    leave.managerNotes = managerNotes || '';

    const updatedLeave = await leave.save();
    res.json(updatedLeave);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};