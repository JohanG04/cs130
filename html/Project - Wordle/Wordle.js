//Wordle Webpage
/**
 * 
 */

//Board Dimensions
const WORDLENGTH = 5;
const GUESSES = 6;

const board = document.getElementById("board");

//tutorial Menu
const MENU_BUTTON = document.getElementById("openmenu");
MENU_BUTTON.addEventListener("click", openTutorial);

const TUT_MENU = document.getElementById("tutorialdiv");
const TUT_START = document.getElementById("tutstart");

TUT_START.addEventListener("click", startGame);

//statistics menu
const STATS_MENU = document.getElementById("statsdiv");
const STATS_BUTTON = document.getElementById("openstats");
const STATS_TYPE = document.getElementById("stat_type");
const STATS_SORT_TYPE = document.getElementById("globaltable_sort");
STATS_TYPE.addEventListener("change", switchStatsMenu);
STATS_SORT_TYPE.addEventListener("change", () => {reqGlobalStats(STATS_SORT_TYPE.value); displayGlobalStats();});
STATS_BUTTON.addEventListener("click", openStats);

//login
const LOGIN_BUTTON = document.getElementById("login");

//results Menu
const RES_MENU = document.getElementById("resultsdiv");
const RES_START = document.getElementById("resstart");

RES_START.addEventListener("click", startGame);

//keyboard
const Q_BUTTON = document.getElementById("qbutton");
const W_BUTTON = document.getElementById("wbutton");
const E_BUTTON = document.getElementById("ebutton");
const R_BUTTON = document.getElementById("rbutton");
const T_BUTTON = document.getElementById("tbutton");
const Y_BUTTON = document.getElementById("ybutton");
const U_BUTTON = document.getElementById("ubutton");
const I_BUTTON = document.getElementById("ibutton");
const O_BUTTON = document.getElementById("obutton");
const P_BUTTON = document.getElementById("pbutton");
const A_BUTTON = document.getElementById("abutton");
const S_BUTTON = document.getElementById("sbutton");
const D_BUTTON = document.getElementById("dbutton");
const F_BUTTON = document.getElementById("fbutton");
const G_BUTTON = document.getElementById("gbutton");
const H_BUTTON = document.getElementById("hbutton");
const J_BUTTON = document.getElementById("jbutton");
const K_BUTTON = document.getElementById("kbutton");
const L_BUTTON = document.getElementById("lbutton");
const Z_BUTTON = document.getElementById("zbutton");
const X_BUTTON = document.getElementById("xbutton");
const C_BUTTON = document.getElementById("cbutton");
const V_BUTTON = document.getElementById("vbutton");
const B_BUTTON = document.getElementById("bbutton");
const N_BUTTON = document.getElementById("nbutton");
const M_BUTTON = document.getElementById("mbutton");

const ENTER_GUESS = document.getElementById("guess");
const BACKSPACE = document.getElementById("backspace");

Q_BUTTON.addEventListener("click", () => letterPressed("q"));
W_BUTTON.addEventListener("click", () => letterPressed("w"));
E_BUTTON.addEventListener("click", () => letterPressed("e"));
R_BUTTON.addEventListener("click", () => letterPressed("r"));
T_BUTTON.addEventListener("click", () => letterPressed("t"));
Y_BUTTON.addEventListener("click", () => letterPressed("y"));
U_BUTTON.addEventListener("click", () => letterPressed("u"));
I_BUTTON.addEventListener("click", () => letterPressed("i"));
O_BUTTON.addEventListener("click", () => letterPressed("o"));
P_BUTTON.addEventListener("click", () => letterPressed("p"));
A_BUTTON.addEventListener("click", () => letterPressed("a"));
S_BUTTON.addEventListener("click", () => letterPressed("s"));
D_BUTTON.addEventListener("click", () => letterPressed("d"));
F_BUTTON.addEventListener("click", () => letterPressed("f"));
G_BUTTON.addEventListener("click", () => letterPressed("g"));
H_BUTTON.addEventListener("click", () => letterPressed("h"));
J_BUTTON.addEventListener("click", () => letterPressed("j"));
K_BUTTON.addEventListener("click", () => letterPressed("k"));
L_BUTTON.addEventListener("click", () => letterPressed("l"));
Z_BUTTON.addEventListener("click", () => letterPressed("z"));
X_BUTTON.addEventListener("click", () => letterPressed("x"));
C_BUTTON.addEventListener("click", () => letterPressed("c"));
V_BUTTON.addEventListener("click", () => letterPressed("v"));
B_BUTTON.addEventListener("click", () => letterPressed("b"));
N_BUTTON.addEventListener("click", () => letterPressed("n"));
M_BUTTON.addEventListener("click", () => letterPressed("m"));

