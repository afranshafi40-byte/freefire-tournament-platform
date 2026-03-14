const express = require('express');
const router = express.Router();
const { getDashboardStats, getAllUsers } = require('../controllers/adminController');
const { protect } = require('../middlewares/authMiddleware');
const { admin } = require('../middlewares/adminMiddleware');

// শুধুমাত্র অ্যাডমিন এই রাউটগুলোতে ঢুকতে পারবে
router.get('/stats', protect, admin, getDashboardStats);
router.get('/users', protect, admin, getAllUsers);

module.exports = router;
