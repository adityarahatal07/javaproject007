package com.attendance.service;

import com.attendance.dto.AttendanceRequest;
import com.attendance.model.Attendance;
import com.attendance.model.Student;
import com.attendance.model.Subject;
import com.attendance.model.Teacher;
import com.attendance.repository.AttendanceRepository;
import com.attendance.repository.StudentRepository;
import com.attendance.repository.SubjectRepository;
import com.attendance.repository.TeacherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class TeacherService {
    
    private final TeacherRepository teacherRepository;
    private final SubjectRepository subjectRepository;
    private final StudentRepository studentRepository;
    private final AttendanceRepository attendanceRepository;
    
    public Set<Subject> getTeacherSubjects(Long teacherId) {
        Teacher teacher = teacherRepository.findById(teacherId)
            .orElseThrow(() -> new RuntimeException("Teacher not found"));
        return teacher.getSubjects();
    }
    
    public List<Student> getStudentsBySubject(Long subjectId) {
        Subject subject = subjectRepository.findById(subjectId)
            .orElseThrow(() -> new RuntimeException("Subject not found"));
        return studentRepository.findBySemester(subject.getSemester());
    }
    
    @Transactional
    public void markAttendance(AttendanceRequest request) {
        Subject subject = subjectRepository.findById(request.getSubjectId())
            .orElseThrow(() -> new RuntimeException("Subject not found"));
        
        for (AttendanceRequest.StudentAttendance sa : request.getStudents()) {
            Student student = studentRepository.findById(sa.getStudentId())
                .orElseThrow(() -> new RuntimeException("Student not found"));
            
            var existing = attendanceRepository.findByStudentAndSubjectAndDate(
                student, subject, request.getDate());
            
            if (existing.isPresent()) {
                Attendance att = existing.get();
                att.setStatus(sa.getStatus());
                attendanceRepository.save(att);
            } else {
                Attendance attendance = new Attendance();
                attendance.setStudent(student);
                attendance.setSubject(subject);
                attendance.setDate(request.getDate());
                attendance.setStatus(sa.getStatus());
                attendanceRepository.save(attendance);
            }
        }
    }
    
    public List<Attendance> getAttendanceBySubject(Long subjectId) {
        Subject subject = subjectRepository.findById(subjectId)
            .orElseThrow(() -> new RuntimeException("Subject not found"));
        return attendanceRepository.findBySubject(subject);
    }
}
