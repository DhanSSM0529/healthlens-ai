import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/api/auth/login', { email, password }),
  register: (userData) => api.post('/api/auth/register', userData),
  getMe: () => api.get('/api/auth/me'),
  updateProfile: (userData) => api.put('/api/auth/profile', userData),
};

// Health Data API
export const healthDataAPI = {
  getHealthData: (params) => api.get('/api/health-data', { params }),
  getLatest: () => api.get('/api/health-data/latest'),
  create: (vitals) => api.post('/api/health-data', { vitals }),
  getStats: (days) => api.get('/api/health-data/stats', { params: { days } }),
  delete: (id) => api.delete(`/api/health-data/${id}`),
};

// Alerts API
export const alertsAPI = {
  getAlerts: (params) => api.get('/api/alerts', { params }),
  markAsRead: (id) => api.put(`/api/alerts/${id}/read`),
  markAllAsRead: () => api.put('/api/alerts/read-all'),
  resolve: (id, notes) => api.put(`/api/alerts/${id}/resolve`, { notes }),
  delete: (id) => api.delete(`/api/alerts/${id}`),
};

// Doctor API
export const doctorAPI = {
  getDashboard: () => api.get('/api/doctor/dashboard'),
  getPatients: () => api.get('/api/doctor/patients'),
  getPatientDetails: (id) => api.get(`/api/doctor/patients/${id}`),
  assignDoctor: (patientId) => api.put(`/api/doctor/patients/${patientId}/assign`),
  getAllAlerts: () => api.get('/api/doctor/alerts'),
};

export default api;
