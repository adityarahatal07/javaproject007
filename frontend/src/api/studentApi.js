import api from './axios';

export const getAttendanceStats = (studentId) => api.get(`/student/attendance/${studentId}`);
export const getAttendanceRecords = (studentId) => api.get(`/student/attendance/records/${studentId}`);
export const getAlerts = (studentId) => api.get(`/student/alerts/${studentId}`);
