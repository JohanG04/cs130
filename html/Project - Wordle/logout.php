<?php
    //Clear the username cookie to sign out user
    if (isset($_COOKIE["username"])){
        unset($_COOKIE["username"]);
        setcookie("username", "", time() -3600, "/", "");
    }
    //redirect back to main wordle page
    header('Location: Wordle.html'); 
?>  