package com.staysathi.config;

import com.staysathi.entity.Role;
import com.staysathi.repository.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private RoleRepository roleRepository;
    
    @Override
    public void run(String... args) throws Exception {
        // Initialize roles if they don't exist
        if (roleRepository.count() == 0) {
            roleRepository.save(new Role(null, "Student", null));
            roleRepository.save(new Role(null, "Faculty", null));
            roleRepository.save(new Role(null, "Warden", null));
            System.out.println("Roles initialized successfully");
        }
    }
}

