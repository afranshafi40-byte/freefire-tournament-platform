const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['deposit', 'withdraw', 'tournament_fee', 'prize_money'], required: true },
    amount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ['bkash', 'nagad', 'rocket', 'upay', 'wallet'], required: true },
    accountNumber: { type: String }, // যে নম্বর থেকে টাকা পাঠিয়েছে বা রিসিভ করবে
    transactionId: { type: String }, // TrxID
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    tournament: { type: mongoose.Schema.Types.ObjectId, ref: 'Tournament', default: null } // যদি স্লট ফি বা প্রাইজ হয়
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);
