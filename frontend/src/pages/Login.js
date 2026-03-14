import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // প্রথমে অ্যাডমিন চেক করবে, না হলে ইউজার লগইন
            const endpoint = email === 'afranshafi40@gmail.com' ? '/auth/admin-login' : '/auth/login';
            const { data } = await API.post(endpoint, { email, password });
            
            login(data); // Context এ ডাটা সেভ
            if(data.role === 'admin') navigate('/admin');
            else navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'লগইন ফেইল হয়েছে!');
        }
    };

    return (
        <div style={styles.container}>
            <form onSubmit={handleLogin} style={styles.form}>
                <h2 style={{ color: '#f39c12', textAlign: 'center' }}>Login to Your Account</h2>
                {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                
                <input type="email" placeholder="Email Address" required style={styles.input} 
                    value={email} onChange={(e) => setEmail(e.target.value)} />
                
                <input type="password" placeholder="Password" required style={styles.input} 
                    value={password} onChange={(e) => setPassword(e.target.value)} />
                
                <button type="submit" style={styles.button}>Login</button>
            </form>
        </div>
    );
};

const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' },
    form: { backgroundColor: '#1a1a1a', padding: '40px', borderRadius: '10px', width: '350px', border: '1px solid #333' },
    input: { width: '100%', padding: '10px', margin: '10px 0', borderRadius: '5px', border: '1px solid #555', backgroundColor: '#222', color: '#fff' },
    button: { width: '100%', padding: '12px', backgroundColor: '#f39c12', color: '#000', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }
};

export default Login;
