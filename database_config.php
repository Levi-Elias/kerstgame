<?php
// Database configuration
$host = 'localhost';
$db = 'deathslope';
$user = 'root';
$pass = '';

try {
    // Connect using MySQLi
    $con = new mysqli($host, $user, $pass, $db);
    
    // Check connection
    if ($con->connect_error) {
        throw new Exception('Database connection failed: ' . $con->connect_error);
    }
    
    // Set charset to UTF-8
    $con->set_charset("utf8mb4");
    
} catch (Exception $e) {
    http_response_code(500);
    die(json_encode(['error' => $e->getMessage()]));
}
?>