ENTER_GUESS.addEventListener("click", submitGuess);
BACKSPACE.addEventListener("click", backspacePressed);

/**KEYBOARD FUNCTIONS **/
//physical keyboard
document.addEventListener("keydown", function(event){
    //If the game is not occuring dont use keyboard input
    if (!game_start){
        return;
    }

    switch(event.code){
        case "Enter":
            submitGuess();
            event.preventDefault();
            break;
        case "Backspace":
            backspacePressed();
            break;
        case "KeyQ":
        case "KeyW":
        case "KeyE":
        case "KeyR":
        case "KeyT":
        case "KeyY":
        case "KeyU":
        case "KeyI":
        case "KeyO":
        case "KeyP":
        case "KeyA":
        case "KeyS":
        case "KeyD":
        case "KeyF":
        case "KeyG":
        case "KeyH":
        case "KeyJ":
        case "KeyK":
        case "KeyL":
        case "KeyZ":
        case "KeyX":
        case "KeyC":
        case "KeyV":
        case "KeyB":
        case "KeyN":
        case "KeyM":
            letterPressed(event.key.toLowerCase());
            break;
    }

    //console.log("" + event.key +  "");
});

//reset the on screen keyboard
function resetKeyboard(){
    Q_BUTTON.style.backgroundColor = "gray";
    W_BUTTON.style.backgroundColor = "gray";
    E_BUTTON.style.backgroundColor = "gray";
    R_BUTTON.style.backgroundColor = "gray";
    T_BUTTON.style.backgroundColor = "gray";
    Y_BUTTON.style.backgroundColor = "gray";
    U_BUTTON.style.backgroundColor = "gray";
    I_BUTTON.style.backgroundColor = "gray";
    O_BUTTON.style.backgroundColor = "gray";
    P_BUTTON.style.backgroundColor = "gray";
    A_BUTTON.style.backgroundColor = "gray";
    S_BUTTON.style.backgroundColor = "gray";
    D_BUTTON.style.backgroundColor = "gray";
    F_BUTTON.style.backgroundColor = "gray";
    G_BUTTON.style.backgroundColor = "gray";
    H_BUTTON.style.backgroundColor = "gray";
    J_BUTTON.style.backgroundColor = "gray";
    K_BUTTON.style.backgroundColor = "gray";
    L_BUTTON.style.backgroundColor = "gray";
    Z_BUTTON.style.backgroundColor = "gray";
    X_BUTTON.style.backgroundColor = "gray";
    C_BUTTON.style.backgroundColor = "gray";
    V_BUTTON.style.backgroundColor = "gray";
    B_BUTTON.style.backgroundColor = "gray";
    N_BUTTON.style.backgroundColor = "gray";
    M_BUTTON.style.backgroundColor = "gray";
}


//CURRENT GAME
let correct_word = "";  //Correct word that user attempts to guess
let user = "";          //username for user signed in
let game_start = false;   //if game has started
let user_guesses = 0;     //total guesses the user has used
let current_letter = 0;   //current letter in user guess
let current_guess = [];   //current user guess
let check_guess = false;
let user_score = 0;       //This games user score
let start_time = 0.0;     //start time of the current game
let end_time = 0.0;       //end time of current game

