package com.attendance.dto;

import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Data
public class AttendanceRequest {
    private Long subjectId;
    private LocalDate date;
    private List<StudentAttendance> students;
    
    @Data
    public static class StudentAttendance {
        private Long studentId;
        private String status; // present / absent
    }
}
