function getComputerChoice() {
    const random = Math.random();
    if (random < 0.33) {
        return "Rock";
    }
    else if (random < 0.67) {
        return "Paper";
    }
    else {
        return "Sciccors"
    }
}
console.log(getComputerChoice());//dont forget the parantheses 