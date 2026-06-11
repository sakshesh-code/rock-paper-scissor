
// Logic for getting a random Computer choice

function getComputerChoice(){
    const randomNum = Math.floor((Math.random() * 3) + 1);

    if(randomNum === 1){
        return "rock"   
    }else if(randomNum === 2){
        return "paper";
    }else{
        return "scissors"
    };
};


//Declare variables for score

let humanScore = 0;
let computerScore = 0;

//Logic to play single round

function playRound(humanChoice, computerChoice){
    const p = document.createElement("p");

    if(humanChoice.toLowerCase() === "rock" && computerChoice.toLowerCase() === "paper"){
        p.textContent = "You Lose, Paper beats Rock";
        computerScore++;

    }else if(humanChoice.toLowerCase() === "paper" && computerChoice.toLowerCase() === "scissors"){
        p.textContent = "You Lose, Scissors beats Paper";
        computerScore++;

    }else if(humanChoice.toLowerCase() === "scissors" && computerChoice.toLowerCase() === "rock"){
        p.textContent = "You Lose, Rock beats Scissors";
        computerScore++;

    }else if(humanChoice.toLowerCase() === "rock" && computerChoice.toLowerCase() === "scissors"){
        p.textContent = "You Win, Rock beats Scissors";
        humanScore++;

    }else if(humanChoice.toLowerCase() === "paper" && computerChoice.toLowerCase() === "rock"){
        p.textContent = "You Win, Paper beats Rock";
        humanScore++;

    }else if(humanChoice.toLowerCase() === "scissors" && computerChoice.toLowerCase() === "paper"){
        p.textContent = "You Win, Scissors beats Paper";
        humanScore++;

    }else{
        p.textContent = "It's a Draw, No one Wins";
    }

    div.appendChild(p);

    score.textContent = `Human Score: ${humanScore}  Computer Score: ${computerScore}`;
    document.body.insertBefore(score, div);

    //after 5 rounds End the Game

    if(div.querySelectorAll("p").length >= 5){
        endGame();
        announceResult();
    };


};

//Everything on ROCK, PAPER, and SCISSORS buttons
const rockBtn = document.createElement("button");
const paperBtn = document.createElement("button");
const scissorsBtn = document.createElement("button");

rockBtn.textContent = "Rock";
paperBtn.textContent = "Paper";
scissorsBtn.textContent = "Scissors";

document.body.append(rockBtn, paperBtn, scissorsBtn);

rockBtn.addEventListener("click", (e)=> playRound(e.target.innerText, getComputerChoice()));
paperBtn.onclick = (e)=> playRound(e.target.innerText, getComputerChoice());
scissorsBtn.onclick = e=> playRound(e.target.innerText, getComputerChoice());


// Creating Variables for div scores and results
const div = document.createElement("div");
document.body.appendChild(div);

const score = document.createElement("h3");
score.style.textAlign = "center";

const result = document.createElement("h1");
result.style.textAlign = "center";


//function that ends the game after 5 rounds
function endGame(){
    removeBtns();

    const playBtn = document.createElement("button");
    playBtn.innerText = "Play Again";
    playBtn.addEventListener("click", (e)=>{
        
        insertBtns();

        document.body.removeChild(playBtn);

        div.textContent = "";

        document.body.removeChild(score);

        computerScore = 0;
        humanScore = 0;

        document.body.removeChild(result);
    });

    document.body.appendChild(playBtn);
};


//Helper Functions
function removeBtns(){
    document.body.removeChild(rockBtn);
    document.body.removeChild(paperBtn);
    document.body.removeChild(scissorsBtn);
};

function insertBtns(){
    document.body.insertBefore(rockBtn, div);
    document.body.insertBefore(paperBtn, div);
    document.body.insertBefore(scissorsBtn, div);
};

function announceResult(){

    if(humanScore > computerScore){
        result.textContent = "YOU WIN!";

    }else if(computerScore > humanScore){
        result.textContent = "YOU LOSE! Computer Wins";
       
    }else{
        result.textContent = "DRAW! No one Wins"
    };
    document.body.insertBefore(result, score);
};


