const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
let currentPlayer = 'X';
let board = Array(9).fill('');
let gameOver = false;

const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

cells.forEach(cell => {
  cell.addEventListener('click', () => {
    const index = cell.dataset.index;
    if (board[index] || gameOver) return;

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    checkGame();
  });
});

function checkGame() {
  let win = winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    return board[a] === currentPlayer &&
           board[b] === currentPlayer &&
           board[c] === currentPlayer;
  });

  if (win) {
    statusText.textContent = `🎉 Player ${currentPlayer} wins!`;
    gameOver = true;
    return;
  }

  if (board.every(cell => cell)) {
    statusText.textContent = "🤝 It's a draw!";
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function resetGame() {
  board.fill('');
  cells.forEach(cell => cell.textContent = '');
  currentPlayer = 'X';
  gameOver = false;
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}
