import React, { useState } from 'react';
import API from '../../services/api';

const ManageTournaments = () => {
    const [formData, setFormData] = useState({
        title: '', map: 'Bermuda', mode: 'Solo', entryFee: '', prizePool: '', totalSlots: '', matchTime: ''
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const { data } = await API.post('/tournaments', formData);
            setMessage("✅ " + data.message);
            // ফর্ম ক্লিয়ার করা
            setFormData({ title: '', map: 'Bermuda', mode: 'Solo', entryFee: '', prizePool: '', totalSlots: '', matchTime: '' });
        } catch (error) {
            setMessage("❌ " + (error.response?.data?.message || "টুর্নামেন্ট তৈরি ফেইল হয়েছে!"));
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '40px', color: '#fff' }}>
            <form onSubmit={handleCreate} style={{ backgroundColor: '#1a1a1a', padding: '30px', borderRadius: '10px', width: '400px', border: '1px solid #333' }}>
                <h2 style={{ color: '#f39c12', textAlign: 'center' }}>Create Tournament</h2>
                {message && <p style={{ textAlign: 'center', fontWeight: 'bold', color: message.includes('✅') ? '#2ecc71' : 'red' }}>{message}</p>}
                
                <input type="text" name="title" placeholder="Tournament Title" required style={styles.input} value={formData.title} onChange={handleChange} />
                <select name="map" style={styles.input} value={formData.map} onChange={handleChange}>
                    <option value="Bermuda">Bermuda</option>
                    <option value="Purgatory">Purgatory</option>
                    <option value="Kalahari">Kalahari</option>
                </select>
                <select name="mode" style={styles.input} value={formData.mode} onChange={handleChange}>
                    <option value="Solo">Solo</option>
                    <option value="Duo">Duo</option>
                    <option value="Squad">Squad</option>
                </select>
                <input type="number" name="entryFee" placeholder="Entry Fee (৳)" required style={styles.input} value={formData.entryFee} onChange={handleChange} />
                <input type="number" name="prizePool" placeholder="Prize Pool (৳)" required style={styles.input} value={formData.prizePool} onChange={handleChange} />
                <input type="number" name="totalSlots" placeholder="Total Slots (e.g., 48)" required style={styles.input} value={formData.totalSlots} onChange={handleChange} />
                <input type="datetime-local" name="matchTime" required style={styles.input} value={formData.matchTime} onChange={handleChange} />
                
                <button type="submit" style={styles.btn}>Publish Tournament</button>
            </form>
        </div>
    );
};

const styles = {
    input: { width: '100%', padding: '10px', margin: '10px 0', borderRadius: '5px', border: '1px solid #555', backgroundColor: '#222', color: '#fff', boxSizing: 'border-box' },
    btn: { width: '100%', padding: '12px', backgroundColor: '#f39c12', color: '#000', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }
};

export default ManageTournaments;
