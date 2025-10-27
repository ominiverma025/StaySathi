package com.staysathi.service;

import com.staysathi.dto.ComplaintRequest;
import com.staysathi.entity.User;
import com.staysathi.entity.UserComplaint;
import com.staysathi.repository.UserComplaintRepository;
import com.staysathi.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ComplaintService {
    
    @Autowired
    private UserComplaintRepository complaintRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Transactional
    public UserComplaint createComplaint(ComplaintRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        UserComplaint complaint = new UserComplaint();
        complaint.setTitle(UserComplaint.ComplaintTitle.valueOf(request.getTitle()));
        complaint.setDescription(request.getDescription());
        complaint.setStatus(UserComplaint.ComplaintStatus.INITIATED);
        complaint.setUser(user);
        
        return complaintRepository.save(complaint);
    }
    
    public List<UserComplaint> getAllComplaints() {
        return complaintRepository.findAll();
    }
    
    public List<UserComplaint> getComplaintsByUser(Long userId) {
        return complaintRepository.findByUserId(userId);
    }
    
    @Transactional
    public UserComplaint updateComplaintStatus(Long complaintId, String status) {
        UserComplaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));
        
        complaint.setStatus(UserComplaint.ComplaintStatus.valueOf(status));
        
        return complaintRepository.save(complaint);
    }
}