//contains user statistics received from server
let user_stats = {"cum_score": 0,"games_played": 0,"games_completed": 0 ,"time_played":"00:00:00"};
//contains a number of user statistics from server
let global_stats = [{"cum_score": 0,"games_played": 0,"games_completed": 0 ,"time_played":"00:00:00"}];

let timer;

//Add letter to the board when user presses that letter
function letterPressed(letter){
    if (correct_word == ""){
        return;
    }
    if (user_guesses >= GUESSES){
        return;
    }
    if (current_letter >= WORDLENGTH){
        console.log("Word is Too Long");
        return;
    }

    //Get Row of current guess
    let current_letter_object = board.children[user_guesses].children[current_letter].firstChild;
    current_letter_object.innerHTML = letter;
    //current_letter_object.className = "halfcorrectguess";

    current_guess[current_letter] = letter;
    current_letter += 1;
    //console.log(current_guess.toString());
}

//Delete letter from guess when user presses BACKSPACE
function backspacePressed(){
    if (user_guesses >= GUESSES){
        return;
    }
    if (current_letter <= 0){
        console.log("At Beginning of Word");
        return;
    }

    current_letter -= 1;
    let current_letter_object = board.children[user_guesses].children[current_letter].firstChild;
    current_letter_object.innerHTML = "";
}

/*GAME*/
//Submit guess when user presses the ENTER button
function submitGuess(){
    //CHECK IF WORD IS IN WORD LIST (SERVER SIDE)

    if (user_guesses >= GUESSES){
        console.log("OUT OF GUESSES");
        return;
    }
    if (current_letter < WORDLENGTH){
        console.log("WORD NOT LONG ENOUGH");
        startRowInvalidAnimation();
        return;
    }
    
    let thisguess = current_guess.join("").toLowerCase();   //Get user input as String, all lowercase
    
    checkWord(thisguess);

    if (check_guess == false){
        console.log("NOT IN WORD LIST");
        startRowInvalidAnimation();
        return;
    }
    //console.log(thisguess);

    for (i in thisguess){
        timer = window.setTimeout(checkIndex, 100 * (i * 5), user_guesses, thisguess, i);
        
    }

    current_letter = 0;
    user_guesses += 1;
    document.getElementById("gameScore").innerHTML = Math.pow(2, (11 - user_guesses));

    console.log(thisguess == correct_word);
    if (thisguess == correct_word){
        //CALL WIN FUNCTION
        //IF USER IS SIGNED IN, UPLOAD SCORE TO SERVER
        //Maybe start timer then call results menu to open
        end_time = new Date().getTime() / 10;
        timer = window.setTimeout(endGame, 4000, true);
    }
    else if (user_guesses >= GUESSES){
        //do what needs to happen on loss
        document.getElementById("gameScore").innerHTML = 0;
        end_time = new Date().getTime() / 10;
        timer = window.setTimeout(endGame, 4000, false);
    }

}

//Invalid guess shake animation handler
function startRowInvalidAnimation(){
    let tr = document.getElementById("row" + user_guesses);

    tr.className = "boardRowInvalid";
    tr.addEventListener("animationend", stopRowInvalidAnimation);
}

function stopRowInvalidAnimation(){
    let tr = document.getElementById("row" + user_guesses);
    tr.classList.remove("boardRowInvalid");
    tr.removeEventListener("animationend", stopRowInvalidAnimation);

}

//Checks the current letter in the word and gives user feedback accordingly (red, yellow, green)
function checkIndex(currguesses, thisguess, i){
    let current_letter_object = board.children[currguesses].children[i].firstChild;
    let current_button = document.getElementById("" + thisguess[i] + "button");
    if (correct_word.includes(thisguess[i])){
        if (correct_word[i] == thisguess[i]){
            current_letter_object.className = "correctguess";
            current_button.style.backgroundColor = "green";
        }
        else{
            current_letter_object.className = "halfcorrectguess";
            //if the button is not already green mark as yellow
            if (current_button.style.backgroundColor != "green"){
                current_button.style.backgroundColor = "goldenrod";
            }
        }
    }
    else{
        current_letter_object.className = "incorrectguess";
        current_button.style.backgroundColor = "red";
    }
}

