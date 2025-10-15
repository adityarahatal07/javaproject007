package com.attendance.service;

import com.attendance.model.Student;
import com.attendance.model.Subject;
import com.attendance.model.Teacher;
import com.attendance.repository.AttendanceRepository;
import com.attendance.repository.StudentRepository;
import com.attendance.repository.SubjectRepository;
import com.attendance.repository.TeacherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class AdminService {
    
    private final TeacherRepository teacherRepository;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;
    private final AttendanceRepository attendanceRepository;
    private final PasswordEncoder passwordEncoder;
    
    public List<Teacher> getAllTeachers() {
        return teacherRepository.findAll();
    }
    
    public Teacher addTeacher(Teacher teacher) {
        if (teacher.getName() == null || teacher.getName().trim().isEmpty()) {
            throw new RuntimeException("Teacher name is required");
        }
        teacher.setName(teacher.getName().trim());
        String username = generateUsername(teacher.getName());
        teacher.setUsername(username);
        teacher.setPassword(passwordEncoder.encode(username));
        Teacher saved = teacherRepository.save(teacher);
        saved.setPlainPassword(username);
        return saved;
    }
    
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }
    
    public Student addStudent(Student student) {
        if (student.getName() == null || student.getName().trim().isEmpty()) {
            throw new RuntimeException("Student name is required");
        }
        if (student.getRollNo() == null || student.getRollNo().trim().isEmpty()) {
            throw new RuntimeException("Roll number is required");
        }
        if (student.getYear() == null) {
            throw new RuntimeException("Year is required");
        }
        if (student.getSemester() == null) {
            throw new RuntimeException("Semester is required");
        }
        student.setName(student.getName().trim());
        student.setRollNo(student.getRollNo().trim());
        String username = generateUsername(student.getName());
        student.setUsername(username);
        student.setPassword(passwordEncoder.encode(username));
        Student saved = studentRepository.save(student);
        saved.setPlainPassword(username);
        return saved;
    }
    
    public List<Subject> getAllSubjects() {
        return subjectRepository.findAll();
    }
    
    public Subject addSubject(Subject subject) {
        if (subject.getName() == null || subject.getName().trim().isEmpty()) {
            throw new RuntimeException("Subject name is required");
        }
        subject.setName(subject.getName().trim());
        return subjectRepository.save(subject);
    }
    
    @Transactional
    public Teacher assignTeacherToSubject(Long teacherId, Long subjectId) {
        Teacher teacher = teacherRepository.findById(teacherId)
            .orElseThrow(() -> new RuntimeException("Teacher not found"));
        Subject subject = subjectRepository.findById(subjectId)
            .orElseThrow(() -> new RuntimeException("Subject not found"));
        
        // Check if subject already assigned to another teacher
        for (Teacher t : teacherRepository.findAll()) {
            if (!t.getId().equals(teacherId) && t.getSubjects().contains(subject)) {
                throw new RuntimeException("Subject already assigned to another teacher");
            }
        }
        
        teacher.getSubjects().add(subject);
        return teacherRepository.save(teacher);
    }
    
    @Transactional
    public Teacher updateTeacher(Long id, Teacher teacher) {
        Teacher existing = teacherRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Teacher not found"));
        if (teacher.getName() != null && !teacher.getName().trim().isEmpty()) {
            existing.setName(teacher.getName().trim());
        }
        if (teacher.getUsername() != null && !teacher.getUsername().trim().isEmpty()) {
            existing.setUsername(teacher.getUsername().trim());
            existing.setPassword(passwordEncoder.encode(teacher.getUsername().trim()));
        }
        return teacherRepository.save(existing);
    }
    
    @Transactional
    public Student updateStudent(Long id, Student student) {
        Student existing = studentRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Student not found"));
        if (student.getName() != null && !student.getName().trim().isEmpty()) {
            existing.setName(student.getName().trim());
        }
        if (student.getRollNo() != null && !student.getRollNo().trim().isEmpty()) {
            existing.setRollNo(student.getRollNo().trim());
        }
        if (student.getYear() != null) existing.setYear(student.getYear());
        if (student.getSemester() != null) existing.setSemester(student.getSemester());
        if (student.getUsername() != null && !student.getUsername().trim().isEmpty()) {
            existing.setUsername(student.getUsername().trim());
            existing.setPassword(passwordEncoder.encode(student.getUsername().trim()));
        }
        return studentRepository.save(existing);
    }
    
    @Transactional
    public Teacher unassignTeacherFromSubject(Long teacherId, Long subjectId) {
        Teacher teacher = teacherRepository.findById(teacherId)
            .orElseThrow(() -> new RuntimeException("Teacher not found"));
        Subject subject = subjectRepository.findById(subjectId)
            .orElseThrow(() -> new RuntimeException("Subject not found"));
        teacher.getSubjects().remove(subject);
        return teacherRepository.save(teacher);
    }
    
    @Transactional
    public void deleteTeacher(Long id) {
        Teacher teacher = teacherRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Teacher not found"));
        teacher.getSubjects().clear();
        teacherRepository.delete(teacher);
    }
    
    @Transactional
    public void deleteStudent(Long id) {
        Student student = studentRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Student not found"));
        attendanceRepository.findByStudent(student).forEach(attendanceRepository::delete);
        studentRepository.delete(student);
    }
    
    @Transactional
    public void deleteSubject(Long id) {
        Subject subject = subjectRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Subject not found"));
        attendanceRepository.findBySubject(subject).forEach(attendanceRepository::delete);
        subjectRepository.delete(subject);
    }
    
    private String generateUsername(String name) {
        if (name == null || name.trim().isEmpty()) {
            return "user" + new Random().nextInt(10000);
        }
        return name.toLowerCase().trim().replaceAll("\\s+", ".") + new Random().nextInt(1000);
    }
}
