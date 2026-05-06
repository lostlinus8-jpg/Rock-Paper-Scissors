

function getComputerChoice() {
    const random = Math.random();
    if (random < 0.33) {
        return "rock";
    }
    else if (random < 0.67) {
        return "paper";
    }
    else {
        return "scissors";
    }
}
function getHumanChoice() {
    const choice = prompt("Enter Rock, Paper, or Scissors:");//gets the users answer
    return choice.toLowerCase();//puts the users answer to all lowercase so theres no errors
}


function playGame() {

    let humanScore = 0;//makes the score
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            return "tie";
        }//tie

        if (humanChoice === "paper" && computerChoice === "rock" || humanChoice === "rock" && computerChoice === "scissors"
            || humanChoice === "scissors" && computerChoice === "paper") {
            humanScore++;
            return "Won 1 Point";//all possibile wins

        }
        if (humanChoice === "paper" && computerChoice === "scissors" || humanChoice === "rock" && computerChoice === "paper"
            || humanChoice === "scissors" && computerChoice === "rock") {
            computerScore++;
            return "Lost 1 Point"//all possible losses
        }
    }
    console.log(playRound(getHumanChoice(), getComputerChoice()));
    console.log(playRound(getHumanChoice(), getComputerChoice()));
    console.log(playRound(getHumanChoice(), getComputerChoice()));
    console.log(playRound(getHumanChoice(), getComputerChoice()));
    console.log(playRound(getHumanChoice(), getComputerChoice()));
    // you have to repeate the 3 console logs so the games runs for 5 rounds
    if (humanScore > computerScore) {
        console.log("You win the game!");
    } else if (computerScore > humanScore) {
        console.log("Computer wins the game!");
    } else {
        console.log("It's a draw!");
    }//end of the game results
}
playGame();//starts the game