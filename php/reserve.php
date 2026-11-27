
<?php
// ==========================================================
// Mama Njeri's Kitchen - Process and store a reservation
// ==========================================================

// Where to send the visitor when processing is complete
$back = "../html/index.html";

// Redirect visitor with a status message
function finish($back, $status)
{
    header("Location: " . $back . "?status=" . $status . "#reservation");
    exit;
}

// 1. Accept POST requests only
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    finish($back, "error");
}

// 2. Read and clean submitted form values
$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$phone = preg_replace("/[\s-]/", "", $_POST["phone"] ?? "");
$date = trim($_POST["date"] ?? "");
$guests = trim($_POST["guests"] ?? "");
$meal = trim($_POST["meal"] ?? "");
$requests = trim($_POST["requests"] ?? "");

// 3. Validate submitted information
$allowedMeals = [
    "Nyama Choma",
    "Ugali & Beef",
    "Chicken Pilau",
    "Chapati & Beans",
    "Other"
];

$today = date("Y-m-d");

$dateObject = DateTime::createFromFormat("!Y-m-d", $date);
$dateIsReal = $dateObject && $dateObject->format("Y-m-d") === $date;

if (
    strlen($name) < 3 ||
    strlen($name) > 100 ||
    !preg_match("/^[A-Za-z][A-Za-z .'-]*$/", $name) ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    strlen($email) > 100 ||
    !preg_match("/^(?:\+?254|0)[17]\d{8}$/", $phone) ||
    !$dateIsReal ||
    $date < $today ||
    !ctype_digit($guests) ||
    (int)$guests < 1 ||
    (int)$guests > 30 ||
    !in_array($meal, $allowedMeals, true) ||
    strlen($requests) > 500
) {
    finish($back, "error");
}

// Convert guest count to an integer
$guests = (int)$guests;

// 4. Save reservation to MySQL
try {

    // Connect to the database
    require __DIR__ . "/db_connect.php";

    // Prepare SQL statement
    $stmt = $conn->prepare(
        "INSERT INTO reservations
        (customer_name, email, phone, reservation_date,
        number_of_guests, preferred_meal, special_requests)
        VALUES (?, ?, ?, ?, ?, ?, ?)"
    );

    // Bind submitted values
    $stmt->bind_param(
        "ssssiss",
        $name,
        $email,
        $phone,
        $date,
        $guests,
        $meal,
        $requests
    );

    // Execute database query
    $stmt->execute();

    // Close database resources
    $stmt->close();
    $conn->close();

    // Redirect after successful saving
    finish($back, "success");

} catch (Throwable $e) {

    // Record the actual error in the PHP error log
    error_log("Mama Njeri reservation error: " . $e->getMessage());

    // Display a friendly error message
    finish($back, "error");
}
?>
