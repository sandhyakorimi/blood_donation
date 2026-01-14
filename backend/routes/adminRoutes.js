const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { getAllDonors, getAllRequests, getBloodStock } = require('../controllers/adminController');

router.get('/donors', protect, getAllDonors);
router.get('/requests', protect, getAllRequests);
router.get('/blood-stock', protect, getBloodStock);

module.exports = router;
