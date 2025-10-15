import api from './axios';

export const getTeachers = () => api.get('/admin/teachers');
export const addTeacher = (data) => api.post('/admin/teachers', data);
export const updateTeacher = (id, data) => api.put(`/admin/teachers/${id}`, data);
export const getStudents = () => api.get('/admin/students');
export const addStudent = (data) => api.post('/admin/students', data);
export const updateStudent = (id, data) => api.put(`/admin/students/${id}`, data);
export const getSubjects = () => api.get('/admin/subjects');
export const addSubject = (data) => api.post('/admin/subjects', data);
export const assignTeacherSubject = (teacherId, subjectId) => 
  api.post('/admin/assign-teacher-subject', { teacherId, subjectId });
export const unassignTeacherSubject = (teacherId, subjectId) => 
  api.delete('/admin/unassign-teacher-subject', { data: { teacherId, subjectId } });
export const getAllAttendance = () => api.get('/admin/attendance/all');
export const deleteTeacher = (id) => api.delete(`/admin/teachers/${id}`);
export const deleteStudent = (id) => api.delete(`/admin/students/${id}`);
export const deleteSubject = (id) => api.delete(`/admin/subjects/${id}`);
