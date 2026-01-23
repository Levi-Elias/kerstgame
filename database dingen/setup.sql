-- Create database
CREATE DATABASE IF NOT EXISTS deathslope CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Use the database
USE deathslope;

-- Create scoreboard table
CREATE TABLE IF NOT EXISTS scoreboard (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(20) NOT NULL,
    score INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_score (score DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
