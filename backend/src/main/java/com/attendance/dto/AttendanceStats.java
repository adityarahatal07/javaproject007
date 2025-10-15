package com.attendance.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AttendanceStats {
    private Long subjectId;
    private String subjectName;
    private Long totalClasses;
    private Long presentCount;
    private Double percentage;
}
