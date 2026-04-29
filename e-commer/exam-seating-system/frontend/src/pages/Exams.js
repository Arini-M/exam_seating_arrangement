import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Exams = () => {
  const [exams, setExams] = useState([]);
  const [students, setStudents] = useState([]);
  const [classrooms, setClassrooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [seatingView, setSeatingView] = useState(null);
  const [formData, setFormData] = useState({
    examName: '',
    subject: '',
    date: '',
    startTime: '',
    endTime: '',
    students: [],
    classrooms: []
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };

      const [examsRes, studentsRes, classroomsRes] = await Promise.all([
        axios.get('http://localhost:5001/api/exams', { headers }),
        axios.get('http://localhost:5001/api/students', { headers }),
        axios.get('http://localhost:5001/api/classrooms', { headers })
      ]);

      setExams(examsRes.data);
      setStudents(studentsRes.data);
      setClassrooms(classroomsRes.data);
    } catch (error) {
      toast.error('Error fetching data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      
      // Validate form data
      if (!formData.examName || !formData.subject || !formData.date || !formData.startTime || !formData.endTime) {
        toast.error('Please fill all required fields');
        return;
      }
      
      if (formData.students.length === 0 || formData.classrooms.length === 0) {
        toast.error('Please select at least one student and one classroom');
        return;
      }
      
      const response = await axios.post('http://localhost:5001/api/exams', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      console.log('Exam created:', response.data);
      toast.success('Exam created successfully');
      setFormData({
        examName: '',
        subject: '',
        date: '',
        startTime: '',
        endTime: '',
        students: [],
        classrooms: []
      });
      setShowForm(false);
      fetchData();
    } catch (error) {
      console.error('Error creating exam:', error);
      toast.error(error.response?.data?.message || 'Error creating exam');
    }
  };

  const generateSeating = async (examId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`http://localhost:5001/api/exams/${examId}/generate-seating`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Seating arrangement generated successfully');
      console.log('Seating generation response:', response.data);
      fetchData();
    } catch (error) {
      console.error('Error generating seating:', error);
      toast.error(error.response?.data?.message || 'Error generating seating arrangement');
    }
  };

  const viewSeating = async (examId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`http://localhost:5001/api/exams/${examId}/seating`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('Seating data:', response.data);
      if (!response.data || response.data.length === 0) {
        toast.error('No seating arrangement found. Please generate seating first.');
        return;
      }
      setSeatingView(response.data);
    } catch (error) {
      console.error('Error fetching seating:', error);
      toast.error(error.response?.data?.message || 'Error fetching seating arrangement');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ color: '#2c3e50' }}>Exams ({exams.length})</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#e74c3c', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {showForm ? 'Cancel' : 'Create Exam'}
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
          <h3 style={{ marginBottom: '15px' }}>Create New Exam</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '15px' }}>
              <input
                type="text"
                placeholder="Exam Name"
                value={formData.examName}
                onChange={(e) => setFormData({ ...formData, examName: e.target.value })}
                style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                required
              />
              <input
                type="text"
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                required
              />
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                required
              />
              <input
                type="time"
                placeholder="Start Time"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                required
              />
              <input
                type="time"
                placeholder="End Time"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                required
              />
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Select Students:</label>
              <select
                multiple
                value={formData.students}
                onChange={(e) => setFormData({ ...formData, students: Array.from(e.target.selectedOptions, option => option.value) })}
                style={{ width: '100%', height: '100px', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                {students.map(student => (
                  <option key={student._id} value={student._id}>
                    {student.registerNumber} - {student.name}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Select Classrooms:</label>
              <select
                multiple
                value={formData.classrooms}
                onChange={(e) => setFormData({ ...formData, classrooms: Array.from(e.target.selectedOptions, option => option.value) })}
                style={{ width: '100%', height: '80px', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                {classrooms.map(classroom => (
                  <option key={classroom._id} value={classroom._id}>
                    Room {classroom.roomNumber} ({classroom.totalSeats} seats)
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              style={{ 
                padding: '10px 20px', 
                backgroundColor: '#2ecc71', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Create Exam
            </button>
          </form>
        </div>
      )}

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', 
        gap: '20px' 
      }}>
        {exams.map((exam) => (
          <div key={exam._id} style={{ 
            backgroundColor: 'white', 
            padding: '20px', 
            borderRadius: '8px', 
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ marginBottom: '10px', color: '#2c3e50' }}>{exam.examName}</h3>
            <p><strong>Subject:</strong> {exam.subject}</p>
            <p><strong>Date:</strong> {new Date(exam.date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> {exam.startTime} - {exam.endTime}</p>
            <p><strong>Students:</strong> {exam.students?.length || 0}</p>
            <p><strong>Status:</strong> {exam.status}</p>
            
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {exam.status === 'draft' && (
                <button
                  onClick={() => generateSeating(exam._id)}
                  style={{ 
                    padding: '6px 12px', 
                    backgroundColor: '#f39c12', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  Generate Seating
                </button>
              )}
              {exam.status === 'scheduled' && (
                <button
                  onClick={() => viewSeating(exam._id)}
                  style={{ 
                    padding: '6px 12px', 
                    backgroundColor: '#3498db', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  View Seating
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {seatingView && (
        <div style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0, 
          backgroundColor: 'rgba(0,0,0,0.5)', 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{ 
            backgroundColor: 'white', 
            padding: '30px', 
            borderRadius: '8px', 
            maxWidth: '90%', 
            maxHeight: '90%', 
            overflow: 'auto',
            width: '100%'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
              <h2 style={{ color: '#2c3e50', margin: 0 }}>Seating Arrangement Layout</h2>
              <button
                onClick={() => setSeatingView(null)}
                style={{ 
                  padding: '8px 15px', 
                  backgroundColor: '#e74c3c', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Close
              </button>
            </div>
            
            {/* Group seating by classroom */}
            {Object.entries(
              seatingView.reduce((acc, seat) => {
                const roomKey = seat.classroom?.roomNumber || 'Unknown';
                if (!acc[roomKey]) acc[roomKey] = [];
                acc[roomKey].push(seat);
                return acc;
              }, {})
            ).map(([room, seats]) => {
              const maxRow = Math.max(...seats.map(s => s.row || 0));
              const maxCol = Math.max(...seats.map(s => s.column || 0));
              
              return (
                <div key={room} style={{ marginBottom: '40px' }}>
                  <h3 style={{ color: '#34495e', marginBottom: '20px', paddingBottom: '10px', borderBottom: '2px solid #3498db' }}>
                    Classroom: {room}
                  </h3>
                  
                  {/* Classroom Grid */}
                  <div style={{ 
                    display: 'inline-grid',
                    gridTemplateColumns: `repeat(${maxCol}, 50px)`,
                    gap: '8px',
                    padding: '20px',
                    backgroundColor: '#ecf0f1',
                    borderRadius: '8px',
                    marginBottom: '20px'
                  }}>
                    {Array.from({ length: maxRow }).map((_, rowIdx) =>
                      Array.from({ length: maxCol }).map((_, colIdx) => {
                        const seat = seats.find(s => s.row === rowIdx + 1 && s.column === colIdx + 1);
                        return (
                          <div
                            key={`${rowIdx}-${colIdx}`}
                            style={{
                              width: '50px',
                              height: '50px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              backgroundColor: seat ? '#2ecc71' : '#bdc3c7',
                              borderRadius: '4px',
                              color: 'white',
                              fontWeight: 'bold',
                              fontSize: '11px',
                              cursor: seat ? 'pointer' : 'default',
                              border: '1px solid #95a5a6',
                              textAlign: 'center',
                              padding: '2px'
                            }}
                            title={seat ? `${seat.student?.name || 'N/A'}\n${seat.student?.registerNumber || 'N/A'}` : 'Empty'}
                          >
                            {seat ? `R${rowIdx + 1}C${colIdx + 1}` : '-'}
                          </div>
                        );
                      })
                    )}
                  </div>
                  
                  {/* Seating Details Table */}
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ 
                      width: '100%', 
                      borderCollapse: 'collapse',
                      backgroundColor: 'white'
                    }}>
                      <thead style={{ backgroundColor: '#34495e', color: 'white' }}>
                        <tr>
                          <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #34495e' }}>Seat</th>
                          <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #34495e' }}>Student Name</th>
                          <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #34495e' }}>Register #</th>
                          <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #34495e' }}>Department</th>
                        </tr>
                      </thead>
                      <tbody>
                        {seats.map((seat, index) => (
                          <tr key={index} style={{ borderBottom: '1px solid #ecf0f1' }}>
                            <td style={{ padding: '12px', color: '#2c3e50', fontWeight: 'bold' }}>{seat.seatNumber}</td>
                            <td style={{ padding: '12px', color: '#2c3e50' }}>{seat.student?.name || 'N/A'}</td>
                            <td style={{ padding: '12px', color: '#2c3e50' }}>{seat.student?.registerNumber || 'N/A'}</td>
                            <td style={{ padding: '12px', color: '#2c3e50' }}>{seat.student?.department || 'N/A'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
            
            <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#ecf0f1', borderRadius: '4px' }}>
              <p style={{ margin: '5px 0', color: '#2c3e50' }}>
                <strong>Legend:</strong><br/>
                <span style={{ display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#2ecc71', marginRight: '10px', verticalAlign: 'middle' }}></span> Occupied Seat
                <span style={{ display: 'inline-block', width: '20px', height: '20px', backgroundColor: '#bdc3c7', marginRight: '10px', marginLeft: '20px', verticalAlign: 'middle' }}></span> Empty Seat
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Exams;