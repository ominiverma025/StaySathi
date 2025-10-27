-- StaySathi Hostel Management System - Database Schema
-- This script creates the database and all required tables

-- Create database
CREATE DATABASE IF NOT EXISTS hostel_management;
USE hostel_management;

-- Table: role
CREATE TABLE IF NOT EXISTS role (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(50) NOT NULL UNIQUE,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: user
CREATE TABLE IF NOT EXISTS user (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role_id BIGINT NOT NULL,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES role(id)
);

-- Table: contacts
CREATE TABLE IF NOT EXISTS contacts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    subject VARCHAR(200),
    message TEXT,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: room
CREATE TABLE IF NOT EXISTS room (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    room_name VARCHAR(50) NOT NULL UNIQUE,
    disable BOOLEAN DEFAULT FALSE,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: student_detail
CREATE TABLE IF NOT EXISTS student_detail (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course VARCHAR(50),
    admission_year INT,
    passout_year INT,
    current_year INT,
    room_no VARCHAR(50),
    user_pk BIGINT NOT NULL UNIQUE,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_pk) REFERENCES user(id)
);

-- Table: room_manage
CREATE TABLE IF NOT EXISTS room_manage (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    date_of_join DATE,
    date_to_leave DATE,
    alloted_fee DECIMAL(10, 2) DEFAULT 0.00,
    pending_fee DECIMAL(10, 2) DEFAULT 0.00,
    status VARCHAR(20) DEFAULT 'INITIATED',
    room_pk BIGINT NOT NULL,
    user_pk BIGINT NOT NULL,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (room_pk) REFERENCES room(id),
    FOREIGN KEY (user_pk) REFERENCES user(id)
);

-- Table: user_complaint
CREATE TABLE IF NOT EXISTS user_complaint (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(50) NOT NULL,
    description TEXT,
    status VARCHAR(20) DEFAULT 'INITIATED',
    user_pk BIGINT NOT NULL,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_pk) REFERENCES user(id)
);

-- Insert default roles
INSERT INTO role (role_name) VALUES ('Student');
INSERT INTO role (role_name) VALUES ('Faculty');
INSERT INTO role (role_name) VALUES ('Warden');

-- Insert sample warden user (password: admin123)
-- Note: In production, passwords should be hashed
INSERT INTO user (name, username, password, role_id) 
VALUES ('Admin User', 'admin', 'admin123', (SELECT id FROM role WHERE role_name = 'Warden'));

-- Insert sample rooms
INSERT INTO room (room_name, disable) VALUES ('Room 101', FALSE);
INSERT INTO room (room_name, disable) VALUES ('Room 102', FALSE);
INSERT INTO room (room_name, disable) VALUES ('Room 103', FALSE);
INSERT INTO room (room_name, disable) VALUES ('Room 104', FALSE);
INSERT INTO room (room_name, disable) VALUES ('Room 105', FALSE);
INSERT INTO room (room_name, disable) VALUES ('Room 201', FALSE);
INSERT INTO room (room_name, disable) VALUES ('Room 202', FALSE);
INSERT INTO room (room_name, disable) VALUES ('Room 203', FALSE);
INSERT INTO room (room_name, disable) VALUES ('Room 204', FALSE);
INSERT INTO room (room_name, disable) VALUES ('Room 205', FALSE);

-- Verification queries
SELECT 'Database setup completed!' as Status;
SELECT * FROM role;
SELECT id, name, username, role_id FROM user;
SELECT * FROM room;

