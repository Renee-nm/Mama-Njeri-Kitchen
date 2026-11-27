
<?php
// ==========================================================
// Mama Njeri's Kitchen - Database connection
// ==========================================================

$db_host = "localhost";
$db_user = "root";
$db_pass = "";
$db_name = "mama_njeri_db";

// Enable MySQL exception reporting
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {

    // Create database connection
    $conn = new mysqli($db_host, $db_user, $db_pass, $db_name);

    // Set character encoding
    $conn->set_charset("utf8mb4");

} catch (mysqli_sql_exception $e) {

    die("Database connection failed. Please check your database settings.");

}
?>
