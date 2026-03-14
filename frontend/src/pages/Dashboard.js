import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [amount, setAmount] = useState('');
    const [method, setMethod] = useState('bkash');
    const [account, setAccount] = useState('');
    const [transactionId, setTransactionId] = useState('');
    const [message, setMessage] = useState('');

    if (!user) {
        return <h2 style={{ color: 'red', textAlign: 'center', marginTop: '50px' }}>দয়া করে লগইন করুন!</h2>;
    }

    const handlePayment = async (type) => {
        try {
            const endpoint = type === 'deposit' ? '/payments/deposit' : '/payments/withdraw';
            const payload = { amount: Number(amount), paymentMethod: method, accountNumber: account };
            if (type === 'deposit') payload.transactionId = transactionId;

            const { data } = await API.post(endpoint, payload);
            setMessage(data.message);
            setAmount(''); setAccount(''); setTransactionId('');
        } catch (error) {
            setMessage(error.response?.data?.message || 'রিকোয়েস্ট ফেইল হয়েছে!');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.profileCard}>
                <h2 style={{ color: '#f39c12' }}>👤 My Profile</h2>
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>In-Game Name:</strong> {user.inGameName}</p>
                <p><strong>UID:</strong> {user.uid}</p>
                <h3 style={{ color: '#2ecc71', backgroundColor: '#222', padding: '10px', borderRadius: '5px' }}>
                    💰 Wallet Balance: ৳{user.walletBalance || 0}
                </h3>
            </div>

            <div style={styles.paymentCard}>
                <h2 style={{ color: '#3498db' }}>💳 Deposit / Withdraw</h2>
                {message && <p style={{ color: '#f39c12', fontWeight: 'bold' }}>{message}</p>}
                
                <input type="number" placeholder="Amount (৳)" style={styles.input} value={amount} onChange={(e) => setAmount(e.target.value)} />
                <select style={styles.input} value={method} onChange={(e) => setMethod(e.target.value)}>
                    <option value="bkash">bKash</option>
                    <option value="nagad">Nagad</option>
                    <option value="rocket">Rocket</option>
                </select>
                <input type="text" placeholder="Your Account Number" style={styles.input} value={account} onChange={(e) => setAccount(e.target.value)} />
                
                {/* শুধু ডিপোজিটের জন্য TrxID দরকার */}
                <input type="text" placeholder="Transaction ID (Only for Deposit)" style={styles.input} value={transactionId} onChange={(e) => setTransactionId(e.target.value)} />
                
                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                    <button style={styles.depositBtn} onClick={() => handlePayment('deposit')}>Add Money</button>
                    <button style={styles.withdrawBtn} onClick={() => handlePayment('withdraw')}>Withdraw</button>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: { display: 'flex', justifyContent: 'center', gap: '20px', padding: '40px', flexWrap: 'wrap', color: '#fff' },
    profileCard: { backgroundColor: '#1a1a1a', padding: '30px', borderRadius: '10px', width: '300px', border: '1px solid #333' },
    paymentCard: { backgroundColor: '#1a1a1a', padding: '30px', borderRadius: '10px', width: '350px', border: '1px solid #333' },
    input: { width: '100%', padding: '10px', margin: '10px 0', borderRadius: '5px', border: '1px solid #555', backgroundColor: '#222', color: '#fff', boxSizing: 'border-box' },
    depositBtn: { flex: 1, padding: '10px', backgroundColor: '#2ecc71', color: '#000', fontWeight: 'bold', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    withdrawBtn: { flex: 1, padding: '10px', backgroundColor: '#e74c3c', color: '#fff', fontWeight: 'bold', border: 'none', borderRadius: '5px', cursor: 'pointer' }
};

export default Dashboard;
