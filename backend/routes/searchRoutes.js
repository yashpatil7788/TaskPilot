const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
    globalSearch,
    searchUsers
} = require('../controllers/searchController');

// Global search across all entities
router.get('/global', protect, globalSearch);

// Search specific entities
router.get('/users', protect, searchUsers);

module.exports = router;