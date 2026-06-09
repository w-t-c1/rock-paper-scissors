// get computer choice

function getComputerChoice() {
    // random number between 0 and 3
    let number = Math.floor(Math.random() * 3);
//if 0, return rock
// if 1 return paper
// if 2 return scissors
    if (number == 0) {
        return "rock";
    } else if(number == 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

// get human choice function
// prompt user for input
// return user's input

// function getHumanChoice() {
//     let choice = prompt("Input choice (Rock, Paper or Scissors): ");
//     return choice;
// }


//play round
function playRound(humanChoice, computerChoice) {

    // make human choice case insensitive (set to lower case using string method)
    humanChoice = humanChoice.toLowerCase();
    // console.log(humanChoice);
    // console.log(computerChoice);
    // determine winner
    let finalResult = result(humanChoice, computerChoice);

    // return winner and reason to the console
    if (finalResult == "draw") {
        console.log("Game drawn, both players chose %s", capitalise(humanChoice));
    }  else if (finalResult == "human win") {
        console.log("You win! %s beats %s", capitalise(humanChoice), capitalise(computerChoice));
        
    } else {
        console.log("You lose :( %s loses to %s",  capitalise(humanChoice), capitalise(computerChoice));
    }
    return finalResult; 
}

// function to determine winner
function result(humanChoice, computerChoice) {
    // check draw
    if (humanChoice == computerChoice) {
        return "draw";
    // check winner if human chose rock
    } else if (humanChoice == "rock") {
        if (computerChoice == "paper") {
            return "computer win"
        } else {
            return "human win"
        }
    // check winner if human chose paper
    } else if (humanChoice == "paper") {
        if (computerChoice == "scissors") {
            return "computer win"
        } else {
            return "human win"
        }
    // check winner if human chose scissors
    } else if (humanChoice == "scissors") {
        if (computerChoice == "rock") {
            return "computer win"
        } else {
            return "human win"
        }
    }
}

function capitalise(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}


function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    noOfRounds = 5;
    let i = 0;
    const optionsBtns = document.querySelectorAll("button");
    console.log(optionsBtns)
    optionsBtns.forEach((button) => {
    button.addEventListener("click", () => {
    let computerSelection = getComputerChoice();
    console.log(computerSelection);
    let outcome = playRound(button.id, computerSelection);
        if (outcome == "human win") {
        humanScore++;
    } else if (outcome == "computer win") {
        computerScore++;
    }
    console.log(humanScore, computerScore);  
    i++;
    console.log(i);    
    });    
    });
}

        
      


playGame();




// loop through number of round required
    // for (let i = 0; i < noOfRounds; i++) {
    //     let humanSelection = getHumanChoice();
    //     let computerSelection = getComputerChoice();
    //     let outcome = playRound(humanSelection, computerSelection);
    //     // increment score based on winner
    //     if (outcome == "human win") {
    //         humanScore++;
    //     } else if (outcome == "computer win") {
    //         computerScore++;
    //     }
    //     console.log(humanScore, computerScore);
    // }
    
    // // log final game result based on scores
    // if (humanScore > computerScore) {
    //     console.log("Congratulations, you win %d rounds to %d", humanScore, computerScore);
    // } else if (computerScore > humanScore) {
    //     console.log("Schade, computer wins %d rounds to %d", computerScore, humanScore);
    // } else {
    //     console.log("Game was drawn, %d rounds each", humanScore);
    // }