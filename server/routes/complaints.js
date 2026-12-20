const express = require('express');
const Complaint = require('../models/Complaint');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

const ALLOWED_STATUSES = ['Reported', 'In Progress', 'Resolved', 'Rejected'];

// POST / - Create a new complaint
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, category, location } = req.body;
    const userId = req.user.id || req.user._id;

    const complaint = await Complaint.create({
      title,
      description,
      category,
      location,
      createdBy: userId,
      statusHistory: [
        {
          status: 'Reported',
          changedBy: userId,
          note: 'Complaint reported',
          changedAt: new Date(),
        },
      ],
    });

    return res.status(201).json(complaint);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
      console.log(err);
    return res.status(500).json({ message: 'Failed to create complaint' });
  }
});

// GET /mine - Fetch complaints created by the logged-in user
router.get('/mine', protect, async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const complaints = await Complaint.find({ createdBy: userId }).sort({ createdAt: -1 });
    return res.json(complaints);
  } catch (err) {
      console.log(err);
    return res.status(500).json({ message: 'Failed to fetch user complaints' });
  }
});

// GET / - Admin: fetch all complaints with optional status/category filters
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.category) {
      filter.category = req.query.category;
    }

    const complaints = await Complaint.find(filter)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    return res.json(complaints);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: 'Failed to fetch complaints' });
  }
});

// PATCH /:id/status - Admin: update complaint status and append to statusHistory
router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status, note = '' } = req.body;
    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    const adminId = req.user.id || req.user._id;
    complaint.status = status;
    complaint.statusHistory.push({
      status,
      changedBy: adminId,
      note,
      changedAt: new Date(),
    });

    await complaint.save();
    return res.json(complaint);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid complaint ID' });
    }
    return res.status(500).json({ message: 'Failed to update complaint status' });
  }
});

module.exports = router;