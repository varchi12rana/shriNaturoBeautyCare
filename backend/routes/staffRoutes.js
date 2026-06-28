const express = require('express');
const router = express.Router();
const { getStaff, createStaff } = require('../controllers/staffController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getStaff).post(protect, admin, createStaff);

module.exports = router;
