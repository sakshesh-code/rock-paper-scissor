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
}

//Testing getComputerChoice function

console.log(getComputerChoice());

// Function for human choice

function getHumanChoice(){
    const choice = prompt("Rock, Paper or Scissors?").toLowerCase();  
    return choice;
}

//Testing getHumanChoice()

console.log(getHumanChoice());