import React, { useState, useEffect } from 'react';
import API from '../../services/api';

const ApprovePayments = () => {
    const [transactions, setTransactions] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchTransactions();
    }, []);

    const fetchTransactions = async () => {
        try {
            const { data } = await API.get('/payments/admin/all');
            setTransactions(data);
        } catch (error) {
            console.error("Error fetching transactions");
        }
    };

    const handleAction = async (id, status) => {
        try {
            const { data } = await API.put(`/payments/admin/update/${id}`, { status });
            setMessage(data.message);
            fetchTransactions(); // আপডেট হওয়ার পর লিস্ট রিফ্রেশ করা
        } catch (error) {
            setMessage("অ্যাকশন ফেইল হয়েছে!");
        }
    };

    return (
        <div style={{ padding: '40px', color: '#fff', maxWidth: '900px', margin: 'auto' }}>
            <h2 style={{ color: '#f39c12', textAlign: 'center' }}>💳 Payment Requests</h2>
            {message && <p style={{ color: '#2ecc71', textAlign: 'center', fontWeight: 'bold' }}>{message}</p>}

            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', backgroundColor: '#1a1a1a' }}>
                <thead>
                    <tr style={{ backgroundColor: '#333', color: '#f39c12', textAlign: 'left' }}>
                        <th style={styles.th}>User</th>
                        <th style={styles.th}>Type</th>
                        <th style={styles.th}>Amount</th>
                        <th style={styles.th}>Method / A/C</th>
                        <th style={styles.th}>TrxID</th>
                        <th style={styles.th}>Status</th>
                        <th style={styles.th}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.map((t) => (
                        <tr key={t._id} style={{ borderBottom: '1px solid #444' }}>
                            <td style={styles.td}>{t.user?.name}</td>
                            <td style={styles.td}>{t.type.toUpperCase()}</td>
                            <td style={styles.td}>৳{t.amount}</td>
                            <td style={styles.td}>{t.paymentMethod} <br/> {t.accountNumber}</td>
                            <td style={styles.td}>{t.transactionId || 'N/A'}</td>
                            <td style={styles.td}>
                                <span style={{ color: t.status === 'pending' ? '#f39c12' : t.status === 'approved' ? '#2ecc71' : '#e74c3c' }}>
                                    {t.status}
                                </span>
                            </td>
                            <td style={styles.td}>
                                {t.status === 'pending' && (
                                    <>
                                        <button onClick={() => handleAction(t._id, 'approved')} style={styles.approveBtn}>Approve</button>
                                        <button onClick={() => handleAction(t._id, 'rejected')} style={styles.rejectBtn}>Reject</button>
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const styles = {
    th: { padding: '12px', borderBottom: '2px solid #555' },
    td: { padding: '12px' },
    approveBtn: { backgroundColor: '#2ecc71', color: '#000', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer', marginRight: '5px', fontWeight: 'bold' },
    rejectBtn: { backgroundColor: '#e74c3c', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer', fontWeight: 'bold' }
};

export default ApprovePayments;
