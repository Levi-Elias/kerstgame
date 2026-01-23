<?php
header('Content-Type: application/json');
require_once 'database_config.php';

$stmt = $con->prepare("SELECT name, score FROM scoreboard ORDER BY score DESC LIMIT 5");
if (!$stmt) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $con->error]);
    $con->close();
    exit;
}

$stmt->execute();
$result = $stmt->get_result();

$scores = [];
while ($row = $result->fetch_assoc()) {
    $scores[] = $row;
}

echo json_encode($scores);

$stmt->close();
$con->close();
?>
