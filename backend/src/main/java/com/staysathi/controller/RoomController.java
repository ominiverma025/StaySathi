package com.staysathi.controller;

import com.staysathi.dto.ApiResponse;
import com.staysathi.dto.RoomAllocationRequest;
import com.staysathi.dto.RoomRequest;
import com.staysathi.entity.Room;
import com.staysathi.entity.RoomManage;
import com.staysathi.service.RoomService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rooms")
@CrossOrigin(origins = "*")
public class RoomController {
    
    @Autowired
    private RoomService roomService;
    
    @PostMapping
    public ResponseEntity<ApiResponse<Room>> createRoom(@Valid @RequestBody RoomRequest request) {
        try {
            Room room = roomService.createRoom(request);
            return ResponseEntity.ok(ApiResponse.success("Room created successfully", room));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<Room>>> getAllRooms() {
        try {
            List<Room> rooms = roomService.getAllRooms();
            return ResponseEntity.ok(ApiResponse.success(rooms));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping("/available")
    public ResponseEntity<ApiResponse<List<Room>>> getAvailableRooms() {
        try {
            List<Room> rooms = roomService.getAvailableRooms();
            return ResponseEntity.ok(ApiResponse.success(rooms));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<Map<String, Long>>> getRoomStats() {
        try {
            Map<String, Long> stats = new HashMap<>();
            stats.put("availableRooms", roomService.getAvailableRoomCount());
            return ResponseEntity.ok(ApiResponse.success(stats));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @PostMapping("/allocate")
    public ResponseEntity<ApiResponse<RoomManage>> allocateRoom(@Valid @RequestBody RoomAllocationRequest request) {
        try {
            RoomManage roomManage = roomService.allocateRoom(request);
            return ResponseEntity.ok(ApiResponse.success("Room allocated successfully", roomManage));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping("/allocations")
    public ResponseEntity<ApiResponse<List<RoomManage>>> getAllRoomAllocations() {
        try {
            List<RoomManage> allocations = roomService.getAllRoomAllocations();
            return ResponseEntity.ok(ApiResponse.success(allocations));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping("/allocations/user/{userId}")
    public ResponseEntity<ApiResponse<List<RoomManage>>> getRoomAllocationsByUser(@PathVariable Long userId) {
        try {
            List<RoomManage> allocations = roomService.getRoomAllocationsByUser(userId);
            return ResponseEntity.ok(ApiResponse.success(allocations));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping("/pending-fees")
    public ResponseEntity<List<Map<String, Object>>> getPendingFees() {
        try {
            List<RoomManage> allocations = roomService.getAllRoomAllocations();
            List<Map<String, Object>> pendingFees = allocations.stream()
                .filter(allocation -> allocation.getPendingFee() != null && allocation.getPendingFee() > 0)
                .map(allocation -> {
                    Map<String, Object> feeMap = new HashMap<>();
                    feeMap.put("id", allocation.getId());
                    feeMap.put("userName", allocation.getUser() != null ? allocation.getUser().getName() : "Unknown");
                    feeMap.put("roomNumber", allocation.getRoom() != null ? allocation.getRoom().getRoomName() : "Unknown");
                    feeMap.put("allotedFee", allocation.getAllotedFee() != null ? allocation.getAllotedFee() : 0);
                    feeMap.put("pendingFee", allocation.getPendingFee() != null ? allocation.getPendingFee() : 0);
                    feeMap.put("status", allocation.getStatus() != null ? allocation.getStatus() : "INITIATED");
                    return feeMap;
                })
                .toList();
            return ResponseEntity.ok(pendingFees);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
}

