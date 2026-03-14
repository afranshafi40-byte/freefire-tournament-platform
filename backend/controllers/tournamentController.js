const Tournament = require('../models/Tournament');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

// সব টুর্নামেন্ট দেখা (গেস্ট মোড এবং ইউজার সবার জন্য)
exports.getAllTournaments = async (req, res) => {
    try {
        const tournaments = await Tournament.find().sort({ createdAt: -1 });
        res.status(200).json(tournaments);
    } catch (error) {
        res.status(500).json({ message: "সার্ভার এরর!", error: error.message });
    }
};

// নির্দিষ্ট একটি টুর্নামেন্টের বিস্তারিত দেখা
exports.getTournamentById = async (req, res) => {
    try {
        const tournament = await Tournament.findById(req.params.id).populate('joinedPlayers', 'name inGameName uid');
        if (!tournament) {
            return res.status(404).json({ message: "টুর্নামেন্ট পাওয়া যায়নি!" });
        }
        res.status(200).json(tournament);
    } catch (error) {
        res.status(500).json({ message: "সার্ভার এরর!", error: error.message });
    }
};

// নতুন টুর্নামেন্ট তৈরি করা (শুধুমাত্র অ্যাডমিনের জন্য)
exports.createTournament = async (req, res) => {
    try {
        const { title, map, mode, entryFee, prizePool, totalSlots, matchTime } = req.body;

        const tournament = await Tournament.create({
            title, map, mode, entryFee, prizePool, totalSlots, matchTime
        });

        res.status(201).json({ message: "টুর্নামেন্ট সফলভাবে তৈরি হয়েছে!", tournament });
    } catch (error) {
        res.status(500).json({ message: "সার্ভার এরর!", error: error.message });
    }
};

// টুর্নামেন্ট আপডেট করা বা রুম আইডি/পাসওয়ার্ড দেওয়া (শুধুমাত্র অ্যাডমিনের জন্য)
exports.updateTournament = async (req, res) => {
    try {
        const tournament = await Tournament.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!tournament) {
            return res.status(404).json({ message: "টুর্নামেন্ট পাওয়া যায়নি!" });
        }
        res.status(200).json({ message: "টুর্নামেন্ট আপডেট হয়েছে!", tournament });
    } catch (error) {
        res.status(500).json({ message: "সার্ভার এরর!", error: error.message });
    }
};

// টুর্নামেন্টে জয়েন করা (ইউজারদের জন্য)
exports.joinTournament = async (req, res) => {
    try {
        const tournamentId = req.params.id;
        const userId = req.user.id; // authMiddleware থেকে আসবে

        const tournament = await Tournament.findById(tournamentId);
        const user = await User.findById(userId);

        if (!tournament) {
            return res.status(404).json({ message: "টুর্নামেন্ট পাওয়া যায়নি!" });
        }

        // স্লট খালি আছে কিনা চেক করা
        if (tournament.joinedPlayers.length >= tournament.totalSlots) {
            return res.status(400).json({ message: "দুঃখিত, এই টুর্নামেন্টের সব স্লট বুক হয়ে গেছে!" });
        }

        // ইউজার আগে থেকেই জয়েন করেছে কিনা চেক করা
        if (tournament.joinedPlayers.includes(userId)) {
            return res.status(400).json({ message: "আপনি আগেই এই টুর্নামেন্টে জয়েন করেছেন!" });
        }

        // ইউজারের ওয়ালেটে পর্যাপ্ত ব্যালেন্স আছে কিনা চেক করা
        if (user.walletBalance < tournament.entryFee) {
            return res.status(400).json({ message: "আপনার ওয়ালেটে পর্যাপ্ত ব্যালেন্স নেই! দয়া করে টাকা ডিপোজিট করুন।" });
        }

        // ব্যালেন্স কাটা এবং টুর্নামেন্টে অ্যাড করা
        user.walletBalance -= tournament.entryFee;
        await user.save();

        tournament.joinedPlayers.push(userId);
        await tournament.save();

        // ট্রানজেকশন হিস্ট্রি সেভ করা
        await Transaction.create({
            user: userId,
            type: 'tournament_fee',
            amount: tournament.entryFee,
            paymentMethod: 'wallet',
            status: 'approved',
            tournament: tournamentId
        });

        res.status(200).json({ message: "অভিনন্দন! আপনি সফলভাবে টুর্নামেন্টে জয়েন করেছেন।" });
    } catch (error) {
        res.status(500).json({ message: "সার্ভার এরর!", error: error.message });
    }
};
