let board = Array(9).fill(null);
let currentPlayer = "X";
let playerNames = { X: "Jogador X", O: "Jogador O" };

const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");
const scoreXNameElement = document.getElementById("scoreXName");
const scoreONameElement = document.getElementById("scoreOName");

const preCadastroDiv = document.getElementById("preCadastro");
const gameAreaDiv = document.getElementById("gameArea");
const scorePanel = document.getElementById("scorePanel");

const winningCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // linhas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // colunas
  [0, 4, 8], [2, 4, 6]             // diagonais
];

let scoreX = 0;
let scoreO = 0;
let scoreDraw = 0;

function renderBoard() {
  boardElement.innerHTML = "";
  board.forEach((cell, index) => {
    const cellElement = document.createElement("div");
    cellElement.classList.add("cell");
    cellElement.textContent = cell || "";

    cellElement.tabIndex = -1;
    cellElement.setAttribute("contenteditable", "false");
    cellElement.addEventListener("keydown", e => e.preventDefault());

    // Evitar foco e piscada ao clicar
    cellElement.addEventListener("mousedown", e => e.preventDefault());

    cellElement.addEventListener("click", () => makeMove(index));
    boardElement.appendChild(cellElement);
  });
}

function makeMove(position) {
  if (board[position] || checkWin("X") || checkWin("O")) return;

  board[position] = currentPlayer;
  renderBoard();

  const winningCombo = checkWin(currentPlayer);

  if (winningCombo) {
    statusElement.textContent = `${playerNames[currentPlayer]} venceu!`;

    if (currentPlayer === "X") scoreX++;
    else scoreO++;

    updateScore();

    highlightWinningCells(winningCombo);

  } else if (isDraw()) {
    statusElement.textContent = "Empate!";
    scoreDraw++;
    updateScore();

  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusElement.textContent = `Vez do jogador: ${playerNames[currentPlayer]}.`;
  }
}

function checkWin(player) {
  for (let combo of winningCombos) {
    if (combo.every(index => board[index] === player)) {
      return combo;
    }
  }
  return null;
}

function isDraw() {
  return board.every(cell => cell !== null) &&
         !checkWin("X") && !checkWin("O");
}

function resetGame() {
  board = Array(9).fill(null);
  currentPlayer = "X";
  statusElement.textContent = `Vez do jogador: ${playerNames[currentPlayer]}.`;

  for (let cell of boardElement.children) {
    cell.classList.remove("win");
  }

  renderBoard();
}

function animateScore(element) {
  element.classList.add("score-update");
  setTimeout(() => {
    element.classList.remove("score-update");
  }, 600);
}

function updateScore() {
  const scoreXEl = document.getElementById("scoreX");
  const scoreOEl = document.getElementById("scoreO");
  const scoreDrawEl = document.getElementById("scoreDraw");

  scoreXEl.textContent = scoreX;
  scoreOEl.textContent = scoreO;
  scoreDrawEl.textContent = scoreDraw;

  scoreXNameElement.textContent = playerNames["X"];
  scoreONameElement.textContent = playerNames["O"];

  animateScore(scoreXEl);
  animateScore(scoreOEl);
  animateScore(scoreDrawEl);
}

function highlightWinningCells(combo) {
  combo.forEach(index => {
    const cell = boardElement.children[index];
    cell.classList.add("win");
  });
}

document.getElementById("startGame").addEventListener("click", () => {
  const p1 = document.getElementById("player1").value.trim();
  const p2 = document.getElementById("player2").value.trim();

  if (!p1 || !p2) {
    alert("Por favor, preencha os nomes dos dois jogadores.");
    return;
  }

  playerNames.X = p1;
  playerNames.O = p2;

  preCadastroDiv.style.display = "none";
  gameAreaDiv.style.display = "block";
  scorePanel.style.display = "block";  // MOSTRA o placar só depois do cadastro

  statusElement.textContent = `Vez do jogador: ${playerNames[currentPlayer]}.`;
  updateScore();
  renderBoard();
});

document.getElementById("reset").addEventListener("click", resetGame);

document.getElementById("resetScore").addEventListener("click", () => {
  scoreX = 0;
  scoreO = 0;
  scoreDraw = 0;
  updateScore();
});
