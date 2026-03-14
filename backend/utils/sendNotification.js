const sendNotification = (userId, message) => {
    // এখানে পরবর্তীতে Email (Nodemailer) বা Firebase Push Notification অ্যাড করা যাবে
    console.log(`Notification sent to User ID ${userId}: ${message}`);
};

module.exports = sendNotification;
