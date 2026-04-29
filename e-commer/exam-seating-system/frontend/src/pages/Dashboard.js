import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalClassrooms: 0,
    totalExams: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };

      const [studentsRes, classroomsRes, examsRes] = await Promise.all([
        axios.get('http://localhost:5001/api/students', { headers }),
        axios.get('http://localhost:5001/api/classrooms', { headers }),
        axios.get('http://localhost:5001/api/exams', { headers })
      ]);

      setStats({
        totalStudents: studentsRes.data.length,
        totalClassrooms: classroomsRes.data.length,
        totalExams: examsRes.data.length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const StatCard = ({ title, value, color }) => (
    <div style={{ 
      backgroundColor: 'white', 
      padding: '30px', 
      borderRadius: '8px', 
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      textAlign: 'center',
      borderLeft: `4px solid ${color}`
    }}>
      <h3 style={{ color: '#2c3e50', marginBottom: '10px' }}>{title}</h3>
      <p style={{ fontSize: '36px', fontWeight: 'bold', color: color }}>{value}</p>
    </div>
  );

  return (
    <div>
      <h1 style={{ marginBottom: '30px', color: '#2c3e50' }}>Dashboard</h1>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px' 
      }}>
        <StatCard title="Total Students" value={stats.totalStudents} color="#3498db" />
        <StatCard title="Total Classrooms" value={stats.totalClassrooms} color="#2ecc71" />
        <StatCard title="Total Exams" value={stats.totalExams} color="#e74c3c" />
      </div>
      
      <div style={{ 
        backgroundColor: 'white', 
        padding: '30px', 
        borderRadius: '8px', 
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginTop: '30px'
      }}>
        <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <button style={{ 
            padding: '10px 20px', 
            backgroundColor: '#3498db', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            Add New Student
          </button>
          <button style={{ 
            padding: '10px 20px', 
            backgroundColor: '#2ecc71', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            Add New Classroom
          </button>
          <button style={{ 
            padding: '10px 20px', 
            backgroundColor: '#e74c3c', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            Create New Exam
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;