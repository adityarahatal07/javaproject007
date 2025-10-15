package com.attendance.controller;

import com.attendance.dto.AttendanceStats;
import com.attendance.model.Attendance;
import com.attendance.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class StudentController {
    
    private final StudentService studentService;
    
    @GetMapping("/attendance/{studentId}")
    public ResponseEntity<List<AttendanceStats>> getAttendanceStats(@PathVariable Long studentId) {
        return ResponseEntity.ok(studentService.getAttendanceStats(studentId));
    }
    
    @GetMapping("/attendance/records/{studentId}")
    public ResponseEntity<List<Attendance>> getAttendanceRecords(@PathVariable Long studentId) {
        return ResponseEntity.ok(studentService.getAttendanceRecords(studentId));
    }
    
    @GetMapping("/alerts/{studentId}")
    public ResponseEntity<List<AttendanceStats>> getAlerts(@PathVariable Long studentId) {
        return ResponseEntity.ok(studentService.getAlerts(studentId));
    }
}
