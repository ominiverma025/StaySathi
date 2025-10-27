package com.staysathi.service;

import com.staysathi.dto.RoomAllocationRequest;
import com.staysathi.dto.RoomRequest;
import com.staysathi.entity.Room;
import com.staysathi.entity.RoomManage;
import com.staysathi.entity.User;
import com.staysathi.repository.RoomManageRepository;
import com.staysathi.repository.RoomRepository;
import com.staysathi.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class RoomService {
    
    @Autowired
    private RoomRepository roomRepository;
    
    @Autowired
    private RoomManageRepository roomManageRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Transactional
    public Room createRoom(RoomRequest request) {
        Room room = new Room();
        room.setRoomName(request.getRoomName());
        room.setDisable(false);
        
        return roomRepository.save(room);
    }
    
    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }
    
    public List<Room> getAvailableRooms() {
        return roomRepository.findByDisable(false);
    }
    
    public long getAvailableRoomCount() {
        return roomRepository.countByDisable(false);
    }
    
    @Transactional
    public RoomManage allocateRoom(RoomAllocationRequest request) {
        // Check if user exists
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Check if user already has a room allocated
        if (roomManageRepository.existsByUserId(request.getUserId())) {
            throw new RuntimeException("User already has a room allocated");
        }
        
        // Check if room exists and is available
        Room room = roomRepository.findById(request.getRoomId())
                .orElseThrow(() -> new RuntimeException("Room not found"));
        
        if (room.getDisable()) {
            throw new RuntimeException("Room is not available");
        }
        
        // Create room allocation
        RoomManage roomManage = new RoomManage();
        roomManage.setUser(user);
        roomManage.setRoom(room);
        roomManage.setDateOfJoin(request.getDateOfJoin());
        roomManage.setDateToLeave(request.getDateToLeave());
        roomManage.setAllotedFee(request.getAllotedFee());
        roomManage.setPendingFee(request.getAllotedFee());
        roomManage.setStatus(RoomManage.FeeStatus.INITIATED);
        
        RoomManage savedRoomManage = roomManageRepository.save(roomManage);
        
        // Disable the room
        room.setDisable(true);
        roomRepository.save(room);
        
        return savedRoomManage;
    }
    
    public List<RoomManage> getAllRoomAllocations() {
        return roomManageRepository.findAll();
    }
    
    public List<RoomManage> getRoomAllocationsByUser(Long userId) {
        return roomManageRepository.findByUserId(userId);
    }
}

