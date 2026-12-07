/**
 * TODO:
 *  -Add sorting options
 *  -Insert new Villager into database
 *  -Upload Images and save to server
 *  -Edit Existing Villagers
 *  -Delete Object from database
 */

const table_div = document.getElementById('table');
const obj_table = document.getElementById('objTable');

//edit buttons
const EDIT_BUTTON = document.getElementById("editbutton");
const UPDATE_BUTTON = document.getElementById("updateButton");
const DELETE_BUTTON = document.getElementById("deleteObjectButton");
const INSERT_BUTTON = document.getElementById("insertButton");
EDIT_BUTTON.addEventListener("click", viewUpdateObject);
UPDATE_BUTTON.addEventListener("click", () => {update_objects(); draw_table()});
DELETE_BUTTON.addEventListener("click", delete_object);
INSERT_BUTTON.addEventListener("click", insert_object);

//images
const UPLOAD_PICTURE_FIELD = document.getElementById("pictureEditField");
const UPLOAD_HOUSE_FIELD = document.getElementById("houseEditField");
const UPLOAD_ICON_FIELD = document.getElementById("iconEditField");

UPLOAD_PICTURE_FIELD.addEventListener("change", () => updateViewPicture("villagerPicture", UPLOAD_PICTURE_FIELD));
UPLOAD_HOUSE_FIELD.addEventListener("change", () => updateViewPicture("villagerHouse", UPLOAD_HOUSE_FIELD));
UPLOAD_ICON_FIELD.addEventListener("change", () => updateViewPicture("villagerIcon", UPLOAD_ICON_FIELD));


