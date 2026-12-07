<?php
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

        //Delete a villager from the database
        $namesql = sprintf("DELETE FROM villagers WHERE id='%s'", $reqid);

        //if the query worked echo true. else echo false;
        if ($c->query($namesql)){
            echo true;
            return;
        }
        
        echo false;
    }


    //echo json_encode($_GET);

    update_object();

?>