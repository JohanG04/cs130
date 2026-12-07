<?php

    function setQuery($columnName, $newValue){
        return ($newValue == "") ? "" : sprintf("%s = '%s'", $columnName,$newValue);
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

            return "";
        }
    }

    function update_object(){
        if(!isset($_GET["reqid"])){
            return;
        }

        // mysql
        $c = new mysqli("localhost", "root", "", "databrowser");

        if ($c->connect_error){
            die("Connection Failed: " . $c->connect_error);
        }
        
        $reqid = prepareVar($c, "reqid");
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
        $namesql = sprintf("UPDATE villagers SET %s %s %s %s %s %s %s %s %s %s %s %s %s %s WHERE id = '%s'", setQuery("name", $newname),
         setQuery(",species", $newspecies), setQuery(",gender", $newgender), setQuery(",personality", $newpersonality), setQuery(",hobby", $newhobby),
          setQuery(",birthmonth", $newbirthmonth), setQuery(",birthday", $newbirthday), setQuery(",favsong", $newfavsong), setQuery(",favsaying", $newfavsaying),
           ($newnamecolor == "") ? "" : sprintf(",name_color = '#%s'",$newnamecolor), ($newbubblecolor == "") ? "" : sprintf(",bubble_color = '#%s'",$newbubblecolor), setQuery(",catchphrase", $newcatchphrase),
            setQuery(",version_added", $newversion), setQuery(",favorite", $favorite), $reqid);

        //echo $namesql;
        if ($c->query($namesql)){
            echo true;
            return;
        }
        
        echo false;
    }


    update_object();

?>