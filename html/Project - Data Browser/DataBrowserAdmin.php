
<!DOCTYPE html>

<html>
    <body>
        <header>
            <h1>Login:</h1>
        </header>
        <form action="<?php echo htmlspecialchars($_SERVER["PHP_SELF"])?>" method="post">
            <label>Username: <input name="username" type="text" value="" required></label>
            <label>Password: <input name="password" type="password" required></label>
            <input type="submit" value="submit">
        </form>
    </body>
</html>

<?php
    function check_user(){
        $username = "";
        $password = "";
        if (!isset($_POST["username"])){
            echo("No username ooops");
            return;
        }

        $username = $_POST["username"];
        $password = $_POST["password"];
        try{
            $db = new mysqli("localhost", $username, $password, "databrowser");
        }
        catch(mysqli_sql_exception $e){die("Access Denied");}

        if ($db->connect_error){
            die("Connection Failed: ". $db->connect_error);
        }

        setcookie("Admin", $username, time()+ 696924,"/");
    }

    check_user();
?>