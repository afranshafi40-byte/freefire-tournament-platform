const calculateWallet = (currentBalance, amount, type) => {
    if (type === 'add') {
        return currentBalance + amount;
    } else if (type === 'deduct') {
        return currentBalance - amount;
    }
    return currentBalance;
};

module.exports = calculateWallet;
