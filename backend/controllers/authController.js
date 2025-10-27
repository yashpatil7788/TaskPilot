// In backend/controllers/authController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const Invite = require('../models/Invite');
const crypto = require('crypto');

// Utility to generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Register a new user (REQ-201, but we'll make it a simple auth)
// @route   POST /api/auth/register
// @access  Public (for now, ideally only Admin/HR should do this)
exports.register = async (req, res) => {
  const { name, email, password, role, employeeId, inviteToken } = req.body;

  try {
    // If no invite token provided, disallow public registration.
    if (!inviteToken) {
      return res.status(403).json({ message: 'Registration requires a valid invite token' });
    }

    // Validate invite
    const invite = await Invite.findOne({ token: inviteToken, email: email.toLowerCase() });

    if (!invite) {
      return res.status(400).json({ message: 'Invalid invite token or email' });
    }

    if (invite.used) {
      return res.status(400).json({ message: 'Invite token already used' });
    }

    if (invite.expiresAt < Date.now()) {
      return res.status(400).json({ message: 'Invite token expired' });
    }

    const userExists = await User.findOne({ $or: [{ email }, { employeeId }] });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'Employee',
      employeeId,
    });

    if (user) {
      // mark invite used
      invite.used = true;
      await invite.save();

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin create user without invite
exports.registerAdmin = async (req, res) => {
  const { name, email, password, role, employeeId } = req.body;

  try {
    // Only admins can call this route (route should be protected + authorized)
    const userExists = await User.findOne({ $or: [{ email }, { employeeId }] });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'Employee',
      employeeId,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Auth user & get token (REQ-101, REQ-102, REQ-103)
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  const { employeeId, password } = req.body;

  try {
    // Find user by employeeId
    const user = await User.findOne({ employeeId }).select('+password');

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid Employee ID or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};