<?php
session_start();
$conn = mysqli_connect("sql113.infinityfree.com", "if0_38970403", "dtowaXDKOy7Sso", "if0_38970403_wp663");
 $conn = mysqli_connect("localhost", "root", "", "clients_base");
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST['email'];
    $password = $_POST['password'];
    $result = mysqli_query($conn, "SELECT firstname, lastname FROM client_infos WHERE email = '$email' AND password = '$password'");

    if (mysqli_num_rows($result) > 0) {
        $ligne = mysqli_fetch_row($result);
        $_SESSION["email"] = $email;
        $_SESSION["password"] = $password;
        header("Location: homepage.html");
        exit();
    } else {
        echo "<script>alert('Email and/or password is incorrect!');</script>";
    }
}
session_destroy();
$conn->close();
?> 