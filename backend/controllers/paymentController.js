const Transaction = require('../models/Transaction');
const User = require('../models/User');

// ইউজার - ডিপোজিট রিকোয়েস্ট (টাকা অ্যাড করার জন্য)
exports.requestDeposit = async (req, res) => {
    try {
        const { amount, paymentMethod, accountNumber, transactionId } = req.body;
        
        const transaction = await Transaction.create({
            user: req.user.id, // লগইন করা ইউজারের আইডি
            type: 'deposit',
            amount,
            paymentMethod,
            accountNumber,
            transactionId,
            status: 'pending' // রিকোয়েস্ট পেন্ডিং থাকবে
        });

        res.status(201).json({ message: "ডিপোজিট রিকোয়েস্ট পাঠানো হয়েছে। অ্যাডমিন অ্যাপ্রুভ করলে ব্যালেন্স অ্যাড হবে!", transaction });
    } catch (error) {
        res.status(500).json({ message: "সার্ভার এরর!", error: error.message });
    }
};

// ইউজার - উইথড্র রিকোয়েস্ট (টাকা তোলার জন্য)
exports.requestWithdraw = async (req, res) => {
    try {
        const { amount, paymentMethod, accountNumber } = req.body;
        const user = await User.findById(req.user.id);

        // ব্যালেন্স চেক
        if (user.walletBalance < amount) {
            return res.status(400).json({ message: "আপনার ওয়ালেটে পর্যাপ্ত ব্যালেন্স নেই!" });
        }

        // উইথড্র রিকোয়েস্ট করার সাথে সাথেই ইউজারের ব্যালেন্স কেটে রাখা হলো (যাতে একই টাকা বারবার উইথড্র না করতে পারে)
        user.walletBalance -= amount;
        await user.save();

        const transaction = await Transaction.create({
            user: req.user.id,
            type: 'withdraw',
            amount,
            paymentMethod,
            accountNumber,
            status: 'pending'
        });

        res.status(201).json({ message: "উইথড্র রিকোয়েস্ট সফলভাবে পাঠানো হয়েছে।", transaction });
    } catch (error) {
        res.status(500).json({ message: "সার্ভার এরর!", error: error.message });
    }
};

// অ্যাডমিন - সব ট্রানজেকশন রিকোয়েস্ট দেখা
exports.getAllTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find().populate('user', 'name inGameName phone').sort({ createdAt: -1 });
        res.status(200).json(transactions);
    } catch (error) {
        res.status(500).json({ message: "সার্ভার এরর!", error: error.message });
    }
};

// অ্যাডমিন - পেমেন্ট অ্যাপ্রুভ বা রিজেক্ট করা
exports.updateTransactionStatus = async (req, res) => {
    try {
        const { status } = req.body; // 'approved' অথবা 'rejected' আসবে
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({ message: "ট্রানজেকশন পাওয়া যায়নি!" });
        }
        if (transaction.status !== 'pending') {
            return res.status(400).json({ message: "এই ট্রানজেকশন আগেই প্রসেস করা হয়েছে!" });
        }

        const user = await User.findById(transaction.user);

        // অ্যাডমিন যদি অ্যাপ্রুভ করে
        if (status === 'approved') {
            if (transaction.type === 'deposit') {
                user.walletBalance += transaction.amount; // ডিপোজিট হলে ব্যালেন্স যোগ হবে
                await user.save();
            }
            // withdraw এর ক্ষেত্রে ব্যালেন্স রিকোয়েস্টের সময়ই কাটা হয়েছে, তাই শুধু অ্যাপ্রুভ স্ট্যাটাস সেভ হবে
        } 
        // অ্যাডমিন যদি রিজেক্ট করে
        else if (status === 'rejected') {
            if (transaction.type === 'withdraw') {
                user.walletBalance += transaction.amount; // উইথড্র রিজেক্ট হলে কাটা টাকা আবার ফেরত দেওয়া হবে
                await user.save();
            }
        }

        transaction.status = status;
        await transaction.save();

        res.status(200).json({ message: `পেমেন্ট ${status} করা হয়েছে!`, transaction });
    } catch (error) {
        res.status(500).json({ message: "সার্ভার এরর!", error: error.message });
    }
};
