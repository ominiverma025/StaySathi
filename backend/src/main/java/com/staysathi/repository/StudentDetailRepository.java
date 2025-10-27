package com.staysathi.repository;

import com.staysathi.entity.StudentDetail;
import com.staysathi.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StudentDetailRepository extends JpaRepository<StudentDetail, Long> {
    Optional<StudentDetail> findByUser(User user);
    
    Optional<StudentDetail> findByUserId(Long userId);
}

