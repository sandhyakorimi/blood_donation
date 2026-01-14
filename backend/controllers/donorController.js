const User = require('../models/User');
const BloodRequest = require('../models/BloodRequest');

// Get donor profile
exports.getDonorProfile = async (req, res) => {
  try {
    const donor = await User.findById(req.user._id);
    res.json(donor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update donor availability
exports.updateAvailability = async (req, res) => {
  try {
    const donor = await User.findById(req.user._id);
    donor.availability = req.body.availability;
    await donor.save();
    res.json({ message: 'Availability updated', donor });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all blood requests matching donor's blood group
exports.getMatchingRequests = async (req, res) => {
  try {
    const donor = await User.findById(req.user._id);
    const requests = await BloodRequest.find({ bloodGroup: donor.bloodGroup, status: 'pending' });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
