import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './App.css';
import { AuthProvider } from './context/AuthContext'; // নতুন যুক্ত করা হলো

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* AuthProvider দিয়ে পুরো অ্যাপ মুড়িয়ে দেওয়া হলো */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
