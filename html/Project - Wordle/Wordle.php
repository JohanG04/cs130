<?php
    function request_type(){
        //If the request is to get a word
        if (!isset($_GET['req'])){
            die("Request type not set");
        }

        if ($_GET['req'] === "word"){
            get_word();
        }
        //If the request is to check a word
        else if ($_GET['req'] === "check"){
            check_word();
        }
        //if request is to get username
        else if ($_GET['req'] === "user"){
            if (isset($_COOKIE["username"])){
                echo json_encode($_COOKIE["username"]);
                return;
            }
            else{
                return false;
            }
        }
        //request to update the users stats in db
        else if ($_GET["req"] === "update"){
            update_user_stats();
        }
        else if ($_GET["req"] === "global"){
            get_global_stats();
        }
    }

    function get_word(){
        $wordsfile = new SplFileObject("wordlist/5-letters.txt");

        //go to end of file and get index
        $wordsfile->seek($wordsfile->getSize());
        $filesize = $wordsfile->key();
        
        //go to chosen random line from file, random 5 letter word
        $wordsfile->seek(rand(0, $filesize - 1));
        $chosenword = $wordsfile->current();
        //remove all whitespace
        $chosenword = preg_replace('/\s+/', '', $chosenword);
        $wordsfile = null;
        //send chosen word to js
        echo json_encode($chosenword);
    }

    function check_word(){
        $inlist = FALSE;
        $userword = json_decode($_GET['word']);
        $wordsfile = fopen("wordlist/5-letters.txt", 'r');

        while(($line = fgets($wordsfile)) !== false){
            if (strpos($line, $userword) !== false){
                $inlist = TRUE;
                break;
            }
        }

        echo json_encode($inlist);
    }

    //Updates the users stats with the given values
    //Returns the updated user stats
    function update_user_stats(){
        $db = new mysqli("localhost", "root", "", "wordle");

        $game_values = json_decode($_GET['values']);


        if ($db->connect_error) {
            die("Connection Failed: ". $db->connect_error);
        }
        if (!isset($_COOKIE['username'])){
            die('user not signed in');
        }

        //update the users score in db
        $sql = sprintf("UPDATE users SET cum_score = cum_score + %d, games_played = games_played + %d,
                         games_completed = games_completed + %d, time_played = time_played + %f WHERE username = '%s'",
                          $game_values->score, $game_values->games_played, $game_values->games_completed, $game_values->time_played, $_COOKIE['username']);

        $db->query($sql);
        $sql = sprintf("SELECT * FROM users WHERE username = '%s'", $_COOKIE['username']);
        
        $results = $db->query($sql);

        $cum_score = 0;
        $games_played = 0;
        $games_completed = 0;
        $time_played = 0;

        if ($results->num_rows > 0){
            $row = $results->fetch_assoc();
            //send the users total stats back
            echo json_encode(array("cum_score"=>$row['cum_score'], "games_played"=>$row["games_played"], "games_completed"=>$row["games_completed"], "time_played"=>gmdate("H:i:s", $row["time_played"])));
            $db->close();
            return;
        }
            
        $db->close();
        echo json_encode(array("cum_score"=>$cum_score, "games_played"=>$games_played, "games_completed"=>$games_completed, "time_played"=>gmdate("H:i:s", $time_played)));

    }

    function get_global_stats(){
        $userarr = [];
        $curr = 0;
        $db = new mysqli("localhost", "root", "", "wordle");
        $sortby = "cum_score";

        if (isset($_GET["sort"])){
            $sortby = $db->real_escape_string(json_decode($_GET["sort"]));
        }

        if ($db->connect_error) {
            die("Connection Failed: ". $db->connect_error);
        }

        $sql = sprintf("SELECT username, cum_score, games_played, games_completed, time_played FROM users ORDER BY %s DESC LIMIT 10", $sortby);

        $results = $db->query($sql);

        while ($row = $results->fetch_assoc()) {
            $userarr[$curr] = array("username"=>$row["username"], "cum_score"=>$row["cum_score"], "games_played"=>$row["games_played"], "games_completed"=>$row["games_completed"], "time_played"=>gmdate("H:i:s", $row["time_played"]));
            $curr ++;
        }
        echo json_encode($userarr);

    }

    //exit script and return requested object
    request_type();
?>