//Draws the board with dimensions WORDLENGTH x GUESSES (5x6)
function drawBoard(){
    let body = document.getElementById("body");
    body.style.gridTemplateRows = "75px " +  (75 * GUESSES + 90) +  "px 30%"
    board.innerHTML = "";

    for (let i = 0; i < GUESSES; i++){
        let tr = document.createElement("TR");
        tr.setAttribute("id", "row" + i);
        for(let j = 0; j < WORDLENGTH; j++){
            //Individual cell
            let td = document.createElement("TD");
            let letter = document.createElement("DIV");
            letter.className = "blankguess";

            td.appendChild(letter);
            tr.appendChild(td);
            board.appendChild(tr);
        }
    }

}

//Starts a new game with a new word.
//Resets necessary variables such as user score, time and keyboard colors, then begins new game
function startGame(){
    TUT_MENU.style.display = "none";
    RES_MENU.style.display = "none";

    //set starting gamestate
    //Set all button colors back to gray
    user_guesses = 0;
    current_letter = 0;
    current_guess = [];
    user_score = 0;
    start_time = 0.0;
    end_time = 0.0;
    updateUser(0,1,0,0);
    resetKeyboard();
    requestWord();  //make a request to server for the word
    drawBoard();

    start_time = new Date().getTime() /10;
    document.getElementById("gameScore").innerHTML = Math.pow(2, (11 - user_guesses));
    document.getElementById("gameTimer").innerHTML = "0:0";
    window.setInterval(incrementTimer, 1000);

    game_start = true;
}

//Function called once every second to update on screen timer
function incrementTimer(){
    let now = new Date().getTime()/10;

    let time_elapsed = now - start_time;

    var minutes = Math.floor((time_elapsed % (100 * 60 * 60)) / (100 * 60));
    var seconds = Math.floor((time_elapsed % (100 * 60)) / 100);

    document.getElementById("gameTimer").innerHTML = "" + minutes + ":" + seconds +"";

}

/*MENUS*/
//Open the main menu that had the tutorial for the game and a play game button
function openTutorial(){
    //add a continue button so user can continue a current game when this menu is open
    if (TUT_MENU.style.display !== "none"){
        TUT_MENU.style.display = "none";
        return;
    }

    TUT_MENU.style.display = "flex";
    STATS_MENU.style.display = "none";
}

//Menu that holds user stats as well as global stats
function openStats(){
    if (STATS_MENU.style.display !== "none"){
        STATS_MENU.style.display = "none";
        return;
    }

    TUT_MENU.style.display = "none";
    STATS_MENU.style.display = "flex";

    switchStatsMenu();

}

//Switches between the global and user stats tables
function switchStatsMenu(){
    if (STATS_TYPE.value == "Global"){
        reqGlobalStats(STATS_SORT_TYPE.value);
        document.getElementById("globaltable").style.gridColumn = "1/2";
        document.getElementById("usertable").style.gridColumn = "2/3";
        displayGlobalStats();
    }
    else{
        document.getElementById("globaltable").style.gridColumn = "2/3";
        document.getElementById("usertable").style.gridColumn = "1/2";
        displayUserStats();
    }
}

