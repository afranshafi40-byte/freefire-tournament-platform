const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next(); // অ্যাডমিন হলে পরের ধাপে যাবে
    } else {
        res.status(401).json({ message: "অ্যাডমিন ছাড়া এই অ্যাক্সেস নিষেধ!" });
    }
};

module.exports = { admin };
