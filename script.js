const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "🌸";
let gameActive = false;
let mode = "";

const PLAYER1 = "🌸";
const PLAYER2 = "🦋";

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", () => {
        const index = cell.dataset.index;
        handleMove(index);
    });
});

function setMode(selectedMode) {
    mode = selectedMode;
    resetGame();
    statusText.textContent = "🌸's Turn";
    gameActive = true;
}

function handleMove(index) {
    if (!gameActive || board[index] !== "") return;

    board[index] = currentPlayer;
    cells[index].textContent = currentPlayer;
    cells[index].classList.add("disabled");

    if (checkWinner()) return;
    if (checkDraw()) return;

    currentPlayer = currentPlayer === PLAYER1 ? PLAYER2 : PLAYER1;
    statusText.textContent = `${currentPlayer}'s Turn`;

    if (mode === "cpu" && currentPlayer === PLAYER2) {
        setTimeout(computerMove, 500);
    }
}

function computerMove() {
    let empty = board
        .map((v, i) => v === "" ? i : null)
        .filter(v => v !== null);

    let move = empty[Math.floor(Math.random() * empty.length)];
    handleMove(move);
}

function checkWinner() {
    for (let pattern of winPatterns) {
        if (pattern.every(i => board[i] === currentPlayer)) {
            statusText.textContent = `${currentPlayer} Wins 🎉`;
            gameActive = false;
            disableBoard();
            return true;
        }
    }
    return false;
}

function checkDraw() {
    if (!board.includes("")) {
        statusText.textContent = "It's a Draw 🤝";
        gameActive = false;
        return true;
    }
    return false;
}

function disableBoard() {
    cells.forEach(cell => cell.classList.add("disabled"));
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = PLAYER1;
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("disabled");
    });
}