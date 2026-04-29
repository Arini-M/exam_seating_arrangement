import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Classrooms = () => {
  const [classrooms, setClassrooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    roomNumber: '',
    floor: '',
    rows: '',
    columns: ''
  });

  useEffect(() => {
    fetchClassrooms();
  }, []);

  const fetchClassrooms = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5001/api/classrooms', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setClassrooms(response.data);
    } catch (error) {
      toast.error('Error fetching classrooms');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5001/api/classrooms', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Classroom added successfully');
      setFormData({ roomNumber: '', floor: '', rows: '', columns: '' });
      setShowForm(false);
      fetchClassrooms();
    } catch (error) {
      toast.error('Error adding classroom');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this classroom?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5001/api/classrooms/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Classroom deleted successfully');
        fetchClassrooms();
      } catch (error) {
        toast.error('Error deleting classroom');
      }
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ color: '#2c3e50' }}>Classrooms ({classrooms.length})</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#2ecc71', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {showForm ? 'Cancel' : 'Add Classroom'}
        </button>
      </div>

      {showForm && (
        <div style={{ 
          backgroundColor: 'white', 
          padding: '20px', 
          borderRadius: '8px', 
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          marginBottom: '20px'
        }}>
          <h3 style={{ marginBottom: '15px' }}>Add New Classroom</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
            <input
              type="text"
              placeholder="Room Number"
              value={formData.roomNumber}
              onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
              style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              required
            />
            <input
              type="number"
              placeholder="Floor"
              value={formData.floor}
              onChange={(e) => setFormData({ ...formData, floor: e.target.value })}
              style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              required
            />
            <input
              type="number"
              placeholder="Rows"
              value={formData.rows}
              onChange={(e) => setFormData({ ...formData, rows: e.target.value })}
              style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              required
            />
            <input
              type="number"
              placeholder="Columns"
              value={formData.columns}
              onChange={(e) => setFormData({ ...formData, columns: e.target.value })}
              style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              required
            />
            <button
              type="submit"
              style={{ 
                padding: '8px 16px', 
                backgroundColor: '#2ecc71', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Add Classroom
            </button>
          </form>
        </div>
      )}

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
        gap: '20px' 
      }}>
        {classrooms.map((classroom) => (
          <div key={classroom._id} style={{ 
            backgroundColor: 'white', 
            padding: '20px', 
            borderRadius: '8px', 
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ marginBottom: '10px', color: '#2c3e50' }}>Room {classroom.roomNumber}</h3>
            <p><strong>Floor:</strong> {classroom.floor}</p>
            <p><strong>Layout:</strong> {classroom.rows} × {classroom.columns}</p>
            <p><strong>Total Seats:</strong> {classroom.totalSeats}</p>
            <button
              onClick={() => handleDelete(classroom._id)}
              style={{ 
                marginTop: '15px',
                padding: '8px 16px', 
                backgroundColor: '#e74c3c', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Classrooms;