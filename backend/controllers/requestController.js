const BloodRequest = require('../models/BloodRequest');
const User = require('../models/User');

// Create a blood request (recipient)
exports.createRequest = async (req, res) => {
  const { recipientName, recipientEmail, bloodGroup, quantity, location } = req.body;
  try {
    const request = await BloodRequest.create({
      recipientName,
      recipientEmail,
      bloodGroup,
      quantity,
      location,
    });
    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get requests by recipient
exports.getRequestsByRecipient = async (req, res) => {
  try {
    const requests = await BloodRequest.find({ recipientEmail: req.user.email });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update request status (admin)
exports.updateRequestStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // approved/rejected
  try {
    const request = await BloodRequest.findById(id);
    if (!request) return res.status(404).json({ message: 'Request not found' });

    request.status = status;
    await request.save();
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
