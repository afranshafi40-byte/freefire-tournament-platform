import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';

const TournamentDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    
    const [tournament, setTournament] = useState(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const { data } = await API.get(`/tournaments/${id}`);
                setTournament(data);
            } catch (error) {
                setMessage("টুর্নামেন্টের তথ্য পাওয়া যায়নি!");
            }
        };
        fetchDetails();
    }, [id]);

    const handleJoin = async () => {
        if (!user) {
            navigate('/login'); // লগইন না থাকলে লগইন পেজে পাঠাবে
            return;
        }
        try {
            const { data } = await API.post(`/tournaments/${id}/join`);
            setMessage(data.message);
            // জয়েন হওয়ার পর ডাটা রিফ্রেশ করা
            const res = await API.get(`/tournaments/${id}`);
            setTournament(res.data);
        } catch (error) {
            setMessage(error.response?.data?.message || "জয়েন করতে সমস্যা হচ্ছে!");
        }
    };

    if (!tournament) return <h3 style={{ color: '#fff', textAlign: 'center', marginTop: '50px' }}>Loading...</h3>;

    return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '40px', color: '#fff' }}>
            <div style={{ backgroundColor: '#1a1a1a', padding: '30px', borderRadius: '10px', width: '500px', border: '1px solid #333' }}>
                <h2 style={{ color: '#f39c12', borderBottom: '1px solid #444', paddingBottom: '10px' }}>{tournament.title}</h2>
                {message && <p style={{ color: '#e74c3c', fontWeight: 'bold', textAlign: 'center' }}>{message}</p>}
                
                <p>🗺️ <strong>Map:</strong> {tournament.map}</p>
                <p>🎮 <strong>Mode:</strong> {tournament.mode}</p>
                <p>🏆 <strong>Prize Pool:</strong> <span style={{ color: '#f39c12', fontWeight: 'bold' }}>৳{tournament.prizePool}</span></p>
                <p>🎟️ <strong>Entry Fee:</strong> ৳{tournament.entryFee}</p>
                <p>👥 <strong>Slots:</strong> {tournament.joinedPlayers?.length || 0} / {tournament.totalSlots}</p>
                <p>⏰ <strong>Match Time:</strong> {new Date(tournament.matchTime).toLocaleString()}</p>
                
                {/* রুম আইডি ও পাসওয়ার্ড (শুধুমাত্র যারা জয়েন করেছে তারা দেখবে) */}
                {user && tournament.joinedPlayers?.some(p => p._id === user._id) && tournament.roomId && (
                    <div style={{ backgroundColor: '#2ecc71', color: '#000', padding: '10px', borderRadius: '5px', marginTop: '15px', fontWeight: 'bold' }}>
                        <p>🏠 Room ID: {tournament.roomId}</p>
                        <p>🔑 Password: {tournament.roomPassword}</p>
                    </div>
                )}

                <button onClick={handleJoin} style={{ width: '100%', padding: '15px', backgroundColor: '#f39c12', color: '#000', fontWeight: 'bold', fontSize: '16px', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '20px' }}>
                    {user ? '🔥 JOIN TOURNAMENT 🔥' : 'Login to Join'}
                </button>
            </div>
        </div>
    );
};

export default TournamentDetails;
