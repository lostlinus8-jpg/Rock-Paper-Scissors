let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const random = Math.random();
    if (random < 0.33) return "rock";
    else if (random < 0.67) return "paper";
    else return "scissors";
}

function playRound(humanChoice) {
    const computerChoice = getComputerChoice();

    if (humanChoice === computerChoice) {
        document.querySelector("#result").textContent = "Tie!";
    } else if (
        humanChoice === "rock" && computerChoice === "scissors" ||
        humanChoice === "paper" && computerChoice === "rock" ||
        humanChoice === "scissors" && computerChoice === "paper"
    ) {
        humanScore++;
        document.querySelector("#result").textContent = "You won this round!";
    } else {
        computerScore++;
        document.querySelector("#result").textContent = "You lost this round!";
    }

    document.querySelector("#score").textContent = "Human: " + humanScore + " | Computer: " + computerScore;

    if (humanScore === 5) document.querySelector("#winner").textContent = "You win!";
    if (computerScore === 5) document.querySelector("#winner").textContent = "Computer wins!";
}

document.querySelector("#btn1").addEventListener("click", () => playRound("rock"));
document.querySelector("#btn2").addEventListener("click", () => playRound("paper"));
document.querySelector("#btn3").addEventListener("click", () => playRound("scissors"));