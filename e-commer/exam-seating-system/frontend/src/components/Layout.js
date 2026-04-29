import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children, user, onLogout }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard' },
    { path: '/students', label: 'Students' },
    { path: '/classrooms', label: 'Classrooms' },
    { path: '/exams', label: 'Exams' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <nav style={{ 
        width: '250px', 
        backgroundColor: '#2c3e50', 
        color: 'white', 
        padding: '20px' 
      }}>
        <h2 style={{ marginBottom: '30px' }}>Exam Seating</h2>
        <ul style={{ listStyle: 'none' }}>
          {navItems.map(item => (
            <li key={item.path} style={{ marginBottom: '10px' }}>
              <Link 
                to={item.path}
                style={{ 
                  color: location.pathname === item.path ? '#3498db' : 'white',
                  textDecoration: 'none',
                  display: 'block',
                  padding: '10px',
                  borderRadius: '5px',
                  backgroundColor: location.pathname === item.path ? '#34495e' : 'transparent'
                }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div style={{ position: 'absolute', bottom: '20px' }}>
          <p>Welcome, {user.username}</p>
          <button 
            onClick={onLogout}
            style={{ 
              marginTop: '10px', 
              padding: '8px 16px', 
              backgroundColor: '#e74c3c', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      </nav>
      <main style={{ flex: 1, padding: '20px', backgroundColor: '#ecf0f1' }}>
        {children}
      </main>
    </div>
  );
};

export default Layout;