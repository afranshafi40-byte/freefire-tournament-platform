const express = require('express');
const router = express.Router();
const { 
    requestDeposit, 
    requestWithdraw, 
    getAllTransactions, 
    updateTransactionStatus 
} = require('../controllers/paymentController');
const { protect } = require('../middlewares/authMiddleware');
const { admin } = require('../middlewares/adminMiddleware');

// ইউজার রাউট (শুধুমাত্র লগইন করা ইউজাররা ডিপোজিট বা উইথড্র করতে পারবে)
router.post('/deposit', protect, requestDeposit);
router.post('/withdraw', protect, requestWithdraw);

// অ্যাডমিন রাউট (শুধুমাত্র অ্যাডমিন রিকোয়েস্ট দেখতে ও কন্ট্রোল করতে পারবে)
router.get('/admin/all', protect, admin, getAllTransactions);
router.put('/admin/update/:id', protect, admin, updateTransactionStatus);

module.exports = router;
