console.log("Hello World!");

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

// Function for human choice

function getHumanChoice(){
    const choice = prompt("Rock, Paper or Scissors?");  
    return choice;
}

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
        p.textContent = "You Win, Scissors beats Rock";
        humanScore++;

    }else{
        p.textContent = "It's a Draw, No one Wins";
    }

    div.appendChild(p);
    h3.textContent = `Human Score: ${humanScore}  Computer Score: ${computerScore}`;

};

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

const div = document.createElement("div");
document.body.appendChild(div);

const h3 = document.createElement("h3");
h3.style.textAlign = "center";
document.body.insertBefore(h3, div);





