const User = require('../models/User');
const BloodRequest = require('../models/BloodRequest');

// Get all donors
exports.getAllDonors = async (req, res) => {
  try {
    const donors = await User.find({ role: 'donor' });
    res.json(donors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all blood requests
exports.getAllRequests = async (req, res) => {
  try {
    const requests = await BloodRequest.find();
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get blood stock summary
exports.getBloodStock = async (req, res) => {
  try {
    const requests = await BloodRequest.find({ status: 'approved' });
    const stock = {};

    requests.forEach(r => {
      stock[r.bloodGroup] = (stock[r.bloodGroup] || 0) + r.quantity;
    });

    res.json(stock);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
