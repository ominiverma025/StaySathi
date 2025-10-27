package com.staysathi.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class RoomAllocationRequest {
    
    @NotNull(message = "User ID is required")
    private Long userId;
    
    @NotNull(message = "Room ID is required")
    private Long roomId;
    
    @NotNull(message = "Date of join is required")
    private LocalDate dateOfJoin;
    
    private LocalDate dateToLeave;
    
    @NotNull(message = "Alloted fee is required")
    private BigDecimal allotedFee;
}

