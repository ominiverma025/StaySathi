package com.staysathi.controller;

import com.staysathi.dto.ApiResponse;
import com.staysathi.dto.ComplaintRequest;
import com.staysathi.entity.UserComplaint;
import com.staysathi.service.ComplaintService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(origins = "*")
public class ComplaintController {
    
    @Autowired
    private ComplaintService complaintService;
    
    @PostMapping
    public ResponseEntity<ApiResponse<UserComplaint>> createComplaint(@Valid @RequestBody ComplaintRequest request) {
        try {
            UserComplaint complaint = complaintService.createComplaint(request);
            return ResponseEntity.ok(ApiResponse.success("Complaint submitted successfully", complaint));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<UserComplaint>>> getAllComplaints() {
        try {
            List<UserComplaint> complaints = complaintService.getAllComplaints();
            return ResponseEntity.ok(ApiResponse.success(complaints));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<UserComplaint>>> getComplaintsByUser(@PathVariable Long userId) {
        try {
            List<UserComplaint> complaints = complaintService.getComplaintsByUser(userId);
            return ResponseEntity.ok(ApiResponse.success(complaints));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @PutMapping("/{complaintId}/status")
    public ResponseEntity<ApiResponse<UserComplaint>> updateComplaintStatus(
            @PathVariable Long complaintId,
            @RequestBody Map<String, String> request) {
        try {
            UserComplaint complaint = complaintService.updateComplaintStatus(
                    complaintId, request.get("status"));
            return ResponseEntity.ok(ApiResponse.success("Complaint status updated", complaint));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
}

