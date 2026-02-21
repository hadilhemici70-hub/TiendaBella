 <?php
session_start();

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $firstname = $_POST['firstname'];
    $lastname = $_POST['lastname'];
    $age = $_POST['age'];
    $wilaya = $_POST['wilaya'];
    $phone = $_POST['phone'];
    $email = $_POST['email'];
    $address = $_POST['address'];
    $gender = $_POST['gender'];
    $password = $_POST['password'];
     $conn = mysqli_connect("sql113.infinityfree.com", "if0_38970403", "dtowaXDKOy7Sso", "if0_38970403_wp663");
 $conn = mysqli_connect("localhost", "root", "", "clients_base");
    if (!$conn) {
        die("Connection failed: " );
    }

    $sql = "INSERT INTO client_infos (firstname, lastname, age, wilaya, phone, email, address, gender, password) 
            VALUES ('$firstname', '$lastname', '$age', '$wilaya', '$phone', '$email', '$address', '$gender', '$password')";

    if (mysqli_query($conn, $sql)) {
        header("Location: homepage.html");
        exit();  
    } else {
        echo "Error inserting into database: " . mysqli_error($conn);
    }

    mysqli_close($conn);
}
?>
