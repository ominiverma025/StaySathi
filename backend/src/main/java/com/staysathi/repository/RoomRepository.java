package com.staysathi.repository;

import com.staysathi.entity.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
    List<Room> findByDisable(Boolean disable);
    
    long countByDisable(Boolean disable);
}

