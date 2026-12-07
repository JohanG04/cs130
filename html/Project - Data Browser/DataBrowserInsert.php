<?php

    function setQuery($newValue){
        return ($newValue == "") ? "" : sprintf("'%s'",$newValue);
    }

    function prepareVar($db, $varname){
        if(isset($_GET[$varname])){
            //get the requested ID of the object to be changed
            $preparedVariable = (json_decode($_GET[$varname]));
            $preparedVariable = $db->real_escape_string($preparedVariable);
            //echo $preparedVariable . "<br>";
            return $preparedVariable;
        }
        else{
            //ensure that all variables are set before inserting to db
            die("". $varname ." NOT SET");
        }
    }

    function update_object(){
        if(!isset($_GET["newid"])){
            //If a new ID is not set then exit
            die(false);
        }

        // mysql
        $c = new mysqli("localhost", "root", "", "databrowser");

        if ($c->connect_error){
            die("Connection Failed: " . $c->connect_error);
        }
        
        $newid = prepareVar($c, "newid");
        $newname = prepareVar($c, "newname");
        $newspecies = prepareVar($c, "newspecies");
        $newgender = prepareVar($c, "newgender");
        $newpersonality = prepareVar($c, "newpersonality");
        $newhobby = prepareVar($c, "newhobby");
        $newbirthday = prepareVar($c, "newbirthday");
        $newbirthmonth = prepareVar($c, "newbirthmonth");
        $newfavsong = prepareVar($c, "newfavsong");
        $newfavsaying = prepareVar($c, "newfavsaying");
        $newcatchphrase = prepareVar($c, "newcatchphrase");
        $newversion = prepareVar($c, "newversion");
        $newnamecolor = prepareVar($c, "newnamecolor");
        $newbubblecolor = prepareVar($c, "newbubblecolor");
        $favorite = prepareVar($c, "favorite");

        if ($favorite == true){
            $favorite = 1;
        }
        else{
            $favorite = 0;
        }
        //Create Sql query to get all objects from villagers where the reqname is found at beginning of name. Order alphabetically
        //Query:
        //  SELECT ALL FROM VILLAGERS WHERE (requested string is in name) (if filters are set to get All ? ignore for the query : apply filter)
        
        //TESTING ON PUNCHY, CAT06
        $namesql = sprintf("INSERT INTO villagers (id, name, species, gender, personality, hobby, birthmonth, birthday, favsong, favsaying, name_color, bubble_color, catchphrase, version_added, favorite)
            VALUES ('%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '#%s', '#%s', '%s', '%s', '%s')", $newid, $newname, $newspecies, $newgender, $newpersonality, $newhobby,
            $newbirthmonth, $newbirthday, $newfavsong, $newfavsaying, $newnamecolor, $newbubblecolor, $newcatchphrase, $newversion, $favorite);
        
        //echo $namesql;
        if ($c->query($namesql)){
            echo true;
            return;
        }
        
        echo false;
    }


    update_object();

?>