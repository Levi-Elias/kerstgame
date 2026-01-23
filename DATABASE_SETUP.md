# Death Slope - Database Setup Instructions

## Prerequisites
- XAMPP (or similar with Apache, MySQL/MariaDB, PHP)
- MySQL/MariaDB running

## Setup Steps

### 1. Create Database
Open phpMyAdmin (http://localhost/phpmyadmin/) or use MySQL command line:

```sql
-- Run the setup.sql file or execute:
CREATE DATABASE IF NOT EXISTS deathslope CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE deathslope;

CREATE TABLE IF NOT EXISTS scoreboard (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(20) NOT NULL,
    score INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_score (score DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### 2. Configure Database Connection
Edit `database_config.php` and update:
- `$host` - Usually localhost
- `$db` - deathslope
- `$user` - Your MySQL username (default: root)
- `$pass` - Your MySQL password (default: empty for XAMPP)

### 3. Start Game
1. Start Apache and MySQL in XAMPP
2. Navigate to http://localhost/kerstgame/
3. Play the game!

## Files
- `database_config.php` - Database connection configuration
- `save_score.php` - API endpoint to save scores
- `get_scores.php` - API endpoint to retrieve top 5 scores
- `setup.sql` - SQL setup script for database initialization

## Security Notes
- Database connection uses prepared statements to prevent SQL injection
- All connections are properly closed with mysqli_close()
- Input validation on all database operations
