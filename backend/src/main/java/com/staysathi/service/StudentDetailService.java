package com.staysathi.service;

import com.staysathi.entity.StudentDetail;
import com.staysathi.repository.StudentDetailRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class StudentDetailService {
    
    @Autowired
    private StudentDetailRepository studentDetailRepository;
    
    public Optional<StudentDetail> getStudentDetailByUserId(Long userId) {
        return studentDetailRepository.findByUserId(userId);
    }
    
    public StudentDetail saveStudentDetail(StudentDetail studentDetail) {
        return studentDetailRepository.save(studentDetail);
    }
}

