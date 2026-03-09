const grid = document.getElementById("grid");
const timeEl = document.getElementById("time");
const scoreEl = document.getElementById("score");

let score = 0;
let timeLeft = 30;
let molePosition = -1;
let gameInterval, moleInterval;

function createGrid() {
  grid.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const box = document.createElement("div");
    box.classList.add("box");
    box.addEventListener("click", () => hitMole(i));
    grid.appendChild(box);
  }
}

function startGame() {
  score = 0;
  timeLeft = 30;
  updateScore();
  timeEl.textContent = timeLeft;

  createGrid();

  if (gameInterval) clearInterval(gameInterval);
  if (moleInterval) clearInterval(moleInterval);

  gameInterval = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if (timeLeft === 0) {
      clearInterval(gameInterval);
      clearInterval(moleInterval);
      alert("⏰ Time's up! Your score: " + score);
    }
  }, 1000);

  moleInterval = setInterval(showMole, 700);
}

function showMole() {
  const boxes = document.querySelectorAll(".box");
  boxes.forEach(box => {
    box.textContent = "";
    box.classList.remove("active");
  });

  molePosition = Math.floor(Math.random() * boxes.length);
  boxes[molePosition].textContent = "😈";
  boxes[molePosition].classList.add("active");
}

function hitMole(index) {
  if (index === molePosition) {
    score++;
    updateScore();
    molePosition = -1;
  }
}

function updateScore() {
  scoreEl.textContent = score;
}

startGame(); // start by default
