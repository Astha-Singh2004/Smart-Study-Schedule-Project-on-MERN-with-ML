import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import Dashboard from './pages/Dashboard.jsx';
import AddSubject from './pages/AddSubject.jsx';
import Schedule from './pages/Schedule.jsx';
import Navbar from './components/Navbar.jsx';
import AdminPanel from './pages/AdminPanel.jsx';
import bgImage from './assets/ss.jpg';

function App() {
  const hideNavbar = ['/', '/register', '/admin'].includes(window.location.pathname);

  return (
    <Router>
      <div
        className="min-h-screen bg-cover bg-no-repeat bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="min-h-screen bg-gray-100">
          {!hideNavbar && <Navbar />}
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/add-subject" element={<AddSubject />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/adminpanel" element={<AdminPanel />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
