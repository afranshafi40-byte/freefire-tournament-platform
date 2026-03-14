import React, { useState, useEffect } from 'react';
import API from '../../services/api';

const SendRoomDetails = () => {
    const [tournaments, setTournaments] = useState([]);
    const [selectedTournament, setSelectedTournament] = useState('');
    const [roomId, setRoomId] = useState('');
    const [roomPassword, setRoomPassword] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchTournaments = async () => {
            try {
                const { data } = await API.get('/tournaments');
                setTournaments(data);
            } catch (error) {
                console.error("Error fetching tournaments");
            }
        };
        fetchTournaments();
    }, []);

    const handleSendDetails = async (e) => {
        e.preventDefault();
        if (!selectedTournament) return setMessage("দয়া করে একটি টুর্নামেন্ট নির্বাচন করুন!");

        try {
            const { data } = await API.put(`/tournaments/${selectedTournament}`, {
                roomId,
                roomPassword
            });
            setMessage("✅ রুম আইডি ও পাসওয়ার্ড সফলভাবে আপডেট হয়েছে!");
            setRoomId('');
            setRoomPassword('');
        } catch (error) {
            setMessage("❌ আপডেট ফেইল হয়েছে!");
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '40px', color: '#fff' }}>
            <form onSubmit={handleSendDetails} style={{ backgroundColor: '#1a1a1a', padding: '30px', borderRadius: '10px', width: '400px', border: '1px solid #333' }}>
                <h2 style={{ color: '#f39c12', textAlign: 'center' }}>Send Room Details</h2>
                {message && <p style={{ textAlign: 'center', fontWeight: 'bold', color: message.includes('✅') ? '#2ecc71' : 'red' }}>{message}</p>}
                
                <select style={styles.input} value={selectedTournament} onChange={(e) => setSelectedTournament(e.target.value)}>
                    <option value="">-- Select Tournament --</option>
                    {tournaments.map(t => (
                        <option key={t._id} value={t._id}>{t.title} - {new Date(t.matchTime).toLocaleString()}</option>
                    ))}
                </select>

                <input type="text" placeholder="Room ID" required style={styles.input} value={roomId} onChange={(e) => setRoomId(e.target.value)} />
                <input type="text" placeholder="Room Password" required style={styles.input} value={roomPassword} onChange={(e) => setRoomPassword(e.target.value)} />
                
                <button type="submit" style={styles.btn}>Send to Players</button>
            </form>
        </div>
    );
};

const styles = {
    input: { width: '100%', padding: '10px', margin: '10px 0', borderRadius: '5px', border: '1px solid #555', backgroundColor: '#222', color: '#fff', boxSizing: 'border-box' },
    btn: { width: '100%', padding: '12px', backgroundColor: '#f39c12', color: '#000', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }
};

export default SendRoomDetails;
