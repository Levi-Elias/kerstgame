<?php
header('Content-Type: application/json');
require_once 'database_config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = isset($_POST['name']) ? trim($_POST['name']) : '';
    $score = isset($_POST['score']) ? intval($_POST['score']) : 0;
    
    if (empty($name)) {
        http_response_code(400);
        echo json_encode(['error' => 'Name is required']);
        exit;
    }
    
    if ($score < 0) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid score']);
        exit;
    }
    
    // Use prepared statement to prevent SQL injection
    $stmt = $con->prepare("INSERT INTO scoreboard (name, score) VALUES (?, ?)");
    if (!$stmt) {
        http_response_code(500);
        echo json_encode(['error' => 'Database error: ' . $con->error]);
        $con->close();
        exit;
    }
    
    $stmt->bind_param("si", $name, $score);
    
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Score saved successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to save score: ' . $stmt->error]);
    }
    
    $stmt->close();
    $con->close();
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}
?>
