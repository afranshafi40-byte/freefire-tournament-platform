const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // অ্যাডমিন হলে সরাসরি পারমিশন
            if(decoded.role === 'admin') {
                req.user = { id: decoded.id, role: 'admin' };
            } else {
                req.user = await User.findById(decoded.id).select('-password');
            }
            next();
        } catch (error) {
            res.status(401).json({ message: "অথোরাইজেশন ফেইল, লগইন টোকেন কাজ করছে না!" });
        }
    }

    if (!token) {
        res.status(401).json({ message: "কোনো টোকেন পাওয়া যায়নি, দয়া করে লগইন করুন!" });
    }
};

module.exports = { protect };
