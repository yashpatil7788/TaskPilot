const Invite = require('../models/Invite');
const crypto = require('crypto');

// Create an invite for a specific email (admin only)
exports.createInvite = async (req, res) => {
  const { email, expiresInDays = 7 } = req.body;

  try {
    const token = crypto.randomBytes(20).toString('hex');
    const expiresAt = new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000);

    const invite = await Invite.create({
      email: email.toLowerCase(),
      token,
      expiresAt,
      createdBy: req.user ? req.user._id : null,
    });

    // In a real app you'd email the token/link to the user.
    res.status(201).json({ token: invite.token, expiresAt: invite.expiresAt });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Validate an invite token
exports.validateInvite = async (req, res) => {
  const { token } = req.params;

  try {
    const invite = await Invite.findOne({ token });
    if (!invite) return res.status(404).json({ message: 'Invite not found' });
    if (invite.used) return res.status(400).json({ message: 'Invite already used' });
    if (invite.expiresAt < Date.now()) return res.status(400).json({ message: 'Invite expired' });

    res.json({ email: invite.email, expiresAt: invite.expiresAt });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
