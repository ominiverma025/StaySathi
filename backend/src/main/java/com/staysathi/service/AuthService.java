package com.staysathi.service;

import com.staysathi.dto.LoginRequest;
import com.staysathi.dto.LoginResponse;
import com.staysathi.dto.SignupRequest;
import com.staysathi.entity.Role;
import com.staysathi.entity.User;
import com.staysathi.repository.RoleRepository;
import com.staysathi.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private RoleRepository roleRepository;
    
    @Transactional
    public LoginResponse signup(SignupRequest request) {
        // Validate passwords match
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new RuntimeException("Passwords do not match");
        }
        
        // Check if username already exists
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        
        // Find or create role
        Role role = roleRepository.findByRoleName(request.getRole())
                .orElseThrow(() -> new RuntimeException("Invalid role"));
        
        // Create user
        User user = new User();
        user.setName(request.getName());
        user.setUsername(request.getUsername());
        user.setPassword(request.getPassword()); // In production, hash the password
        user.setRole(role);
        
        User savedUser = userRepository.save(user);
        
        return new LoginResponse(
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getUsername(),
                savedUser.getRole().getRoleName(),
                "User registered successfully"
        );
    }
    
    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("Invalid username or password"));
        
        // In production, use proper password hashing
        if (!user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Invalid username or password");
        }
        
        return new LoginResponse(
                user.getId(),
                user.getName(),
                user.getUsername(),
                user.getRole().getRoleName(),
                "Login successful"
        );
    }
}

