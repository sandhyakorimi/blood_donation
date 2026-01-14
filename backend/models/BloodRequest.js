const mongoose = require('mongoose');

const bloodRequestSchema = new mongoose.Schema({
  recipientName: { type: String, required: true },
  recipientEmail: { type: String, required: true },
  bloodGroup: { type: String, required: true },
  quantity: { type: Number, required: true },
  location: { type: String, required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  donorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  requestDate: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('BloodRequest', bloodRequestSchema);