//filters
const MONTHS = ["January", "Febuary", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYSINMONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
document.getElementById("birthmonthEditField").addEventListener("change", () => {
    document.getElementById("birthdayEditField").innerHTML = "";
    let max = DAYSINMONTH[document.getElementById("birthmonthEditField").value - 1];
    for (let i = 0; i < max; i++){
        let option = document.createElement("OPTION");
        option.value = i + 1;
        option.innerHTML = i + 1;
        document.getElementById("birthdayEditField").appendChild(option);
    }
});
const name_search = document.getElementById("nameSearch");
const SORT_FILTER = document.getElementById("sort_by");
SORT_FILTER.addEventListener('change', () => {sortObjects(); draw_table();});

const object_view = document.getElementById('objectView');
const first_button = document.getElementById('first');
const last_button = document.getElementById('last');
const close_object_view_button = document.getElementById('closeOV');

const cell_width = 300;
const cell_height = 300;

addEventListener('resize', draw_table);
//name_search.addEventListener('input', get_objects);    //on every letter input
name_search.addEventListener('change', get_objects); //only when user submits with enter

//SORTING SELECTION
const SPECIES_SELECT = document.getElementById("speciesSelect");
const GENDER_SELECT = document.getElementById("genderSelect");
const PERSONALITY_SELECT = document.getElementById("personalitySelect");
const HOBBY_SELECT = document.getElementById("hobbySelect");
const BIRTHMONTH_SELECT = document.getElementById("birthmonthSelect");
const VERSION_SELECT = document.getElementById("versionSelect");
const FAVORITE_SELECT = document.getElementById("favoriteSelect");
const RESET_FILTERS = document.getElementById("resetFiltersButton");
SPECIES_SELECT.addEventListener('change', get_objects);
GENDER_SELECT.addEventListener('change', get_objects);
PERSONALITY_SELECT.addEventListener('change', get_objects);
HOBBY_SELECT.addEventListener('change', get_objects);
BIRTHMONTH_SELECT.addEventListener('change', get_objects);
VERSION_SELECT.addEventListener('change', get_objects);
FAVORITE_SELECT.addEventListener('change', get_objects);
RESET_FILTERS.addEventListener('click', resetSort);

//Filters
let req_name = "";
let req_species = "All";
let req_gender = "All";
let req_personality = "All";
let req_hobby = "All";
let req_birthmonth = "All";
let req_version = "All";


class Villager{
    constructor(name, id, species, gender, personality, hobby, birthday, birthmonth, catchphrase, favsong, favsaying, style1, style2, color1, color2, version_added, name_color, bubble_color, favorite){
        this.name = name;
        this.id = id;
        this.species = species;
        this.gender = gender;
        this.personality = personality;
        this.hobby = hobby;
        this.birthday = birthday;
        this.birthmonth = birthmonth;
        this.catchphrase = catchphrase;
        this.favsong = favsong;
        this.favsaying = favsaying;
        this.style1 = style1;
        this.style2 = style2;
        this.color1 = color1;
        this.color2 = color2;
        this.version_added = version_added;
        this.name_color = name_color;
        this.bubble_color = bubble_color;
        this.favorite = favorite

    }
}

//Arrays storing information retrieved from server

species = [];
genders = [];
personalities = [];
hobbies = [];
birthmonths = [];
versions = [];
objects = [
    new Villager("Punchy", "cat06", "Cat", "Male", "Lazy", "Play", 4, 11, "mrmpht", "Forest Life", "There's always more fish in the sea!", "Simple", "Simple", "Blue", "Aqua", 1.0, "#848484", "#ffffff", 0),
    new Villager("Molly", "duk16", "Duck", "Female", "Normal", "Nature", 3, 7, "quackidee", "K.K. Ballad", "Like water off a duck's back.", "Cute", "Simple", "Yellow", "Pink", 1.0, "#fffce9", "#e8b010", 0)
];


first_button.addEventListener("click", () => viewObject(0));    //view object in first position in object array
last_button.addEventListener("click", () => viewObject(objects.length - 1));    //view object in last position of object array
close_object_view_button.addEventListener("click", () => {object_view.className = "objectViewClosed"}); //close object view window by setting display type to none

/**SERVER SIDE REQUESTS**/
function get_objects(){
    req_name = name_search.value;
    req_species = SPECIES_SELECT.value;
    req_gender = GENDER_SELECT.value;
    req_personality = PERSONALITY_SELECT.value;
    req_hobby = HOBBY_SELECT.value;
    req_birthmonth = BIRTHMONTH_SELECT.value;
    req_version = VERSION_SELECT.value;
    req_favorite = FAVORITE_SELECT.value;
    //console.log( JSON.stringify(req_name.toLowerCase()));

    httpRequest = new XMLHttpRequest();

    if (!httpRequest){
        alert("Could not create HTTP Request");
        return false;
    }

    console.log('DataBrowser.php?reqname=' + JSON.stringify(req_name.toLowerCase()) + '&reqspecies=' + JSON.stringify(req_species) + '&reqgender=' + JSON.stringify(req_gender)
                     + '&reqpersonality=' + JSON.stringify(req_personality) + '&reqhobby=' + JSON.stringify(req_hobby) + '&reqbirthmonth=' + JSON.stringify(req_birthmonth)
                     + '&reqversion=' + JSON.stringify(req_version) + '&favorite=' + JSON.stringify(req_favorite));

    httpRequest.onreadystatechange = alert_objects;
    httpRequest.open('GET', 'DataBrowser.php?reqname=' + JSON.stringify(req_name.toLowerCase()) + '&reqspecies=' + JSON.stringify(req_species) + '&reqgender=' + JSON.stringify(req_gender)
                     + '&reqpersonality=' + JSON.stringify(req_personality) + '&reqhobby=' + JSON.stringify(req_hobby) + '&reqbirthmonth=' + JSON.stringify(req_birthmonth)
                     + '&reqversion=' + JSON.stringify(req_version) + '&favorite=' + JSON.stringify(req_favorite), false);
    httpRequest.send();
}

//alerts user with the content received from the server.
function alert_objects(){
    try{
        if(httpRequest.readyState === XMLHttpRequest.DONE){
            if (httpRequest.status === 200){
                //set the objects list to the received JSON list on server
                objects = JSON.parse(httpRequest.responseText)["objects"];
                species = JSON.parse(httpRequest.responseText)["species"];
                genders = JSON.parse(httpRequest.responseText)["genders"];
                personalities = JSON.parse(httpRequest.responseText)["personalities"];
                hobbies = JSON.parse(httpRequest.responseText)["hobbies"];
                birthmonths = JSON.parse(httpRequest.responseText)["birthmonths"];
                versions = JSON.parse(httpRequest.responseText)["versions"];
                console.log(JSON.parse(httpRequest.responseText)["objects"]);
                
                sortObjects();
                draw_table();
                updateSort();
            }
            else{
                alert("A problem occured with the request");
            }
        }
    }
    catch(e){
        alert(httpRequest.status);
        alert("Caught Exception: " + e.description);
    }
}

/**Function to Update an object in the Database**/
function update_objects(){
    let villagerID = objects[document.getElementById("villagerID").value].id;
    let new_name = document.getElementById("nameEditField").value;
    let new_catchphrase = document.getElementById("catchphraseEditField").value;
    let new_species = document.getElementById("speciesEditField").value;
    let new_gender = document.getElementById("genderEditField").value;
    let new_personality = document.getElementById("personalityEditField").value;
    let new_hobby = document.getElementById("hobbyEditField").value;
    let new_favsong = document.getElementById("favsongEditField").value;
    let new_favsaying = document.getElementById("favsayingEditField").value;
    let new_namecolor = document.getElementById("nameColorEditField").value;
    let new_bubblecolor = document.getElementById("bubbleColorEditField").value;
    let favorite_value = document.getElementById("favoriteCheck").checked;
    let new_birthmonth = document.getElementById("birthmonthEditField").value;
    let new_birthday = document.getElementById("birthdayEditField").value;
    let new_version = document.getElementById("versionEditField").value;
    /*console.log('DataBrowserUpdate.php?reqid=' + JSON.stringify(villagerID) + '&newname=' + JSON.stringify(new_name) + '&newspecies=' + JSON.stringify(new_species) + '&newgender=' + JSON.stringify(new_gender)
                     + '&newpersonality=' + JSON.stringify(new_personality) + '&newhobby=' + JSON.stringify(new_hobby) + '&newbirthmonth=' + JSON.stringify(new_birthmonth) + '&newbirthday=' + JSON.stringify(new_birthday)
                     + '&newcatchphrase=' + JSON.stringify(new_catchphrase) + '&newfavsong=' + JSON.stringify(new_favsong) + '&newfavsaying=' + JSON.stringify(new_favsaying)
                     + '&newnamecolor=' + JSON.stringify(new_namecolor.slice(1)) + '&newbubblecolor=' + JSON.stringify(new_bubblecolor.slice(1)) + '&favorite=' + JSON.stringify(favorite_value)
                     + '&newversion=' + JSON.stringify(new_version));*/

    updateHttpRequest = new XMLHttpRequest();

    if (!updateHttpRequest){
        alert("Could not create HTTP Request");
        return false;
    }

    updateHttpRequest.onreadystatechange = update_object_status;
    updateHttpRequest.open('GET', 'DataBrowserUpdate.php?reqid=' + JSON.stringify(villagerID) + '&newname=' + JSON.stringify(new_name) + '&newspecies=' + JSON.stringify(new_species) + '&newgender=' + JSON.stringify(new_gender)
                     + '&newpersonality=' + JSON.stringify(new_personality) + '&newhobby=' + JSON.stringify(new_hobby) + '&newbirthmonth=' + JSON.stringify(new_birthmonth) + '&newbirthday=' + JSON.stringify(new_birthday)
                     + '&newcatchphrase=' + JSON.stringify(new_catchphrase) + '&newfavsong=' + JSON.stringify(new_favsong) + '&newfavsaying=' + JSON.stringify(new_favsaying)
                     + '&newnamecolor=' + JSON.stringify(new_namecolor.slice(1)) + '&newbubblecolor=' + JSON.stringify(new_bubblecolor.slice(1)) + '&favorite=' + JSON.stringify(favorite_value)
                     + '&newversion=' + JSON.stringify(new_version), false);
    updateHttpRequest.send();
}

function update_object_status(){
    try{
        if(updateHttpRequest.readyState === XMLHttpRequest.DONE){
            if (updateHttpRequest.status === 200){
                //set the objects list to the received JSON list on server
                if (updateHttpRequest.responseText == true){
                    get_objects();
                    viewObject(document.getElementById("villagerID").value);
                }
                else{
                    alert("Unable to Update Object.");
                }
            }
            else{
                alert("A problem occured with the request");
            }
        }
    }
    catch(e){
        alert(updateHttpRequest.status);
        alert("Caught Exception: " + e.description);
    }
}

function delete_object(){
    let villagerID = objects[document.getElementById("villagerID").value].id;

    deleteHttpRequest = new XMLHttpRequest();

    if (!deleteHttpRequest){
        alert("Could not create HTTP Request");
        return false;
    }

    deleteHttpRequest.onreadystatechange = delete_object_status;
    deleteHttpRequest.open('GET', 'DataBrowserDelete.php?reqid=' + JSON.stringify(villagerID), false);
    deleteHttpRequest.send();
}

function delete_object_status(){
    try{
        if(deleteHttpRequest.readyState === XMLHttpRequest.DONE){
            if (deleteHttpRequest.status === 200){
                //set the objects list to the received JSON list on server
                if (deleteHttpRequest.responseText == true){
                    //update the objects list and close the current object (should have been deleted)
                    get_objects();
                    object_view.className = "objectViewClosed";
                }
                else{
                    alert("Unable to Update Object.");
                }
            }
            else{
                alert("A problem occured with the request");
            }
        }
    }
    catch(e){
        alert(updateHttpRequest.status);
        alert("Caught Exception: " + e.description);
    }
}

function checkValidID(id){
    if (id.length == 5){
        //only accept IDs with a length of 5
        return true;
    }
    return false;
}

/**Function to insert object to the Database using XMLhttprequest*/
function insert_object(){
    let villagerID = document.getElementById("idField").value;
    let new_name = document.getElementById("nameEditField").value;
    let new_catchphrase = document.getElementById("catchphraseEditField").value;
    let new_species = document.getElementById("speciesEditField").value;
    let new_gender = document.getElementById("genderEditField").value;
    let new_personality = document.getElementById("personalityEditField").value;
    let new_hobby = document.getElementById("hobbyEditField").value;
    let new_favsong = document.getElementById("favsongEditField").value;
    let new_favsaying = document.getElementById("favsayingEditField").value;
    let new_namecolor = document.getElementById("nameColorEditField").value;
    let new_bubblecolor = document.getElementById("bubbleColorEditField").value;
    let favorite_value = document.getElementById("favoriteCheck").checked;
    let new_birthmonth = document.getElementById("birthmonthEditField").value;
    let new_birthday = document.getElementById("birthdayEditField").value;
    let new_version = document.getElementById("versionEditField").value;

    //Images
    let picturesForm = setPicturesForm(villagerID);
    if (picturesForm == false){
        alert("Pictures are not set");
        return;
    }
    if (!checkValidID(villagerID)){
        return;
    }

    sendPictures(picturesForm);

    /*console.log('DataBrowserUpdate.php?reqid=' + JSON.stringify(villagerID) + '&newname=' + JSON.stringify(new_name) + '&newspecies=' + JSON.stringify(new_species) + '&newgender=' + JSON.stringify(new_gender)
                     + '&newpersonality=' + JSON.stringify(new_personality) + '&newhobby=' + JSON.stringify(new_hobby) + '&newbirthmonth=' + JSON.stringify(new_birthmonth) + '&newbirthday=' + JSON.stringify(new_birthday)
                     + '&newcatchphrase=' + JSON.stringify(new_catchphrase) + '&newfavsong=' + JSON.stringify(new_favsong) + '&newfavsaying=' + JSON.stringify(new_favsaying)
                     + '&newnamecolor=' + JSON.stringify(new_namecolor.slice(1)) + '&newbubblecolor=' + JSON.stringify(new_bubblecolor.slice(1)) + '&favorite=' + JSON.stringify(favorite_value)
                     + '&newversion=' + JSON.stringify(new_version));*/

    insertHttpRequest = new XMLHttpRequest();

    if (!insertHttpRequest){
        alert("Could not create HTTP Request");
        return false;
    }

    insertHttpRequest.onreadystatechange = insert_object_status;
    insertHttpRequest.open('GET', 'DataBrowserInsert.php?newid=' + JSON.stringify(villagerID) + '&newname=' + JSON.stringify(new_name) + '&newspecies=' + JSON.stringify(new_species) + '&newgender=' + JSON.stringify(new_gender)
                     + '&newpersonality=' + JSON.stringify(new_personality) + '&newhobby=' + JSON.stringify(new_hobby) + '&newbirthmonth=' + JSON.stringify(new_birthmonth) + '&newbirthday=' + JSON.stringify(new_birthday)
                     + '&newcatchphrase=' + JSON.stringify(new_catchphrase) + '&newfavsong=' + JSON.stringify(new_favsong) + '&newfavsaying=' + JSON.stringify(new_favsaying)
                     + '&newnamecolor=' + JSON.stringify(new_namecolor.slice(1)) + '&newbubblecolor=' + JSON.stringify(new_bubblecolor.slice(1)) + '&favorite=' + JSON.stringify(favorite_value)
                     + '&newversion=' + JSON.stringify(new_version), false);
    insertHttpRequest.send();
}

function insert_object_status(){
    try{
        if(insertHttpRequest.readyState === XMLHttpRequest.DONE){
            if (insertHttpRequest.status === 200){
                //set the objects list to the received JSON list on server
                //console.log(insertHttpRequest.responseText);
                if (insertHttpRequest.responseText == true){
                    //update the objects list and close the current object (should have been deleted)
                    alert("Object Successfully Added to DB");
                    get_objects();
                    object_view.className = "objectViewClosed";
                }
                else{
                    alert("Unable to Insert Object. ERROR:" + insertHttpRequest.responseText);
                }
            }
            else{
                alert("A problem occured with the request");
            }
        }
    }
    catch(e){
        alert(updateHttpRequest.status);
        alert("Caught Exception: " + e.description);
    }
}


function setPicturesForm(villagerID){
    let images = [];
    images[0] = UPLOAD_PICTURE_FIELD.files[0];
    images[1] = UPLOAD_HOUSE_FIELD.files[0];
    images[2] = UPLOAD_ICON_FIELD.files[0];

    for (let i = 0; i < images.length; i++){
        if (!images[i]){
            console.log("Missing some images");
            return false;
        }
    }

    let imgform = new FormData();

    imgform.append("npcphoto", images[0], "images/NpcPhotos/NpcNml" + villagerID + ".png");
    imgform.append("npchouse", images[1], "images/NpcHouses/"+ villagerID + ".png");
    imgform.append("npcicon", images[2], "images/NpcIcon/"+ villagerID + ".png");

    return imgform;
}

function sendPictures(imgForm){
    imagesHttpRequest = new XMLHttpRequest();

    imagesHttpRequest.onreadystatechange = send_pictures_object_status;
    imagesHttpRequest.open("POST", "DataBrowserStoreImage.php");
    imagesHttpRequest.send(imgForm);
}

function send_pictures_object_status(){
    try{
        if(imagesHttpRequest.readyState === XMLHttpRequest.DONE){
            if (imagesHttpRequest.status === 200){
                //set the objects list to the received JSON list on server
                console.log(imagesHttpRequest.responseText);
                if (imagesHttpRequest.responseText == true){
                    //update the objects list and close the current object (should have been deleted)
                    //get_objects();
                    //object_view.className = "objectViewClosed";
                }
            }
            else{
                alert("A problem occured with the request");
            }
        }
    }
    catch(e){
        alert(imagesHttpRequest.status);
        alert("Caught Exception: " + e.description);
    }
}

/** TABLE MANAGEMENT **/
/** Function to dynamically change amount of rows and columns for a table to account for different window sizes.**/
function draw_table(){
    //get_objects();
    let len = objects.length;
    let num_cols = Math.floor(window.innerWidth/(cell_width));
    if (num_cols < 1){num_cols = 1;}
    let num_rows = Math.ceil(len/num_cols);

    //console.log(num_cols);
    //console.log(num_rows);

    
    obj_table.innerHTML = "";
    
    let new_table = document.createElement('TBODY');

    //DISPLAY INDIVIDUAL OBJECTS
    //Replace this with cover art + name
    //user can click to get more information
    let newtr = document.createElement('TR');
    for (let i = 0; i < num_rows; i++){
        let tr = document.createElement('TR');
        for(let j = 0; j < num_cols && j + (i * num_cols) < len; j++){
            let td = document.createElement('TD');
            if (j + (i * num_cols) < len){
                //Individual Cells
                let div = document.createElement('DIV');
                let label = document.createElement('LABEL');
                let icon = document.createElement('IMG');
                div.setAttribute("id", objects[j + (i * num_cols)].id);
                div.className = "objTableView"; //set class for css stylesheet
                div.style.backgroundColor = objects[j + (i * num_cols)].bubble_color;
                div.style.border = "2px solid " + objects[j + (i * num_cols)].name_color;
                div.style.color = objects[j + (i * num_cols)].name_color;
                icon.src = "images/NpcIcon/" + objects[j + (i * num_cols)].id + ".png"; //Icon
                //image.src = "images/NpcPhotos/NpcNml" +  objects[j + (i * num_cols)].id; //image of object 
                label.innerHTML = "" + (objects[j + (i * num_cols)].name) + "";
                div.appendChild(icon);
                div.appendChild(label);
                td.appendChild(div);
                //add an event listener for each object, on click, send object id and present the objects data in the viewer
                div.addEventListener("click", () => viewObject(j + (i * num_cols)));
            }
            tr.appendChild(td);
            
            //Append the Insert New Villager Button
            //if last item in array
            if (j + (i * num_cols) + 1 == len){
                //console.log(len);
                let insTD = document.createElement("TD");
                let div = document.createElement('DIV');
                let label = document.createElement('LABEL');
                div.setAttribute("id", "new");
                div.className = "objTableView"; //set class for css stylesheet
                label.innerHTML = "Insert New";
                div.appendChild(label);
                insTD.appendChild(div);
                div.addEventListener("click", viewInsertObject);

                //if there is space in current row (evenly divisible by num_cols) add to row
                if (len%num_cols !== 0){
                    tr.appendChild(insTD);
                }
                //If there is no space in current row, create new row, and insert into it
                else{
                    newtr.appendChild(insTD);
                }
                
            }
        }
        new_table.appendChild(tr);
    }
    
    new_table.appendChild(newtr);

    obj_table.appendChild(new_table);
    /*
    for (let i = 0; i < len; i++){
        console.log(objects[i].name);
    }*/

}

//Called after retreiving data from server side, Updates Sorting Options with retrieved values
function updateSort(){
    SPECIES_SELECT.innerHTML = "<option>All</option>";
    GENDER_SELECT.innerHTML = "<option>All</option>";
    PERSONALITY_SELECT.innerHTML = "<option>All</option>";
    HOBBY_SELECT.innerHTML = "<option>All</option>";
    BIRTHMONTH_SELECT.innerHTML = "<option>All</option>";
    VERSION_SELECT.innerHTML = "<option>All</option>";

    for(let i = 0 ; i < species.length; i++){
        let option = document.createElement("OPTION");
        option.innerHTML = species[i];
        SPECIES_SELECT.appendChild(option);
    }
    for(let i = 0 ; i < genders.length; i++){
        let option = document.createElement("OPTION");
        option.innerHTML = genders[i];
        GENDER_SELECT.appendChild(option);
    }
    for(let i = 0 ; i < personalities.length; i++){
        let option = document.createElement("OPTION");
        option.innerHTML = personalities[i];
        PERSONALITY_SELECT.appendChild(option);
    }
    for(let i = 0 ; i < hobbies.length; i++){
        let option = document.createElement("OPTION");
        option.innerHTML = hobbies[i];
        HOBBY_SELECT.appendChild(option);
    }
    for(let i = 0 ; i < birthmonths.length; i++){
        let option = document.createElement("OPTION");
        option.innerHTML = MONTHS[birthmonths[i] - 1];
        option.value = birthmonths[i];
        BIRTHMONTH_SELECT.appendChild(option);
    }
    for(let i = 0 ; i < versions.length; i++){
        let option = document.createElement("OPTION");
        option.innerHTML = versions[i];
        VERSION_SELECT.appendChild(option);
    }



    SPECIES_SELECT.value = req_species;
    GENDER_SELECT.value = req_gender;
    PERSONALITY_SELECT.value = req_personality;
    HOBBY_SELECT.value = req_hobby;
    BIRTHMONTH_SELECT.value = req_birthmonth;
    VERSION_SELECT.value = req_version;
}

function sortObjects(){
    if(SORT_FILTER.value == "--" || objects.length < 1){
        objects.sort((a,b)=> a.id > b.id);
    }
    else if (SORT_FILTER.value == "^"){
        //sort alphabetically, ascending. Z-A
        objects.sort((a, b) =>  a.name < b.name)
    }
    else{
        //sort alphabetically, descending A-Z
        objects.sort((a, b) =>  a.name > b.name)
    }

}

function resetSort(){
    name_search.value = "";
    SPECIES_SELECT.value = "All";
    GENDER_SELECT.value = "All";
    PERSONALITY_SELECT.value = "All";
    HOBBY_SELECT.value = "All";
    BIRTHMONTH_SELECT.value = "All";
    VERSION_SELECT.value = "All";
    FAVORITE_SELECT.value = "All";
    get_objects();
}

function viewObject(id){
    if (!(id < objects.length) || id < 0){
        return;
    }

    //Close all the editing and inserting fields
    changeEditFields("none");
    changeInsertFields("none");

    //enable the Edit Button
    EDIT_BUTTON.style.display = "inline";
    EDIT_BUTTON.value = "Edit";
    UPDATE_BUTTON.style.display = "none";
    INSERT_BUTTON.style.display = "none";
    DELETE_BUTTON.style.display = "none";

    changeViewDisplay("inline");
    //Enable the submit button, when clicked send insert information to db

    document.getElementById("villagerID").value = id;
    document.getElementById("ovName").style.borderColor = objects[id].name_color;
    document.getElementById("ovName").style.backgroundColor = objects[id].bubble_color;
    document.getElementById("ovName").style.color = objects[id].name_color;
    
    document.getElementById("navButtonDiv").style.backgroundColor = objects[id].bubble_color;

    document.getElementById("villagerIcon").src = "images/NpcIcon/" + objects[id].id + ".png";
    document.getElementById("villagerPicture").src = "images/NpcPhotos/NpcNml" + objects[id].id + ".png";
    document.getElementById("villagerHouse").src = "images/NpcHouses/" + objects[id].id + ".png";
    
    document.getElementById("villagerName").innerHTML = objects[id].name;
    document.getElementById("catchphrase").innerHTML = "\"" +objects[id].catchphrase + "\"";
    document.getElementById("favSaying").innerHTML = "\"" + objects[id].favsaying + "\"";
    document.getElementById("species").innerHTML = "Species: " + objects[id].species;
    document.getElementById("gender").innerHTML = "Gender: " + objects[id].gender;
    document.getElementById("personality").innerHTML = "Personality: " + objects[id].personality;
    document.getElementById("hobby").innerHTML = "Hobby: " + objects[id].hobby;
    document.getElementById("favSong").innerHTML = "Favorite Song: " + objects[id].favsong;
    document.getElementById("birthday").innerHTML = "Birthday: " + objects[id].birthmonth + "/" + objects[id].birthday;
    document.getElementById("index").innerHTML = "" + (id + 1) + "/" + objects.length;
    document.getElementById("version").innerHTML = "Version Added: " + objects[id].version_added;
    document.getElementById("favoriteCheck").checked = false;
    if (objects[id].favorite == true){document.getElementById("favoriteCheck").checked = true;}

    //update the next and previous buttons
    document.getElementById('next').replaceWith(document.getElementById('next').cloneNode(true));
    document.getElementById('next').addEventListener("click", () => viewObject(id + 1));
    document.getElementById('previous').replaceWith(document.getElementById('previous').cloneNode(true));
    document.getElementById('previous').addEventListener("click", () => viewObject(id - 1));
    
    
    object_view.className = "objectViewOpen";    //set class to open for css stylesheet
    
}

//OPENED WHEN EDIT IS CLICKED
//ALLOWS USER TO UPDATE AND DELETE OBJECTS IN DB
function viewUpdateObject(){
    if (EDIT_BUTTON.value == "Stop Editing"){
        //Close all the editing fields, And enable all regular display fields
        EDIT_BUTTON.value = "Edit";
        UPDATE_BUTTON.style.display = "none";
        DELETE_BUTTON.style.display = "none";

        changeViewDisplay("inline");
        //change the edit fields display type to none
        changeEditFields("none");
        return;
    }
    //change the Edit Button to exit edit mode if clicked again
    changeViewDisplay("none");
    EDIT_BUTTON.value = "Stop Editing";
    //Enable the submit button, when clicked send insert information to db
    UPDATE_BUTTON.style.display = "inline";
    DELETE_BUTTON.style.display = "inline";

    //Get the ID of the object that is being edited
    let villagerID = document.getElementById("villagerID").value;

    document.getElementById("birthdayEditField").innerHTML = "";
    let max = DAYSINMONTH[document.getElementById("birthmonthEditField").value - 1];
    for (let i = 0; i < max; i++){
        let option = document.createElement("OPTION");
        option.value = i + 1;
        option.innerHTML = i + 1;
        document.getElementById("birthdayEditField").appendChild(option);
    }
    
    //
    document.getElementById("nameEditField").value = objects[villagerID].name;
    document.getElementById("catchphraseEditField").value = objects[villagerID].catchphrase;
    document.getElementById("speciesEditField").value = objects[villagerID].species;
    document.getElementById("genderEditField").value = objects[villagerID].gender;
    document.getElementById("personalityEditField").value = objects[villagerID].personality;
    document.getElementById("hobbyEditField").value = objects[villagerID].hobby;
    document.getElementById("favsongEditField").value = objects[villagerID].favsong;
    document.getElementById("favsayingEditField").value = objects[villagerID].favsaying;
    document.getElementById("versionEditField").value = objects[villagerID].version_added;
    document.getElementById("nameColorEditField").value = objects[villagerID].name_color;
    document.getElementById("bubbleColorEditField").value = objects[villagerID].bubble_color;
    document.getElementById("birthmonthEditField").value = objects[villagerID].birthmonth;
    document.getElementById("birthdayEditField").max = DAYSINMONTH[objects[villagerID].birthmonth];
    document.getElementById("birthdayEditField").value = objects[villagerID].birthday;
    document.getElementById("favoriteCheck").checked = false;
    if (objects[villagerID].favorite == true){document.getElementById("favoriteCheck").checked = true;}


    changeEditFields("inline");

}

function viewInsertObject(){
    //Disable the Edit Button, since the object will be inserted rather than updated
    EDIT_BUTTON.style.display = "none";
    DELETE_BUTTON.style.display = "none";
    UPDATE_BUTTON.style.display = "none";
    INSERT_BUTTON.style.display = "inline";
    //Enable the submit button, when clicked send insert information to db

    document.getElementById("ovName").style.backgroundColor = "beige";

    //document.getElementById("villagerIcon").src = URL.createObjectURL(UPLOAD_ICON_FIELD.files[0]);
    //document.getElementById("villagerPicture").src = picture_url;
    //document.getElementById("villagerHouse").src = house_url;
    
    changeViewDisplay("none");
    //display the editable fields for updating an object
    changeEditFields("inline");
    changeInsertFields("inline");

    object_view.className = "objectViewOpen";
}

function changeEditFields(displaytype){
    let editFields = document.getElementsByClassName("editObjectField");
    for(let i = 0; i < editFields.length; i++){
        editFields[i].style.display = displaytype;
    }
}

//Change INSERT specific fields to be visible/non visible for the user
function changeInsertFields(displaytype){
    let insertFields = document.getElementsByClassName("insertObjectField");
    for(let i = 0; i < insertFields.length; i++){
        insertFields[i].style.display = displaytype;
    }
}

//Disables the display of all non editable Object Fields.
function changeViewDisplay(displaytype){
    document.getElementById("villagerName").style.display = displaytype;
    document.getElementById("catchphrase").style.display = displaytype;
    document.getElementById("favSaying").style.display = displaytype;
    document.getElementById("species").style.display = displaytype;
    document.getElementById("gender").style.display = displaytype;
    document.getElementById("personality").style.display = displaytype;
    document.getElementById("hobby").style.display = displaytype;
    document.getElementById("favSong").style.display = displaytype;
    document.getElementById("birthday").style.display = displaytype;
    document.getElementById("index").style.display = displaytype;
    document.getElementById("version").style.display = displaytype;

    if (displaytype == "none"){
        document.getElementById("favoriteCheck").onclick="";
    }
    else{
        document.getElementById("favoriteCheck").onclick = ()=>false;
    }
}

function updateViewPicture(imgurl, currentImg){
    document.getElementById(imgurl).src = URL.createObjectURL(currentImg.files[0]);
}



//Call draw table function when page is opened

get_objects();
updateSort();