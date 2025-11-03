const User = require('../models/User');

// Global search across all entities
exports.globalSearch = async (req, res) => {
    try {
        const { q } = req.query;
        
        if (!q) {
            return res.status(400).json({ message: 'Search query is required' });
        }

        // Convert query to regex for case-insensitive search
        const searchRegex = new RegExp(q, 'i');

        // Search users
        const users = await User.find({
            $or: [
                { name: searchRegex },
                { email: searchRegex },
                { department: searchRegex }
            ]
        }).select('name email department role').limit(5);

        // For now, we're just searching users since tasks aren't implemented yet
        // You can add more entities to search here later

        res.json({
            users: users,
            tasks: [] // Placeholder for when tasks are implemented
        });
    } catch (error) {
        res.status(500).json({ message: 'Error performing search', error: error.message });
    }
};

// Search users
exports.searchUsers = async (req, res) => {
    try {
        const { q } = req.query;
        
        if (!q) {
            return res.status(400).json({ message: 'Search query is required' });
        }

        const searchRegex = new RegExp(q, 'i');
        const users = await User.find({
            $or: [
                { name: searchRegex },
                { email: searchRegex },
                { department: searchRegex }
            ]
        }).select('name email department role');

        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error searching users', error: error.message });
    }
};