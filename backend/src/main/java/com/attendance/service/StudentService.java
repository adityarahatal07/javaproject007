package com.attendance.service;

import com.attendance.dto.AttendanceStats;
import com.attendance.model.Attendance;
import com.attendance.model.Student;
import com.attendance.model.Subject;
import com.attendance.repository.AttendanceRepository;
import com.attendance.repository.StudentRepository;
import com.attendance.repository.SubjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentService {
    
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;
    private final AttendanceRepository attendanceRepository;
    
    public List<AttendanceStats> getAttendanceStats(Long studentId) {
        Student student = studentRepository.findById(studentId)
            .orElseThrow(() -> new RuntimeException("Student not found"));
        
        List<Subject> subjects = subjectRepository.findBySemester(student.getSemester());
        List<AttendanceStats> stats = new ArrayList<>();
        
        for (Subject subject : subjects) {
            Long total = attendanceRepository.countTotalByStudentAndSubject(student, subject);
            Long present = attendanceRepository.countPresentByStudentAndSubject(student, subject);
            Double percentage = total > 0 ? (present * 100.0 / total) : 0.0;
            
            stats.add(new AttendanceStats(
                subject.getId(),
                subject.getName(),
                total,
                present,
                percentage
            ));
        }
        
        return stats;
    }
    
    public List<Attendance> getAttendanceRecords(Long studentId) {
        Student student = studentRepository.findById(studentId)
            .orElseThrow(() -> new RuntimeException("Student not found"));
        return attendanceRepository.findByStudent(student);
    }
    
    public List<AttendanceStats> getAlerts(Long studentId) {
        return getAttendanceStats(studentId).stream()
            .filter(stat -> stat.getPercentage() < 75.0)
            .toList();
    }
}