//changes the html for the global stats table according to global data retreived from server side. 
function displayGlobalStats(){
    if (global_stats.length < 1){
        return;
    }

    let globalTable = document.getElementById("globaltable");
    globalTable.innerHTML = "";

    //console.log(JSON.stringify(global_stats));
    for (let i = 0; i < global_stats.length; i ++){
        let tr = document.createElement("TR");
        let current_user = global_stats[i];
        //console.log(JSON.stringify(current_user));
        let usernametd = document.createElement("TD");
        let scoretd = document.createElement("TD");
        let gamesplayedtd = document.createElement("TD");
        let gamescompletedtd = document.createElement("TD");
        let timeplayedtd = document.createElement("TD");

        usernametd.innerHTML = current_user.username;
        scoretd.innerHTML = current_user.cum_score;
        gamesplayedtd.innerHTML = current_user.games_played;
        gamescompletedtd.innerHTML = current_user.games_completed;
        timeplayedtd.innerHTML = current_user.time_played;

        tr.appendChild(usernametd);
        tr.appendChild(scoretd);
        tr.appendChild(gamesplayedtd);
        tr.appendChild(gamescompletedtd);
        tr.appendChild(timeplayedtd);
        
        globalTable.appendChild(tr);
    }

}

//Updates the User stats html according to data from DB.
//If user is not signed in, shows option to go to log in page.
function displayUserStats(){
    if (user == ''){
        return;
    }

    //console.log(JSON.stringify(user_stats));

    document.getElementById("usertable_username").innerHTML = user;
    document.getElementById("usertable_score").innerHTML = user_stats.cum_score;
    document.getElementById("usertable_gamesplayed").innerHTML = user_stats.games_played;
    document.getElementById("usertable_gamescompleted").innerHTML = user_stats.games_completed;
    document.getElementById("usertable_timeplayed").innerHTML = user_stats.time_played;
}

/*END GAME FUNCTIONS*/
//End the game and display game user score, as well as total user score and total time
function endGame(won){
    game_start = false;

    //clear all timers, cancel function calls
    while(timer){
        window.clearTimeout(timer);
        timer -= 1;
    }
    
    //Change Result Menu values here
    if (won){
        user_score = Math.pow(2, (11 - user_guesses));
        //alert("WON WITH " + user_score + " POINTS! time = " + (end_time - start_time) + "s");
        document.getElementById("winlosstext").innerHTML = "Won!";
    }
    else{
        user_score = 0;
        //alert("YOU LOST," + user_score + "POINTS");
        document.getElementById("winlosstext").innerHTML = "Lost!";
    }

    let timeelapsed = Math.floor(end_time - start_time) / 100;
    
    document.getElementById("theword").innerHTML = correct_word;
    document.getElementById("score").innerHTML = "Score: " + user_score + " points";
    document.getElementById("time").innerHTML = "Time: " + timeelapsed + " seconds";
    //resetKeyboard();
    RES_MENU.style.display = "grid";

    updateUser(user_score, 0, 1, timeelapsed);
    //reqGlobalStats(STATS_SORT_TYPE.value);
    correct_word = "";
}



/*SERVER SIDE FUNCTIONS*/

//FUNCTION TO UPDATE USER DATABASE
//updates cumulative score, games played and completed, and time played

//REQUEST GLOBAL STATISTICS
function reqGlobalStats(sorttype){
    globalstatsHttpRequest = new XMLHttpRequest();

    if (!globalstatsHttpRequest){
        alert("Could not create Http request");
        return false;
    }

    globalstatsHttpRequest.onreadystatechange = getGlobalStats;
    globalstatsHttpRequest.open('GET', "Wordle.php?req=global&sort=" + JSON.stringify(sorttype), false);
    globalstatsHttpRequest.send();
}

//Retreive global Statistics
function getGlobalStats(){
    if (globalstatsHttpRequest.readyState === XMLHttpRequest.DONE){
        if (globalstatsHttpRequest.status === 200){
            global_stats = JSON.parse(globalstatsHttpRequest.responseText);
            //console.log(globalstatsHttpRequest.responseText);
            //for (let i = 0; i < global_stats.length; i++){
            //    console.log(global_stats[i].username);
            //}
            //console.log((JSON.stringify(global_stats)));
        }
    }
}

