package com.staysathi.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "user_complaint")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserComplaint {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "title", nullable = false, length = 50)
    private ComplaintTitle title;
    
    @Column(name = "description", columnDefinition = "TEXT")
    private String description;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "status", length = 20)
    private ComplaintStatus status = ComplaintStatus.INITIATED;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_pk", nullable = false)
    private User user;
    
    @CreationTimestamp
    @Column(name = "created_date", nullable = false, updatable = false)
    private LocalDateTime createdDate;
    
    public enum ComplaintTitle {
        ELECTRICITY_ISSUE,
        WIFI_ISSUE,
        CLEANLINESS_ISSUE,
        PLUMBING_ISSUE,
        RAGGING_ISSUE,
        MESS_ISSUE
    }
    
    public enum ComplaintStatus {
        INITIATED,
        IN_PROGRESS,
        RESOLVED
    }
}

