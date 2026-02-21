<?php
session_start();
if (!isset($_SESSION["email"])) {
    echo "You must <a href='login.html'>log in</a> first.";
    exit();
}
echo "Logged in as: " . $_SESSION["email"] . "<br>";

if ($_SERVER["REQUEST_METHOD"] == "POST") { 
    $vondeur_prod = $_POST['vondeur_prod'] ;
    $prix_prod=$_POST['prix_prod'];
    $Ref_prod=$_POST['Ref_prod'];
    $color_prd = $_POST['color_prd'];
    $quant_prod = $_POST['quant_prod'];
//$conn = mysqli_connect("sql113.infinityfree.com", "if0_38970403", "dtowaXDKOy7Sso", "if0_38970403_wp663");
$conn = mysqli_connect("localhost", "root", "", "clients_base");
  
    $sql = "INSERT INTO commandes_produit (vondeur_prod,prix_prod,Ref_prod,color_prd,quant_prod) VALUES ('$vondeur_prod'
    ,'$prix_prod','$Ref_prod','$color_prd','$quant_prod')";
    if (mysqli_query($conn,$sql)) {
         echo "<script>alert('welcome to TiendaBella');</script>";
    } else {
        echo "  login through login page please ! " ;
    }
    $conn->close();
}
?>
 