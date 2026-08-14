const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restartBtn");


// Game board

let board = ["", "", "", "", "", "", "", ""];

let gameActive = true;

const humanPlayer = "X";
const aiPlayer = "O";


// Winning combinations

const winningCombinations = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];


// Handle player's move

function handlePlayerMove(event) {

    const index = event.target.dataset.index;

    if (board[index] !== "" || !gameActive) {
        return;
    }

    board[index] = humanPlayer;

    event.target.textContent = humanPlayer;

    event.target.classList.add("x");


    // Check if player won

    if (checkWinner(humanPlayer)) {

        statusText.textContent = "🎉 You Win!";

        gameActive = false;

        return;
    }


    // Check draw

    if (checkDraw()) {

        statusText.textContent = "🤝 It's a Draw!";

        gameActive = false;

        return;
    }


    // AI turn

    gameActive = false;

    statusText.textContent = "AI is thinking...";

    setTimeout(aiMove, 500);
}


// AI move

function aiMove() {

    if (!gameActive && board.includes("")) {

        const emptyCells = [];

        for (let i = 0; i < board.length; i++) {

            if (board[i] === "") {
                emptyCells.push(i);
            }

        }


        // Choose a random empty cell

        const randomIndex =
            emptyCells[Math.floor(Math.random() * emptyCells.length)];


        board[randomIndex] = aiPlayer;

        cells[randomIndex].textContent = aiPlayer;

        cells[randomIndex].classList.add("o");


        // Check AI winner

        if (checkWinner(aiPlayer)) {

            statusText.textContent = "🤖 AI Wins!";

            gameActive = false;

            return;
        }


        // Check draw

        if (checkDraw()) {

            statusText.textContent = "🤝 It's a Draw!";

            gameActive = false;

            return;
        }


        gameActive = true;

        statusText.textContent = "Your Turn (X)";
    }
}


// Check winner

function checkWinner(player) {

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] === player &&
            board[b] === player &&
            board[c] === player
        ) {

            return true;
        }
    }

    return false;
}


// Check draw

function checkDraw() {

    return board.every(cell => cell !== "");
}


// Restart game

function restartGame() {

    board = ["", "", "", "", "", "", "", ""];

    gameActive = true;

    statusText.textContent = "Your Turn (X)";


    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove("x");

        cell.classList.remove("o");

    });
}


// Add click event to cells

cells.forEach(cell => {

    cell.addEventListener("click", handlePlayerMove);

});


// Restart button

restartBtn.addEventListener("click", restartGame);