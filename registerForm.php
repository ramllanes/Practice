<?php

session_start();
include("connect.php");

if(isset(($_POST ['register']))) {

    $FirstName = $_POST ['FirstName'];
    $LastName = $_POST ['LastName'];
    $Email = $_POST ['Email'];
    $Address = $_POST ['Address'];

    if (empty($FirstName) || empty($LastName) || empty($Email) || empty($Address)) {
        die("All fields are required!");
    }

    // SQL query
    $sql = "INSERT INTO userregister (fname, lname, email, address)
            VALUES (?, ?, ?, ?)";

    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ssss", $FirstName, $LastName, $Email, $Address);

    if ($stmt->execute()) {
        echo "Data saved successfully!";
    } else {
        echo "Database error: " . $stmt->error;
    }

    $stmt->close();
    $conn->close();
}

?>