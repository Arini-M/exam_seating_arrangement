import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Classrooms from './pages/Classrooms';
import Exams from './pages/Exams';
import Layout from './components/Layout';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  if (loading) return <div>Loading...</div>;

  return (
    <Router>
      <div className="App">
        <Toaster position="top-right" />
        <Routes>
          <Route 
            path="/login" 
            element={!user ? <Login onLogin={login} /> : <Navigate to="/" />} 
          />
          <Route 
            path="/" 
            element={user ? <Layout user={user} onLogout={logout}><Dashboard /></Layout> : <Navigate to="/login" />} 
          />
          <Route 
            path="/students" 
            element={user ? <Layout user={user} onLogout={logout}><Students /></Layout> : <Navigate to="/login" />} 
          />
          <Route 
            path="/classrooms" 
            element={user ? <Layout user={user} onLogout={logout}><Classrooms /></Layout> : <Navigate to="/login" />} 
          />
          <Route 
            path="/exams" 
            element={user ? <Layout user={user} onLogout={logout}><Exams /></Layout> : <Navigate to="/login" />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;