package com.staysathi.repository;

import com.staysathi.entity.UserComplaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserComplaintRepository extends JpaRepository<UserComplaint, Long> {
    List<UserComplaint> findByUserId(Long userId);
    
    List<UserComplaint> findByStatus(UserComplaint.ComplaintStatus status);
}

