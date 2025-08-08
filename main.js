const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const deathScreen = document.getElementById("death-screen");
const winScreen = document.getElementById("win-screen");
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const instructions = document.getElementById("game-instructions");

let currentGame = 0;
let interval;
let keys = {};
let gameActive = false;

document.getElementById("start-button").addEventListener("click", () => {
  startScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  startGame(1);
});

function restartGame() {
  location.reload();
}

function startGame(number) {
  currentGame = number;
  keys = {};
  gameActive = true;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (number === 1) {
    instructions.textContent = "🪨 ¡Esquiva las herramientas! Usa ← y → para moverte.";
    startConstructorGame();
  } else if (number === 2) {
    instructions.textContent = "🎪 ¡No dejes que la tostada se caiga! Usa ← y → para estabilizarte.";
    startRopeGame();
  } else if (number === 3) {
    instructions.textContent = "🪂 ¡Presiona ↑ 4 veces seguidas para mantenerte en el aire! ¡No presiones ↓!";
    startGloboGame();
  }
}

function endGame(win) {
  clearInterval(interval);
  gameActive = false;
  gameScreen.classList.add("hidden");

  if (win) {
    winScreen.classList.remove("hidden");
  } else {
    deathScreen.classList.remove("hidden");
  }
}

function collision(a, b) {
  return a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y;
}

window.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});

window.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});
