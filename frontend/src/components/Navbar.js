import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/'); // লগআউট করার পর হোমপেজে পাঠিয়ে দেবে
    };

    return (
        <nav style={styles.nav}>
            <div style={styles.logo}>
                <Link to="/" style={styles.logoText}>⚡ FF Tournaments</Link>
            </div>
            <div style={styles.links}>
                <Link to="/" style={styles.link}>Home</Link>
                
                {/* ইউজার যদি লগইন করা থাকে */}
                {user ? (
                    <>
                        {user.role === 'user' && (
                            <span style={styles.wallet}>💰 ৳ {user.walletBalance || 0}</span>
                        )}
                        
                        {user.role === 'admin' ? (
                            <Link to="/admin" style={styles.link}>Admin Panel</Link>
                        ) : (
                            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
                        )}
                        
                        <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
                    </>
                ) : (
                    /* ইউজার যদি লগইন করা না থাকে (গেস্ট মোড) */
                    <>
                        <Link to="/login" style={styles.link}>Login</Link>
                        <Link to="/register" style={styles.registerBtn}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

// ডিজাইনের জন্য ইনলাইন সিএসএস (গেমিং থিম)
const styles = {
    nav: { display: 'flex', justifyContent: 'space-between', padding: '15px 30px', backgroundColor: '#1a1a1a', alignItems: 'center', borderBottom: '2px solid #f39c12' },
    logoText: { fontSize: '24px', fontWeight: 'bold', color: '#f39c12', textDecoration: 'none', letterSpacing: '1px' },
    links: { display: 'flex', gap: '20px', alignItems: 'center' },
    link: { color: '#ffffff', textDecoration: 'none', fontSize: '16px', fontWeight: '500', transition: '0.3s' },
    wallet: { color: '#2ecc71', fontWeight: 'bold', fontSize: '16px', backgroundColor: '#2c3e50', padding: '5px 10px', borderRadius: '5px' },
    registerBtn: { backgroundColor: '#f39c12', color: '#000', textDecoration: 'none', padding: '8px 15px', borderRadius: '5px', fontWeight: 'bold' },
    logoutBtn: { backgroundColor: '#e74c3c', color: '#fff', border: 'none', padding: '8px 15px', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }
};

export default Navbar;
