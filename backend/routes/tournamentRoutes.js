const express = require('express');
const router = express.Router();
const { 
    getAllTournaments, 
    getTournamentById, 
    createTournament, 
    updateTournament, 
    joinTournament 
} = require('../controllers/tournamentController');
const { protect } = require('../middlewares/authMiddleware');
const { admin } = require('../middlewares/adminMiddleware');

// পাবলিক রাউট (গেস্ট মোড - সবাই দেখতে পারবে)
router.get('/', getAllTournaments);
router.get('/:id', getTournamentById);

// ইউজার রাউট (লগইন করা ইউজাররা জয়েন করতে পারবে)
router.post('/:id/join', protect, joinTournament);

// অ্যাডমিন রাউট (শুধুমাত্র অ্যাডমিন তৈরি বা আপডেট করতে পারবে)
router.post('/', protect, admin, createTournament);
router.put('/:id', protect, admin, updateTournament);

module.exports = router;
