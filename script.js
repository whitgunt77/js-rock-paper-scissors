// app.js

// ----- Game state -----
let humanScore = 0;
let computerScore = 0;
let gameOver = false;

// ----- DOM elements -----
const buttons = document.querySelectorAll("button[data-choice]");
const roundResultEl = document.getElementById("round-result");
const scoreEl = document.getElementById("score");
const winnerEl = document.getElementById("winner");

// ----- Helpers -----
function getComputerChoice() {
    const r = Math.random();
    if (r < 1 / 3) return "rock";
    if (r < 2 / 3) return "paper";
    return "scissors";
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

function updateScoreUI() {
    scoreEl.textContent = `Score — You: ${humanScore} | Computer: ${computerScore}`;
}

function announceWinnerIfNeeded() {
    if (humanScore >= 5) {
        winnerEl.textContent = "🏆 You won the game (first to 5)!";
        gameOver = true;
    } else if (computerScore >= 5) {
        winnerEl.textContent = "💀 Computer won the game (first to 5)!";
        gameOver = true;
    }
}

function disableButtons() {
    buttons.forEach((btn) => (btn.disabled = true));
}

// ----- Core round logic -----
function playRound(humanChoice, computerChoice) {
    const human = humanChoice.toLowerCase();
    const computer = computerChoice.toLowerCase();

    // Tie
    if (human === computer) {
        roundResultEl.textContent = `It’s a tie! You both chose ${capitalize(human)}.`;
        return;
    }

    const humanWins =
        (human === "rock" && computer === "scissors") ||
        (human === "paper" && computer === "rock") ||
        (human === "scissors" && computer === "paper");

    if (humanWins) {
        humanScore += 1;
        roundResultEl.textContent = `You win! ${capitalize(human)} beats ${capitalize(computer)}.`;
    } else {
        computerScore += 1;
        roundResultEl.textContent = `You lose! ${capitalize(computer)} beats ${capitalize(human)}.`;
    }
}

// ----- Button event listeners -----
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        if (gameOver) return; // ignore clicks after game ends

        const humanSelection = button.dataset.choice;
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
        updateScoreUI();
        announceWinnerIfNeeded();

        if (gameOver) {
            disableButtons();
        }
    });
});

// Initial UI state
updateScoreUI();
winnerEl.textContent = "";