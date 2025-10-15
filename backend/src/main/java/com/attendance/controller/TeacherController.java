package com.attendance.controller;

import com.attendance.dto.AttendanceRequest;
import com.attendance.model.Attendance;
import com.attendance.model.Student;
import com.attendance.model.Subject;
import com.attendance.service.TeacherService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/teacher")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TeacherController {
    
    private final TeacherService teacherService;
    
    @GetMapping("/subjects/{teacherId}")
    public ResponseEntity<Set<Subject>> getTeacherSubjects(@PathVariable Long teacherId) {
        return ResponseEntity.ok(teacherService.getTeacherSubjects(teacherId));
    }
    
    @GetMapping("/students")
    public ResponseEntity<List<Student>> getStudentsBySubject(@RequestParam Long subjectId) {
        return ResponseEntity.ok(teacherService.getStudentsBySubject(subjectId));
    }
    
    @PostMapping("/attendance/mark")
    public ResponseEntity<String> markAttendance(@RequestBody AttendanceRequest request) {
        teacherService.markAttendance(request);
        return ResponseEntity.ok("Attendance marked successfully");
    }
    
    @GetMapping("/attendance/subject/{subjectId}")
    public ResponseEntity<List<Attendance>> getAttendanceBySubject(@PathVariable Long subjectId) {
        return ResponseEntity.ok(teacherService.getAttendanceBySubject(subjectId));
    }
}
