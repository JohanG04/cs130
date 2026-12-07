
<?php

    function storeImage($filename){

        //Open a file at the file path
        //copy contents of tmp to server image storage.

        fopen($_FILES[$filename]["full_path"],"w");
        copy($_FILES[$filename]["tmp_name"], $_FILES[$filename]["full_path"]);
    }

    storeImage("npcphoto");
    storeImage("npchouse");
    storeImage("npcicon");
    
?>