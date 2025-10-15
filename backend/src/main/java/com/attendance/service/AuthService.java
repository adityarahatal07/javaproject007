package com.attendance.service;

import com.attendance.config.JwtUtil;
import com.attendance.dto.LoginRequest;
import com.attendance.dto.LoginResponse;
import com.attendance.model.Admin;
import com.attendance.model.Student;
import com.attendance.model.Teacher;
import com.attendance.repository.AdminRepository;
import com.attendance.repository.StudentRepository;
import com.attendance.repository.TeacherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {
    
    private final AdminRepository adminRepository;
    private final TeacherRepository teacherRepository;
    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    
    public LoginResponse login(LoginRequest request) {
        // Try admin
        var admin = adminRepository.findByUsername(request.getUsername());
        if (admin.isPresent() && passwordEncoder.matches(request.getPassword(), admin.get().getPassword())) {
            String token = jwtUtil.generateToken(admin.get().getUsername(), "ADMIN", admin.get().getId());
            return new LoginResponse(token, "ADMIN", admin.get().getId(), admin.get().getName());
        }
        
        // Try teacher
        var teacher = teacherRepository.findByUsername(request.getUsername());
        if (teacher.isPresent() && passwordEncoder.matches(request.getPassword(), teacher.get().getPassword())) {
            String token = jwtUtil.generateToken(teacher.get().getUsername(), "TEACHER", teacher.get().getId());
            return new LoginResponse(token, "TEACHER", teacher.get().getId(), teacher.get().getName());
        }
        
        // Try student
        var student = studentRepository.findByUsername(request.getUsername());
        if (student.isPresent() && passwordEncoder.matches(request.getPassword(), student.get().getPassword())) {
            String token = jwtUtil.generateToken(student.get().getUsername(), "STUDENT", student.get().getId());
            return new LoginResponse(token, "STUDENT", student.get().getId(), student.get().getName());
        }
        
        throw new RuntimeException("Invalid credentials");
    }
}
