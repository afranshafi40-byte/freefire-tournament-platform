const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// JWT টোকেন জেনারেট করার ফাংশন
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// ইউজার রেজিস্ট্রেশন
exports.register = async (req, res) => {
    try {
        const { name, email, phone, inGameName, uid, password, confirmPassword } = req.body;

        // পাসওয়ার্ড ম্যাচ করছে কিনা চেক
        if (password !== confirmPassword) {
            return res.status(400).json({ message: "পাসওয়ার্ড এবং কনফার্ম পাসওয়ার্ড মিলছে না!" });
        }

        // একই ইমেইল, ফোন নম্বর বা গেম ইউআইডি দিয়ে আগে অ্যাকাউন্ট আছে কিনা চেক
        const userExists = await User.findOne({ $or: [{ email }, { phone }, { uid }] });
        if (userExists) {
            return res.status(400).json({ message: "এই ইমেইল, ফোন নম্বর অথবা গেম ইউআইডি দিয়ে আগে থেকেই অ্যাকাউন্ট খোলা আছে!" });
        }

        // পাসওয়ার্ড হ্যাশ (সিকিউরিটির জন্য এনক্রিপ্ট) করা
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // নতুন ইউজার ডাটাবেসে সেভ করা
        const user = await User.create({
            name,
            email,
            phone,
            inGameName,
            uid,
            password: hashedPassword,
        });

        if (user) {
            res.status(201).json({
                _id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id, user.role)
            });
        } else {
            res.status(400).json({ message: "ইউজার তৈরি করা সম্ভব হয়নি!" });
        }
    } catch (error) {
        res.status(500).json({ message: "সার্ভার এরর!", error: error.message });
    }
};

// ইউজার লগইন
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        // ইউজার আছে কিনা এবং পাসওয়ার্ড ঠিক আছে কিনা চেক
        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({
                _id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id, user.role)
            });
        } else {
            res.status(401).json({ message: "ইমেইল বা পাসওয়ার্ড ভুল দিয়েছেন!" });
        }
    } catch (error) {
        res.status(500).json({ message: "সার্ভার এরর!", error: error.message });
    }
};

// অ্যাডমিন লগইন
exports.adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        // .env ফাইলে থাকা অ্যাডমিন ক্রেডেনশিয়ালের সাথে চেক করা
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            res.json({
                name: "Admin",
                email: email,
                role: "admin",
                token: generateToken("admin_account", "admin")
            });
        } else {
            res.status(401).json({ message: "অ্যাডমিন ইমেইল বা পাসওয়ার্ড ভুল!" });
        }
    } catch (error) {
        res.status(500).json({ message: "সার্ভার এরর!", error: error.message });
    }
};
