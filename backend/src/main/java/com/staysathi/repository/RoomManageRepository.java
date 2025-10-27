package com.staysathi.repository;

import com.staysathi.entity.RoomManage;
import com.staysathi.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RoomManageRepository extends JpaRepository<RoomManage, Long> {
    Optional<RoomManage> findByUser(User user);
    
    List<RoomManage> findByUserId(Long userId);
    
    boolean existsByUserId(Long userId);
}

