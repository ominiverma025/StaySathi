package com.staysathi.controller;

import com.staysathi.dto.ApiResponse;
import com.staysathi.entity.User;
import com.staysathi.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {
    
    @Autowired
    private UserService userService;
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<User>>> getAllUsers() {
        try {
            List<User> users = userService.getAllUsers();
            return ResponseEntity.ok(ApiResponse.success(users));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<User>> getUserById(@PathVariable Long id) {
        try {
            User user = userService.getUserById(id);
            return ResponseEntity.ok(ApiResponse.success(user));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<Map<String, Long>>> getUserStats() {
        try {
            Map<String, Long> stats = new HashMap<>();
            stats.put("studentCount", userService.getStudentCount());
            return ResponseEntity.ok(ApiResponse.success(stats));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
    
    @GetMapping("/students")
    public ResponseEntity<List<Map<String, Object>>> getStudents() {
        try {
            List<User> users = userService.getAllUsers();
            List<Map<String, Object>> students = users.stream()
                .filter(user -> user.getRole() != null && "Student".equals(user.getRole().getRoleName()))
                .map(user -> {
                    Map<String, Object> studentMap = new HashMap<>();
                    studentMap.put("id", user.getId());
                    studentMap.put("name", user.getName());
                    studentMap.put("username", user.getUsername());
                    studentMap.put("roomNumber", null); // TODO: Get from StudentDetail
                    return studentMap;
                })
                .toList();
            return ResponseEntity.ok(students);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
}

