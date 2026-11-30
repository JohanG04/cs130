<?php
    global $valid_user;
    global $username;
    $username = "";
    $valid_user = true;
    if (isset($_COOKIE["username"])){
        //If the username cookie is already set, no need to validate
        header('Location: Wordle.html');
    }

    if (isset($_POST["username"])){
        //CALL FUNCTION TO VALIDATE USERNAME AND PASSWORD AND SET USERNAME COOKIE IF VALID
        //If the user is in the user database, redirect user to wordle page
        $username = htmlspecialchars($_POST["username"]);
        if (check_user()){
            header('Location: Wordle.html');
        }
        else{
            $valid_user = false;
        }
    }
?>

<!DOCTYPE html>

<head>
    <title>Login Page</title>
    <meta charset="utf-8">
    <style>
        body{
            background-color: rgb(30, 30, 30);
            height: 100vh;
            display: grid;
            grid-template-rows: 75px 500px;
            justify-items: center;
            color: whitesmoke;
        }

        form{
            width: 500px;
            display: flex;
            flex-direction: column;
            place-items: center;
            place-content: center;
            row-gap: 10px;
            border: 1px solid gray;
            border-radius : 10px;
            align-content : center;
        }
    </style>
</head>

<body>
    <header>
        <h1>Login:</h1>
    </header>
    <form action="<?php echo htmlspecialchars($_SERVER["PHP_SELF"])?>" method="post">
        <label>Username: <input name="username" type="text" value="<?php echo htmlspecialchars($username);?>" required></label>
        <label>Password: <input name="password" type="password" required></label>
        <input type="submit" value="submit">
        <?php if ($valid_user === false){ echo "<h6>Username or Password Invalid</h6>";}?>

        <div style="display: flex; flex-direction: row; gap: 20px;">
            <a href="createaccount.php" style="color: goldenrod;"><h5>Create Account</h5></a>
            <a style="color: goldenrod;" href="wordle.html"><h5>return</h5></a>
        </div>
    </form>
</body>

<?php
    function check_user(){
        $db = new mysqli("localhost", "root", "", "wordle");

        if ($db->connect_error){
            return false;
        }

        //get the username and hashed password from db where the usernames match
        $sql = sprintf("SELECT username, password FROM users WHERE username = '%s'", $db->real_escape_string($_POST['username']));

        $results = $db->query($sql);
        if ($results->num_rows > 0){
            $row = $results->fetch_assoc();
            if (password_verify($_POST['password'], $row['password'])){
                setcookie('username', $row['username'], time() + 606024, '/', '');
                return true;
            }
        }

        return false;
    }
?>