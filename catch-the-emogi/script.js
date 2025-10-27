const gameArea = document.getElementById("gameArea");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("startBtn");

let score = 0;
let time = 30;
let timer;
let gameRunning = false;

const emojis = ["😂", "😎", "🥳", "🤩", "😜", "🤠", "🤑", "🤪"];

function randomPosition() {
  const x = Math.random() * (gameArea.offsetWidth - 40);
  const y = Math.random() * (gameArea.offsetHeight - 40);
  return { x, y };
}

function spawnEmoji() {
  if (!gameRunning) return;
  const emoji = document.createElement("div");
  emoji.classList.add("emoji");
  emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  const { x, y } = randomPosition();
  emoji.style.left = `${x}px`;
  emoji.style.top = `${y}px`;

  emoji.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = score;
    emoji.remove();
    spawnEmoji();
  });

  gameArea.appendChild(emoji);
  setTimeout(() => emoji.remove(), 800); // emoji disappears if not clicked
}

function startGame() {
  score = 0;
  time = 30;
  scoreDisplay.textContent = 0;
  timeDisplay.textContent = 30;
  gameRunning = true;
  startBtn.disabled = true;
  gameArea.innerHTML = "";

  timer = setInterval(() => {
    time--;
    timeDisplay.textContent = time;
    if (time <= 0) endGame();
  }, 1000);

  spawnEmoji();
  const spawner = setInterval(() => spawnEmoji(), 1000);
  setTimeout(() => clearInterval(spawner), 30000);
}

function endGame() {
  clearInterval(timer);
  gameRunning = false;
  startBtn.disabled = false;
  gameArea.innerHTML = "";
  alert(`⏰ Time’s up! Your final score: ${score}`);
}

startBtn.addEventListener("click", startGame);
