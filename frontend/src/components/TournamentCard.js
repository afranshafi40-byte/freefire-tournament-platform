import React from 'react';
import { useNavigate } from 'react-router-dom';

const TournamentCard = ({ tournament }) => {
    const navigate = useNavigate();

    // বিস্তারিত দেখার বা জয়েন করার পেজে যাওয়ার ফাংশন
    const handleJoinClick = () => {
        navigate(`/tournament/${tournament._id}`);
    };

    return (
        <div style={styles.card}>
            <div style={styles.cardHeader}>
                <h3 style={styles.title}>{tournament.title}</h3>
                <span style={styles.status(tournament.status)}>{tournament.status.toUpperCase()}</span>
            </div>
            
            <div style={styles.infoContainer}>
                <div style={styles.infoRow}>
                    <span>🗺️ Map: <strong>{tournament.map}</strong></span>
                    <span>🎮 Mode: <strong>{tournament.mode}</strong></span>
                </div>
                <div style={styles.infoRow}>
                    <span>🏆 Prize: <strong style={{color: '#f39c12'}}>৳{tournament.prizePool}</strong></span>
                    <span>🎟️ Fee: <strong>৳{tournament.entryFee}</strong></span>
                </div>
                <div style={styles.infoRow}>
                    <span>👥 Slots: <strong>{tournament.joinedPlayers?.length || 0} / {tournament.totalSlots}</strong></span>
                    <span>⏰ Time: <strong>{new Date(tournament.matchTime).toLocaleString()}</strong></span>
                </div>
            </div>

            <button onClick={handleJoinClick} style={styles.joinBtn}>
                View Details & Join
            </button>
        </div>
    );
};

// ডিজাইনের জন্য ইনলাইন সিএসএস
const styles = {
    card: { backgroundColor: '#222', border: '1px solid #333', borderRadius: '10px', padding: '20px', margin: '15px', width: '320px', color: '#fff', boxShadow: '0 5px 15px rgba(0,0,0,0.5)', transition: 'transform 0.2s' },
    cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #444', paddingBottom: '10px', marginBottom: '15px' },
    title: { margin: 0, fontSize: '18px', color: '#f39c12' },
    status: (status) => ({
        fontSize: '12px', fontWeight: 'bold', padding: '3px 8px', borderRadius: '3px',
        backgroundColor: status === 'upcoming' ? '#3498db' : status === 'ongoing' ? '#e67e22' : '#2ecc71',
        color: '#fff'
    }),
    infoContainer: { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' },
    infoRow: { display: 'flex', justifyContent: 'space-between', fontSize: '14px', backgroundColor: '#1a1a1a', padding: '8px', borderRadius: '5px' },
    joinBtn: { width: '100%', backgroundColor: '#f39c12', color: '#000', border: 'none', padding: '12px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', textTransform: 'uppercase' }
};

export default TournamentCard;