//Update the Currently logged in user with given values
function updateUser(score, gamesplayed, gamescompleted, timeplayed){
    if (user == ""){
        //alert("NOT SIGNED IN");
        return;
    }
    
    userHttpRequest = new XMLHttpRequest();

    if (!userHttpRequest){
        alert("Could not create Http request");
        return false;
    }

    userHttpRequest.onreadystatechange = getUpdatedUser;
    userHttpRequest.open('GET', "Wordle.php?req=update&values=" + JSON.stringify({"score":score, "games_played":gamesplayed, "games_completed":gamescompleted, "time_played":timeplayed}), true);
    userHttpRequest.send();
}

//Retreive updated user information
function getUpdatedUser(){
    if (userHttpRequest.readyState === XMLHttpRequest.DONE){
        if (userHttpRequest.status === 200){
            user_stats = JSON.parse(userHttpRequest.responseText);
            //console.log((JSON.stringify(user_stats)));
        }
    }
}

//FUNCTION TO GET TODAYS WORD FROM SERVER
//ENSURE THAT THE WORD IS ALL LOWERCASE using toLowerCase();
function requestWord(){
    //create XML Http request for word. Choose randomly word using php
    wordHttpRequest = new XMLHttpRequest();

    if (!wordHttpRequest){
        alert("Could not create Http request");
        return false;
    }

    wordHttpRequest.onreadystatechange = getWord;
    wordHttpRequest.open('GET', "Wordle.php?req=word", true);
    wordHttpRequest.send();
}

//Get Word
function getWord(){
    if (wordHttpRequest.readyState === XMLHttpRequest.DONE){
        if (wordHttpRequest.status === 200){
            correct_word = JSON.parse(wordHttpRequest.responseText);
            //console.log(typeof(correct_word));
        }
    }
}

//Chack if a guessed word in within wordlist
function checkWord(userword){
    //create XML Http request for checking word. Return true if it is in word list. false if not
    checkHttpRequest = new XMLHttpRequest();

    if (!checkHttpRequest){
        alert("Could not create Http request");
        return false;
    }

    checkHttpRequest.onreadystatechange = getResult;
    checkHttpRequest.open('GET', "Wordle.php?req=check&word=" + JSON.stringify(userword), false);
    checkHttpRequest.send();
}

function getResult(){
        if (checkHttpRequest.readyState === XMLHttpRequest.DONE){
        if (checkHttpRequest.status === 200){
            check_guess = JSON.parse(checkHttpRequest.responseText);
        }
    }
}

//Check if user is logged in, if they are, display logout options to user
function checkUsername(){
    usernameHttpRequest = new XMLHttpRequest();

    if (!usernameHttpRequest){
        alert("Could not create Http request");
        return false;
    }

    usernameHttpRequest.onreadystatechange = getUser;
    usernameHttpRequest.open('GET', "Wordle.php?req=user", false);
    usernameHttpRequest.send();
}

//Get the logged in user's username.
function getUser(){
        if (usernameHttpRequest.readyState === XMLHttpRequest.DONE){
        if (usernameHttpRequest.status === 200){
            if (usernameHttpRequest.responseText){
                user = JSON.parse(usernameHttpRequest.responseText);

                let username = document.getElementById("logged_in_message");
                let loginprompt = document.getElementsByClassName("login");
                let logoutprompt = document.getElementById("logout");
                
                for (let i = 0; i < loginprompt.length; i++){
                    loginprompt[i].style.display = "none";
                }

                logoutprompt.style.display = "block";

                username.innerHTML = "logged in as: " + user;

            }
        }
    }
}


//Check if username is set, and get username if it is
//Then Update User_Stats array if the user is signed in
//Draw the board on the board using constants GUESSES and WORDLENGTH
//request the global leaderboard statistics
//Display the Tutorial Menu
checkUsername();
updateUser(0,0,0,0);
drawBoard();
reqGlobalStats(STATS_SORT_TYPE.value);
TUT_MENU.style.display = "flex";;
