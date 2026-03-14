import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', inGameName: '', uid: '', password: '', confirmPassword: ''
    });
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // পাসওয়ার্ড স্ট্রং কিনা চেক (কমপক্ষে ৬ ক্যারেক্টার)
    const isPasswordStrong = formData.password.length >= 6;
    // কনফার্ম পাসওয়ার্ড মিলেছে কিনা চেক
    const isPasswordMatch = formData.password && formData.password === formData.confirmPassword;

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!isPasswordMatch) return setError("পাসওয়ার্ড মিলছে না!");
        if (!isPasswordStrong) return setError("পাসওয়ার্ড আরও স্ট্রং হতে হবে (কমপক্ষে ৬ অক্ষর)!");

        try {
            const { data } = await API.post('/auth/register', formData);
            login(data);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'রেজিস্ট্রেশন ফেইল হয়েছে!');
        }
    };

    return (
        <div style={styles.container}>
            <form onSubmit={handleRegister} style={styles.form}>
                <h2 style={{ color: '#f39c12', textAlign: 'center' }}>Create Account</h2>
                {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                
                <input type="text" name="name" placeholder="Full Name" required style={styles.input} onChange={handleChange} />
                <input type="email" name="email" placeholder="Email Address" required style={styles.input} onChange={handleChange} />
                <input type="text" name="phone" placeholder="Phone Number" required style={styles.input} onChange={handleChange} />
                <input type="text" name="inGameName" placeholder="Free Fire In-Game Name" required style={styles.input} onChange={handleChange} />
                <input type="text" name="uid" placeholder="Free Fire UID" required style={styles.input} onChange={handleChange} />
                
                <div style={{ position: 'relative' }}>
                    <input type="password" name="password" placeholder="Create Password" required style={styles.input} onChange={handleChange} />
                    {isPasswordStrong && <span style={styles.tick}>✅ Strong</span>}
                </div>

                <div style={{ position: 'relative' }}>
                    <input type="password" name="confirmPassword" placeholder="Confirm Password" required style={styles.input} onChange={handleChange} />
                    {isPasswordMatch && <span style={styles.tick}>✅ Matched</span>}
                </div>

                <button type="submit" style={styles.button}>Register</button>
            </form>
        </div>
    );
};

const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '90vh', padding: '20px' },
    form: { backgroundColor: '#1a1a1a', padding: '40px', borderRadius: '10px', width: '400px', border: '1px solid #333' },
    input: { width: '100%', padding: '12px', margin: '10px 0', borderRadius: '5px', border: '1px solid #555', backgroundColor: '#222', color: '#fff', boxSizing: 'border-box' },
    button: { width: '100%', padding: '12px', backgroundColor: '#f39c12', color: '#000', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer', marginTop: '15px' },
    tick: { position: 'absolute', right: '10px', top: '22px', color: '#2ecc71', fontSize: '12px', fontWeight: 'bold', animation: 'fadeIn 0.5s' }
};

export default Register;
