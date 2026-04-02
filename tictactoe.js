const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const scoreX = document.getElementById('scoreX');
const scoreO = document.getElementById('scoreO');
const scoreDraw = document.getElementById('scoreDraw');

const WINS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let board, current, gameOver, scores = {X:0, O:0, D:0};

function init() {
  board = Array(9).fill('');
  current = 'X';
  gameOver = false;
  cells.forEach(c => { c.textContent = ''; c.className = 'cell'; });
  status.textContent = "Player X's turn";
}

function checkWin() {
  for (const [a,b,c] of WINS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return [a,b,c];
    }
  }
  return null;
}

cells.forEach(cell => {
  cell.addEventListener('click', () => {
    const i = +cell.dataset.i;
    if (gameOver || board[i]) return;

    board[i] = current;
    cell.textContent = current;
    cell.classList.add(current.toLowerCase(), 'taken');

    const win = checkWin();
    if (win) {
      win.forEach(idx => cells[idx].classList.add('win'));
      status.textContent = `Player ${current} wins!`;
      scores[current]++;
      scoreX.textContent = scores.X;
      scoreO.textContent = scores.O;
      gameOver = true;
    } else if (board.every(v => v)) {
      status.textContent = "It's a draw!";
      scores.D++;
      scoreDraw.textContent = scores.D;
      gameOver = true;
    } else {
      current = current === 'X' ? 'O' : 'X';
      status.textContent = `Player ${current}'s turn`;
    }
  });
});

document.getElementById('restart').addEventListener('click', init);

init();
