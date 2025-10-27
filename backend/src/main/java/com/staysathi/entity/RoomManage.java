package com.staysathi.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "room_manage")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RoomManage {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "date_of_join")
    private LocalDate dateOfJoin;
    
    @Column(name = "date_to_leave")
    private LocalDate dateToLeave;
    
    @Column(name = "alloted_fee", precision = 10, scale = 2)
    private BigDecimal allotedFee = BigDecimal.ZERO;
    
    @Column(name = "pending_fee", precision = 10, scale = 2)
    private BigDecimal pendingFee = BigDecimal.ZERO;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "status", length = 20)
    private FeeStatus status = FeeStatus.INITIATED;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "room_pk", nullable = false)
    private Room room;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_pk", nullable = false)
    private User user;
    
    @CreationTimestamp
    @Column(name = "created_date", nullable = false, updatable = false)
    private LocalDateTime createdDate;
    
    public enum FeeStatus {
        INITIATED,
        IN_PROGRESS,
        RESOLVED
    }
}

