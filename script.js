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
    if(humanChoice.toLowerCase() === "rock" && computerChoice.toLowerCase() === "paper"){
        console.log("You Lose, Paper beats Rock");
        computerScore++;

    }else if(humanChoice.toLowerCase() === "paper" && computerChoice.toLowerCase() === "scissors"){
        console.log("You Lose, Scissors beats Paper");
        computerScore++;

    }else if(humanChoice.toLowerCase() === "scissors" && computerChoice.toLowerCase() === "rock"){
        console.log("You Lose, Rock beats Scissors");
        computerScore++;

    }else if(humanChoice.toLowerCase() === "rock" && computerChoice.toLowerCase() === "scissors"){
        console.log("You Win, Rock beats Scissors");
        humanScore++;

    }else if(humanChoice.toLowerCase() === "paper" && computerChoice.toLowerCase() === "rock"){
        console.log("You Win, Paper beats Rock");
        humanScore++;

    }else if(humanChoice.toLowerCase() === "scissors" && computerChoice.toLowerCase() === "paper"){
        console.log("You Win, Scissors beats Paper");
        humanScore++;

    }else{
        console.log("It's a Draw, No one wins");

    }
};

//Logic for the whole 5 round game

function playGame(){
    for(let i = 0; i < 5; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);

        console.log(`Computer Score: ${computerScore}`);
        console.log(`Human Score: ${humanScore}`);
    }
    return humanScore > computerScore ? 
        console.log("Winner: Human") : humanScore < computerScore ? 
        console.log("Winner: Computer") : console.log("Draw: No-one Wins");
};

//Testing Game

playGame();