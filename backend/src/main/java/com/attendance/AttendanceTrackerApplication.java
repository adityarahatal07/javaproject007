package com.attendance;

import com.attendance.model.Admin;
import com.attendance.repository.AdminRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
@RequiredArgsConstructor
public class AttendanceTrackerApplication {
    
    public static void main(String[] args) {
        SpringApplication.run(AttendanceTrackerApplication.class, args);
    }
    
    @Bean
    CommandLineRunner init(AdminRepository adminRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (adminRepository.count() == 0) {
                Admin admin = new Admin();
                admin.setName("System Admin");
                admin.setUsername("admin");
                admin.setPassword(passwordEncoder.encode("admin123"));
                adminRepository.save(admin);
                System.out.println("Default admin created - username: admin, password: admin123");
            }
        };
    }
}
