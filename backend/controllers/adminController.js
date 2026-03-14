const User = require('../models/User');
const Tournament = require('../models/Tournament');
const Transaction = require('../models/Transaction');

// অ্যাডমিন ড্যাশবোর্ডের ওভারভিউ (Total Stats)
exports.getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({ role: 'user' });
        const totalTournaments = await Tournament.countDocuments();
        const totalPendingPayments = await Transaction.countDocuments({ status: 'pending' });

        res.status(200).json({
            totalUsers,
            totalTournaments,
            totalPendingPayments
        });
    } catch (error) {
        res.status(500).json({ message: "সার্ভার এরর!", error: error.message });
    }
};

// সব ইউজারের লিস্ট দেখা
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "সার্ভার এরর!", error: error.message });
    }
};
