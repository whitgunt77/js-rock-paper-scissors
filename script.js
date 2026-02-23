function getComputerChoice() {
    const randomNumber = Math.random();

    if (randomNumber < 1 / 3) {
        return "rock";
    } else if (randomNumber < 2 / 3) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    return prompt("Choose rock, paper, or scissors:");
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        const human = humanChoice.toLowerCase();
        const computer = computerChoice.toLowerCase();

        if (human === computer) {
            console.log(`It's a tie! You both chose ${human}.`)
            return "tie";
        }

        const humanWins =
            (human === "rock" && computer === "scissors") ||
            (human === "paper" && computer === "rock") ||
            (human === "scissors" && computer === "paper");

        if (humanWins) {
            humanScore += 1;

            if (human === "rock") console.log("You win! Rock beats Scissors");
            if (human === "paper") console.log("You win! Paper beats Rock");
            if (human === "scissors") console.log("You win! Scissors beats Paper");

            return "human";
        } else {
            computerScore += 1;

            if (computer === "rock") console.log("You lose! Rock beats Scissors");
            if (computer === "paper") console.log("You lose! Paper beats Rock");
            if (computer === "scissors") console.log("You lose! Scissors beats Paper");

            return "computer";
        }
    }

    // Play 5 rounds (no loops needed)
    console.log("Round 1...");
    playRound(getHumanChoice(), getComputerChoice());
    console.log(`Score => You: ${humanScore} | Computer: ${computerScore}`);

    console.log("Round 2...");
    playRound(getHumanChoice(), getComputerChoice());
    console.log(`Score => You: ${humanScore} | Computer: ${computerScore}`);

    console.log("Round 3...");
    playRound(getHumanChoice(), getComputerChoice());
    console.log(`Score => You: ${humanScore} | Computer: ${computerScore}`);

    console.log("Round 4...");
    playRound(getHumanChoice(), getComputerChoice());
    console.log(`Score => You: ${humanScore} | Computer: ${computerScore}`);

    console.log("Round 5...");
    playRound(getHumanChoice(), getComputerChoice());
    console.log(`Final Score => You: ${humanScore} | Computer: ${computerScore}`);

    // Declare overall winner
    if (humanScore > computerScore) {
        console.log("🏆 You win the game!");
    } else if (computerScore > humanScore) {
        console.log("💀 Computer wins the game!");
    } else {
        console.log("🤝 The game is a tie!");
    }
}

// Start the game (runs in the console via prompts)
playGame();