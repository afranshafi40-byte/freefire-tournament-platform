import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [stats, setStats] = useState({ totalUsers: 0, totalTournaments: 0, totalPendingPayments: 0 });

    useEffect(() => {
        // অ্যাডমিন ছাড়া অন্য কেউ এই পেজে আসতে পারবে না
        if (!user || user.role !== 'admin') {
            navigate('/');
            return;
        }

        const fetchStats = async () => {
            try {
                const { data } = await API.get('/admin/stats');
                setStats(data);
            } catch (error) {
                console.error("Stats fetch error:", error);
            }
        };
        fetchStats();
    }, [user, navigate]);

    return (
        <div style={{ padding: '40px', color: '#fff', textAlign: 'center' }}>
            <h1 style={{ color: '#f39c12' }}>👑 Admin Dashboard 👑</h1>
            
            <div style={styles.statsContainer}>
                <div style={styles.statBox}>
                    <h3>Total Users</h3>
                    <h2>{stats.totalUsers}</h2>
                </div>
                <div style={styles.statBox}>
                    <h3>Tournaments</h3>
                    <h2>{stats.totalTournaments}</h2>
                </div>
                <div style={styles.statBox}>
                    <h3>Pending Payments</h3>
                    <h2 style={{ color: '#e74c3c' }}>{stats.totalPendingPayments}</h2>
                </div>
            </div>

            <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
                <Link to="/admin/tournaments" style={styles.btn}>🎮 Manage Tournaments</Link>
                <Link to="/admin/payments" style={styles.btn}>💳 Approve Payments</Link>
            </div>
        </div>
    );
};

const styles = {
    statsContainer: { display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px', flexWrap: 'wrap' },
    statBox: { backgroundColor: '#1a1a1a', padding: '20px', borderRadius: '10px', width: '200px', border: '1px solid #f39c12' },
    btn: { backgroundColor: '#f39c12', color: '#000', padding: '15px 30px', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold', fontSize: '18px' }
};

export default AdminDashboard;
