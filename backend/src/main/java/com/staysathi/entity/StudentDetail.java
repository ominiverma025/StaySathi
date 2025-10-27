package com.staysathi.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "student_detail")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class StudentDetail {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "course", length = 50)
    private String course;
    
    @Column(name = "admission_year")
    private Integer admissionYear;
    
    @Column(name = "passout_year")
    private Integer passoutYear;
    
    @Column(name = "current_year")
    private Integer currentYear;
    
    @Column(name = "room_no", length = 50)
    private String roomNo;
    
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_pk", nullable = false, unique = true)
    private User user;
    
    @CreationTimestamp
    @Column(name = "created_date", nullable = false, updatable = false)
    private LocalDateTime createdDate;
}

