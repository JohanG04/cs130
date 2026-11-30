<?php



    function get_objects(){
        //Default user and password, only has select permissions
        $villagerArr = [];
        $hobbies = [];
        $curr = 0;
        $username = "username";
        $password = "password";
        $reqname = "";
        
        // mysql
        $c = new mysqli("localhost", $username, $password, "databrowser");

        if ($c->connect_error){
            die("Connection Failed: " . $c->connect_error);
        }

        if(isset($_GET["reqname"])){
            //if reqname is set, clean the user input to search database
            $reqname = strtolower(json_decode($_GET["reqname"]));
            $reqname = $c->real_escape_string($reqname);
        }
        
        //Create Sql query to get all objects from villagers where the reqname is found at beginning of name. Order alphabetically
        $namesql = sprintf("SELECT * FROM villagers WHERE INSTR(LOWER(name), '%s') = 1 ORDER BY name ASC;", $reqname);
        $result = $c->query($namesql);

        $hobbiessql = sprintf("SELECT DISTINCT hobby FROM villagers");
        $hobbiesresult = $c->query($hobbiessql);

        if($result->num_rows > 0){
            while($row = $result->fetch_assoc()){
                $name = $row["name"];
                $id = $row["id"];
                $species = $row["species"];
                $gender = $row["gender"];
                $personality = $row["personality"];
                $hobby = $row["hobby"];
                $birthday = $row["birthday"];
                $birthmonth = $row["birthmonth"];
                $catchphrase = $row["catchphrase"];
                $favsong = $row["favsong"];
                $favsaying = $row["favsaying"];
                $style1 = $row["style1"];
                $style2 = $row["style2"];
                $color1 = $row["color1"];
                $color2 = $row["color2"];
                $version_added = $row["version_added"];
                $name_color = $row["name_color"];
                $bubble_color = $row["bubble_color"];
                $favorite = $row["favorite"];

                $villagerArr[$curr] = array("name"=>$name, "id"=>$id, "species"=>$species, "gender"=>$gender, "personality"=>$personality, "hobby"=>$hobby, "birthday"=>$birthday,
                         "birthmonth"=>$birthmonth, "catchphrase"=>$catchphrase, "favsong"=>$favsong, "favsaying"=>$favsaying, "style1"=>$style1, "style2"=>$style2,
                          "color1"=>$color1, "color2"=>$color2, "version_added"=>$version_added, "name_color"=>$name_color, "bubble_color"=>$bubble_color, "favorite"=>$favorite);
                $curr += 1;
            }
        }

        echo json_encode(array("objects"=>$villagerArr));
    }

    get_objects();

?>