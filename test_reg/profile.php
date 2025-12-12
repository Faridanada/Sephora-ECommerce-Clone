<?php
session_start();
if(!isset($_SESSION["loggedUser"])){
  header('Location:login.php');
}
?>

<html>
<head>
	<title>UserProfile</title>
	<meta charset="UTF-8" />
        <style> 
         label{
          font-weight:bold;
          }
        </style>
<table border="2">
	
</head>

<body>
<?php
include "config.php";
$email = $_SESSION["loggedUser"];
$viewUser = "SELECT * FROM users WHERE email = '$email'";
$result = mysqli_query($con,$viewUser);
if(!$result){
echo "Error:".mysqli_error($con);
}
$row = mysqli_fetch_array($result);
$firstName = $row["firstName"];
$lastName = $row["lastName"];
$age= $row["age"];
$mobile= $row["mobile"];

?>
<h1> User Profile </h1>
<tbody>
<tr>
<th colspan="2">
<label> First Name:</label></th>
<th colspan="2">
<p> <?php echo $firstName ?></p></th>
</tr>
<tr>
<th colspan="2">
<label> Last Name:</label></th>
<th colspan="2">
<p> <?php echo $lastName ?></p></th>
</tr>
<tr>
<th colspan="2">
<label> Email:</label></th>
<th colspan="2">
<p> <?php echo $email ?></p></th>
</tr>
<tr>
<th colspan="2">
<label> Age:</label></th>
<th>
<p> <?php echo $age ?></p></th>
</tr>
<tr>
<th colspan="2">
<label> Mobile:</label></th>
<th colspan="2">
<p> <?php echo $mobile ?></p></th>
</tr>
</tbody>
</table>
<br><br>
<a href="logout.php"> click here to logout </a>

</body>


</html>