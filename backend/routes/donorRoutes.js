const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { getDonorProfile, updateAvailability, getMatchingRequests } = require('../controllers/donorController');

router.get('/profile', protect, getDonorProfile);
router.put('/availability', protect, updateAvailability);
router.get('/matching-requests', protect, getMatchingRequests);

module.exports = router;
