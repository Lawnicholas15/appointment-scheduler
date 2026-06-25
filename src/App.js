import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Register from './Register';
import Login from './Login';

function App() {
  return (
    <Router>
      <div style={{ fontFamily: 'sans-serif', minHeight: '100vh', backgroundColor: '#f9f9f9', padding: '20px' }}>
        
        {/* Navigation Bar */}
        <nav style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '30px' }}>
          <Link to="/login" style={{ textDecoration: 'none', color: '#007BFF', fontWeight: 'bold' }}>Login Portal</Link>
          <Link to="/register" style={{ textDecoration: 'none', color: '#007BFF', fontWeight: 'bold' }}>Register Portal</Link>
        </nav>

        <h1 style={{ textAlign: 'center', color: '#333' }}>Appointment System</h1>

        {/* Route Configuration */}
        <Routes>
          {/* Redirect root URL "/" automatically to "/login" */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
        
      </div>
    </Router>
  );
}

export default App;