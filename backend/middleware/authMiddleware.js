// In backend/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from the token
      req.user = await User.findById(decoded.id).select('-password');
      if (!req.user) return res.status(401).json({ message: 'User not found' });
      return next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Middleware for role-based access
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `User role '${req.user?.role || 'Unknown'}' is not authorized to access this route`,
      });
    }
    next();
  };
};

// Verify user owns the resource or is admin/HR
exports.checkOwnership = (model) => async (req, res, next) => {
  try {
    const item = await model.findById(req.params.id);
    
    if (!item) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Allow admins and HR to access any resource
    if (['Admin', 'HR'].includes(req.user.role)) {
      return next();
    }

    // For others, check if they own the resource
    if (item.user && item.user.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: 'Not authorized to access this resource' });
    }

    next();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};