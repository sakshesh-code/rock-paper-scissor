console.log("Hello World!");

// Logic for getting a random Computer choice

function getComputerChoice(){
    const randomNum = Math.floor((Math.random() * 3) + 1);

    if(randomNum === 1){
        return "rock"   
    }else if(randomNum === 2){
        return "paper";
    }else{
        return "scissor"
    };
}

//Testing getComputerChoice function

console.log(getComputerChoice());