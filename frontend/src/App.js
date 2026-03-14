import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import TournamentDetails from './pages/TournamentDetails';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import ManageTournaments from './pages/Admin/ManageTournaments';
import ApprovePayments from './pages/Admin/ApprovePayments';
import SendRoomDetails from './pages/Admin/SendRoomDetails'; // নতুন যোগ করা হলো

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tournament/:id" element={<TournamentDetails />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/tournaments" element={<ManageTournaments />} />
          <Route path="/admin/payments" element={<ApprovePayments />} />
          <Route path="/admin/send-room" element={<SendRoomDetails />} /> {/* নতুন রাউট */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
