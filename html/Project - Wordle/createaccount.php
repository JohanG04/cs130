<?php
    global $valid_user;
    global $username;
    global $usernametaken;
    $usernametaken = false;
    $username = "";
    $valid_user = true;

    if (isset($_POST["username"])){
        //CALL FUNCTION TO VALIDATE USERNAME AND PASSWORD AND SET USERNAME COOKIE IF VALID
        //If the user is in the user database, redirect user to wordle page
        $username = htmlspecialchars($_POST["username"]);
        if (add_user()){
            header('Location: Wordle.html');
        }
        else{
            $usernametaken = true;
        }
    }
?>

<!DOCTYPE html>

<head>
    <title>Create Account Page</title>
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
            gap: 5px;
            border: 1px solid gray;
            border-radius : 10px;
        }

        label{
            font-size: smaller;
        }

        h6{
            margin-top: 0px;
            margin-bottom: 2px;
        }

        input{
            font-size: medium;
        }

        input:invalid{
            border: 2px solid red;
            border-radius: 5px;
        }
    </style>
</head>

<body>
    <header>
        <h1>Create Account:</h1>
    </header>
    <form action="<?php echo htmlspecialchars($_SERVER["PHP_SELF"])?>" method="post">
        <label>Username (min 8 characters): <br><input name="username" type="text" value="<?php echo htmlspecialchars($username);?>" maxlength="15" minlength="5" required></label>
        <?php if ($usernametaken === true){ echo "<h6>Username already exists</h6>";}?>
        <label>Password (min 8 characters):<br><input name="password" type="password" minlength="5"  required></label>
        <input type="submit" value="submit">
        <?php if ($valid_user === false){ echo "<h6>Username or Password Invalid</h6>";}?>
        <a style="color: goldenrod;" href="wordle.html">
            <h5>return</h5>
        </a>
    </form>
</body>

<?php
    //Add User to users database
    function add_user(){
        $db = new mysqli("localhost", "root", "", "wordle");
        
        if ($db->connect_error){
            return false;
        }

        //get the username and hashed password from db where the usernames match
        $sql = sprintf("SELECT username, password FROM users WHERE username = '%s'", $db->real_escape_string($_POST['username']));

        $results = $db->query($sql);
        if ($results->num_rows > 0){
            return false;
        }

        $sql = sprintf("INSERT INTO users VALUES ('%s', '%s', 0, 0, 0, 0)", $db->real_escape_string($_POST["username"]), password_hash($db->real_escape_string($_POST["password"]), PASSWORD_BCRYPT));
        $results = $db->query($sql);

        $db->close();
        return true;
    }
?>  