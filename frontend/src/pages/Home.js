import React, { useState, useEffect } from 'react';
import API from '../services/api';
import TournamentCard from '../components/TournamentCard';

const Home = () => {
    const [tournaments, setTournaments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTournaments = async () => {
            try {
                const { data } = await API.get('/tournaments');
                setTournaments(data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching tournaments:", error);
                setLoading(false);
            }
        };
        fetchTournaments();
    }, []);

    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2 style={{ color: '#f39c12', marginBottom: '30px' }}>🔥 Upcoming & Ongoing Tournaments 🔥</h2>
            
            {loading ? (
                <h3 style={{ color: '#fff' }}>Loading Tournaments...</h3>
            ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {tournaments.length > 0 ? (
                        tournaments.map((tournament) => (
                            <TournamentCard key={tournament._id} tournament={tournament} />
                        ))
                    ) : (
                        <h3 style={{ color: '#fff' }}>বর্তমানে কোনো টুর্নামেন্ট নেই!</h3>
                    )}
                </div>
            )}
        </div>
    );
};

export default Home;
