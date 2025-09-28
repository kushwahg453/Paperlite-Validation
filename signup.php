<?php
$email = $_POST['email'];
$username = $_POST['username'];
$password = $_POST['password'];
// database connection..........

$conn = new mysqli('localhost','root','','paperlitesignup');
if ($conn->connect_error) {
    die('Connection Failed : '. $conn->connect_error);
}else {
    $stmt = $conn->prepare("insert into signup(email,username,password))
    values(?, ?, ?)");
    $stmt->bind_param("sss", $email, $username, $password);
    $stmt->execute();
    echo "Registration Successfully Done....";
    $stmt->close();
    $conn->close();
}
?>