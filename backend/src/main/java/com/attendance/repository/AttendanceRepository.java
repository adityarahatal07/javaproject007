package com.attendance.repository;

import com.attendance.model.Attendance;
import com.attendance.model.Student;
import com.attendance.model.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByStudent(Student student);
    List<Attendance> findBySubject(Subject subject);
    List<Attendance> findByStudentAndSubject(Student student, Subject subject);
    Optional<Attendance> findByStudentAndSubjectAndDate(Student student, Subject subject, LocalDate date);
    
    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.student = ?1 AND a.subject = ?2 AND a.status = 'present'")
    Long countPresentByStudentAndSubject(Student student, Subject subject);
    
    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.student = ?1 AND a.subject = ?2")
    Long countTotalByStudentAndSubject(Student student, Subject subject);
}
