// In backend/controllers/userController.js
const User = require('../models/User');

// @desc    Get current user profile (REQ-202)
// @route   GET /api/users/profile
// @access  Private
exports.getUserProfile = async (req, res) => {
  // req.user is set by the 'protect' middleware
  const user = await User.findById(req.user.id);

  if (user) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      employeeId: user.employeeId
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};