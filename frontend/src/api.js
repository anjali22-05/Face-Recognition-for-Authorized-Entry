import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5001/api', // Assume backend runs on port 5001
});

export const getEmployees = () => api.get('/employees');
export const registerEmployee = (data) => api.post('/employees', data);

export const getAttendance = () => api.get('/attendance');
export const markAttendance = (data) => api.post('/attendance', data);

export default api;
