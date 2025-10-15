import api from './axios';

export const getTeacherSubjects = (teacherId) => api.get(`/teacher/subjects/${teacherId}`);
export const getStudentsBySubject = (subjectId) => api.get(`/teacher/students?subjectId=${subjectId}`);
export const markAttendance = (data) => api.post('/teacher/attendance/mark', data);
export const getAttendanceBySubject = (subjectId) => api.get(`/teacher/attendance/subject/${subjectId}`);
