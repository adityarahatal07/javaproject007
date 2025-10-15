package com.attendance.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "student")
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    
    @Column(unique = true)
    private String rollNo;
    
    private String year; // FY, SY, TY, BE
    
    private Integer semester; // 1-8
    
    @Column(unique = true)
    private String username;
    
    private String password;
    
    @Transient
    private String plainPassword;
}
