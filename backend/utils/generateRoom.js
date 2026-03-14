// ৬ ডিজিটের রেন্ডম রুম আইডি এবং পাসওয়ার্ড তৈরি করার ইউটিলিটি
const generateRoomId = () => {
    return Math.floor(100000 + Math.random() * 900000).toString(); 
};

const generateRoomPassword = () => {
    return Math.random().toString(36).slice(-6); 
};

module.exports = { generateRoomId, generateRoomPassword };
