const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { createRequest, getRequestsByRecipient, updateRequestStatus } = require('../controllers/requestController');

router.post('/', protect, createRequest);
router.get('/my-requests', protect, getRequestsByRecipient);
router.put('/status/:id', protect, updateRequestStatus); // For admin

module.exports = router;
