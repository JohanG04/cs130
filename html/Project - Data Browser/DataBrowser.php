<?php



    function get_objects(){
        //Default user and password, only has select permissions
        $villagerArr = [];
        $speciesArr = [];
        $genderArr = [];
        $personalityArr = [];
        $hobbiesArr = [];
        $monthsArr = [];
        //$birthmonthArr = [1,2,3,4,5,6,7,8,9,10,11,12];
        $versionArr = [];

        $curr = 0;
        $reqname = "";
        $reqspecies = "All";
        $reqgender = "All";
        $reqpersonality = "All";
        $reqhobby = "All";
        $reqbirthmonth = "All";
        $reqversion = "All";
        
        // mysql
        $c = new mysqli("localhost", "root", "", "databrowser");

        if ($c->connect_error){
            die("Connection Failed: " . $c->connect_error);
        }

        //get the requested filters from the user
        if(isset($_GET["reqname"])){
            //if reqname is set, clean the user input to search database
            $reqname = strtolower(json_decode($_GET["reqname"]));
            $reqname = $c->real_escape_string($reqname);
        }
        if (isset($_GET["reqspecies"])){
            $reqspecies = (json_decode($_GET["reqspecies"]));
            $reqspecies = $c->real_escape_string($reqspecies);
        }
        if (isset($_GET["reqgender"])){
            $reqgender = (json_decode($_GET["reqgender"]));
            $reqgender = $c->real_escape_string($reqgender);
        }
        if (isset($_GET["reqpersonality"])){
            $reqpersonality = (json_decode($_GET["reqpersonality"]));
            $reqpersonality = $c->real_escape_string($reqpersonality);
        }
        if (isset($_GET["reqhobby"])){
            $reqhobby = (json_decode($_GET["reqhobby"]));
            $reqhobby = $c->real_escape_string($reqhobby);
        }
        if (isset($_GET["reqbirthmonth"])){
            $reqbirthmonth = (json_decode($_GET["reqbirthmonth"]));
            $reqbirthmonth = $c->real_escape_string($reqbirthmonth);
        }
        if (isset($_GET["reqversion"])){
            $reqversion = (json_decode($_GET["reqversion"]));
            $reqversion = $c->real_escape_string($reqversion);
        }
        if (isset($_GET["favorite"])){
            $reqfav = (json_decode($_GET["favorite"]));
            $reqfav = $c->real_escape_string($reqfav);
        }
        
        //Create Sql query to get all objects from villagers where the reqname is found at beginning of name. Order alphabetically
        //Query:
        //  SELECT ALL FROM VILLAGERS WHERE (requested string is in name) (if filters are set to get All ? ignore for the query : apply filter)
        $namesql = sprintf("SELECT * FROM villagers WHERE INSTR(LOWER(name), '%s') = 1 %s %s %s %s %s %s %s;",
         $reqname, ($reqspecies === "All") ? "": sprintf("and species = '%s'", $reqspecies), ($reqgender === "All") ? "" : sprintf("and gender = '%s'", $reqgender),
         ($reqpersonality === "All") ? "": sprintf("and personality = '%s'", $reqpersonality), ($reqhobby === "All") ? "": sprintf("and hobby = '%s'", $reqhobby),
          ($reqbirthmonth === "All") ? "": sprintf("and birthmonth = '%s'", $reqbirthmonth), ($reqversion === "All") ? "": sprintf("and version_added = '%s'", $reqversion),
          ($reqfav === "All") ? "": sprintf("and favorite = %s", $reqfav));
        $result = $c->query($namesql);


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

                if(!in_array($species, $speciesArr)){
                    $speciesArr[count($speciesArr)] = $species;   
                }
                if(!in_array($gender, $genderArr)){
                    $genderArr[count($genderArr)] = $gender;   
                }
                if(!in_array($personality, $personalityArr)){
                    $personalityArr[count($personalityArr)] = $personality;   
                }
                if (!in_array($hobby, $hobbiesArr)){
                    $hobbiesArr[count($hobbiesArr)] = $hobby;
                }
                if (!in_array($version_added, $versionArr)){
                    $versionArr[count($versionArr)] = $version_added;
                }
                if (!in_array($birthmonth, $monthsArr)){
                    $monthsArr[count($monthsArr)] = $birthmonth;
                }

                $curr += 1;
            }
        }

        sort($speciesArr);
        sort($monthsArr);
        echo json_encode(["species"=>$speciesArr,"genders"=>$genderArr, "personalities"=>$personalityArr, "hobbies"=>$hobbiesArr, "birthmonths"=>$monthsArr, "versions"=>$versionArr, "objects"=>$villagerArr], JSON_PRETTY_PRINT);
    }

    get_objects();

?>