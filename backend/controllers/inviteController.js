const Invite = require('../models/Invite');
const crypto = require('crypto');
const { sendInviteEmail } = require('../utils/mailer');

// List all invites (admin/HR only)
exports.listInvites = async (req, res) => {
  try {
    const invites = await Invite.find()
      .sort({ createdAt: -1 })
      .populate('createdBy', 'name email');
      
    res.json(invites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create an invite for a specific email (admin only)
exports.createInvite = async (req, res) => {
  const { email, expiresInDays = 7 } = req.body;

  try {
    // Check if there's already a pending invite for this email
    const existingInvite = await Invite.findOne({
      email: email.toLowerCase(),
      used: false,
      expiresAt: { $gt: new Date() }
    });

    if (existingInvite) {
      return res.status(400).json({ 
        message: 'An active invitation already exists for this email' 
      });
    }

    const token = crypto.randomBytes(20).toString('hex');
    const expiresAt = new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000);

    const invite = await Invite.create({
      email: email.toLowerCase(),
      token,
      expiresAt,
      createdBy: req.user ? req.user._id : null,
    });

    // Send the invitation email
    try {
      const emailResult = await sendInviteEmail(email, token);
      console.log('Email sent successfully:', emailResult);
      
      res.status(201).json({ 
        message: 'Invitation sent successfully',
        token: invite.token, 
        expiresAt: invite.expiresAt 
      });
    } catch (error) {
      console.error('Error in invite process:', error);
      
      // If email fails, delete the invite
      await Invite.findByIdAndDelete(invite._id);
      
      res.status(500).json({ 
        message: 'Failed to send invitation. Please try again.',
        error: error.message
      });
    }
  } catch (error) {
    console.error('Unexpected error:', error);
    res.status(500).json({ 
      message: 'An unexpected error occurred',
      error: error.message
    });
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
