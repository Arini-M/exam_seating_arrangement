import axios from 'axios';

// Default to backend port 5001
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: show friendly messages for 401/empty results
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    if (status === 401) {
      // Unauthorized: clear auth and show message
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Use toast only if available to avoid import cycle; fallback to console
      try {
        const toast = require('react-hot-toast');
        toast.error('Session expired. Please log in again.');
      } catch (e) {
        // ignore
      }
    } else if (status === 404) {
      try { require('react-hot-toast').error('Requested resource not found'); } catch (e) {}
    }
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  // send username (backend expects `{ username, password }`)
  login: (username, password) => api.post('/auth/login', { username, password }),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};

// Students endpoints
export const studentsAPI = {
  getAll: (params = {}) => api.get('/students', { params }),
  getById: (id) => api.get(`/students/${id}`),
  create: (studentData) => api.post('/students', studentData),
  update: (id, studentData) => api.put(`/students/${id}`, studentData),
  delete: (id) => api.delete(`/students/${id}`),
};

// Classrooms endpoints
export const classroomsAPI = {
  getAll: () => api.get('/classrooms'),
  getById: (id) => api.get(`/classrooms/${id}`),
  create: (classroomData) => api.post('/classrooms', classroomData),
  update: (id, classroomData) => api.put(`/classrooms/${id}`, classroomData),
  delete: (id) => api.delete(`/classrooms/${id}`),
};

// Exams endpoints
export const examsAPI = {
  getAll: () => api.get('/exams'),
  getById: (id) => api.get(`/exams/${id}`),
  create: (examData) => api.post('/exams', examData),
  update: (id, examData) => api.put(`/exams/${id}`, examData),
  delete: (id) => api.delete(`/exams/${id}`),
  generateSeating: (examId) => api.post(`/exams/${examId}/generate-seating`),
  regenerate: (examId) => api.post(`/exams/${examId}/regenerate-seating`),
  getSeating: (examId) => api.get(`/exams/${examId}/seating`),
};

// Dashboard endpoints
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
  getStudentStats: () => api.get('/dashboard/student-stats'),
};

export default api;
