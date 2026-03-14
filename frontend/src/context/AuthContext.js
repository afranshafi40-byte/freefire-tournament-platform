import React, { createContext, useState, useEffect } from 'react';

// Context তৈরি করা
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    // অ্যাপ লোড হওয়ার সময় লোকাল স্টোরেজ থেকে ইউজারের তথ্য চেক করা
    useEffect(() => {
        const storedUser = localStorage.getItem('userInfo');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    // লগইন ফাংশন: তথ্য সেভ করা
    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('userInfo', JSON.stringify(userData));
    };

    // লগআউট ফাংশন: তথ্য মুছে ফেলা
    const logout = () => {
        setUser(null);
        localStorage.removeItem('userInfo');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
