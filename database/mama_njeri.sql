CREATE DATABASE IF NOT EXISTS mama_njeri_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_general_ci;

USE mama_njeri_db;

-- Create reservations table
CREATE TABLE IF NOT EXISTS reservations (
    reservation_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    reservation_date DATE NOT NULL,
    number_of_guests INT NOT NULL,
    preferred_meal VARCHAR(100) NOT NULL,
    special_requests TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);