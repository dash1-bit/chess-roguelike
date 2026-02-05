const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const ui = document.getElementById("ui");
const statusEl = document.getElementById("status");

const puzzles = [
  {
    id: 1,
    boardImage: "puzzle1.png",
    answers: ["Qh7+", "Nf3", "Re1", "Bb5+"],
    correctIndex: 2
  },
  {
    id: 2,
    boardImage: "puzzle2.png",
    answers: ["g3", "O-O", "Qd2", "Nd5"],
    correctIndex: 3
  },
  {
    id: 3,
    boardImage: "puzzle3.png",
    answers: ["Be6", "Qe2", "Rc1", "Bxf7+"],
    correctIndex: 2
  },
  {
    id: 4,
    boardImage: "puzzle4.png",
    answers: ["Kh1", "Qb3", "Re8", "Ng5"],
    correctIndex: 3
  },
  {
    id: 5,
    boardImage: "puzzle5.png",
    answers: ["Qd8+", "g4", "Bxh7+", "Ne5"],
    correctIndex: 2
  }
];

const state = {
  screen: "title",
  hp: 3,
  coins: 5,
  puzzleIndex: 0,
  timeLeft: 30,
  timerId: null
};

const boardImages = {};

function score() {
  return state.coins * 5 + state.hp * 10;
}

function setStatus(text) {
  statusEl.textContent = text || "";
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function startTimer() {
  stopTimer();
  state.timeLeft = 30;
  state.timerId = setInterval(() => {
    state.timeLeft -= 1;
    if (state.timeLeft <= 0) {
      stopTimer();
      resolvePuzzle(false);
    }
    render();
  }, 1000);
}

function goTo(screen) {
  state.screen = screen;
  setStatus("");
  if (screen !== "puzzle") stopTimer();
  renderButtons();
  render();
}

function startRun() {
  state.hp = 3;
  state.coins = 5;
  state.puzzleIndex = 0;
  goTo("map");
}

function startPuzzle() {
  if (state.puzzleIndex >= puzzles.length) {
    goTo("gameover");
    return;
  }
  goTo("puzzle");
  startTimer();
}

function resolvePuzzle(correct) {
  if (!correct) {
    state.hp -= 1;
  }
  state.coins += 5;
  state.puzzleIndex += 1;

  if (state.hp <= 0 || state.puzzleIndex >= puzzles.length) {
    goTo("gameover");
  } else {
    goTo("map");
  }
}

function buyHp() {
  if (state.coins < 5) {
    setStatus("Not enough coins.");
    return;
  }
  state.coins -= 5;
  state.hp += 1;
  setStatus("HP +1 purchased.");
  render();
}

function notImplemented() {
  setStatus("Not implemented (placeholder).");
}

function preloadBoards() {
  puzzles.forEach((p) => {
    if (!p.boardImage) return;
    const img = new Image();
    boardImages[p.id] = { img, ready: false, error: false, path: p.boardImage };
    img.onload = () => {
      boardImages[p.id].ready = true;
      render();
    };
    img.onerror = () => {
      boardImages[p.id].error = true;
      render();
    };
    img.src = p.boardImage;
  });
}

function renderButtons() {
  ui.innerHTML = "";

  if (state.screen === "title") {
    addButton("Play", "primary", () => startRun());
  }

  if (state.screen === "map") {
    addButton("Start Next Puzzle", "primary", () => startPuzzle());
    addButton("Shop", "", () => goTo("shop"));
  }

  if (state.screen === "puzzle") {
    const p = puzzles[state.puzzleIndex];
    p.answers.forEach((ans, idx) => {
      addButton(ans, "", () => {
        stopTimer();
        const correct = idx === p.correctIndex;
        resolvePuzzle(correct);
      });
    });
  }

  if (state.screen === "shop") {
    addButton("+1 HP (5 coins)", "primary", () => buyHp());
    addButton("+30 seconds (5 coins)", "", () => notImplemented());
    addButton("50/50 (10 coins)", "", () => notImplemented());
    addButton("Back to Map", "", () => goTo("map"));
  }

  if (state.screen === "gameover") {
    addButton("Restart", "danger", () => goTo("title"));
  }
}

function addButton(text, className, onClick) {
  const btn = document.createElement("button");
  btn.textContent = text;
  if (className) btn.classList.add(className);
  btn.onclick = onClick;
  ui.appendChild(btn);
}

function drawHeader(title) {
  ctx.fillStyle = "#1f232b";
  ctx.fillRect(0, 0, canvas.width, 80);
  ctx.fillStyle = "#f0c36a";
  ctx.font = "bold 28px Trebuchet MS";
  ctx.fillText(title, 24, 50);
}

function drawStats() {
  ctx.fillStyle = "#b9c0cc";
  ctx.font = "18px Trebuchet MS";
  ctx.fillText(`HP: ${state.hp}`, 560, 50);
  ctx.fillText(`Coins: ${state.coins}`, 660, 50);
  ctx.fillText(`Score: ${score()}`, 780, 50);
}

function drawBoardPlaceholder(x, y, size) {
  ctx.fillStyle = "#242a34";
  ctx.fillRect(x, y, size, size);

  const cell = size / 8;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const isLight = (r + c) % 2 === 0;
      ctx.fillStyle = isLight ? "#d9d9d9" : "#6b6b6b";
      ctx.fillRect(x + c * cell, y + r * cell, cell, cell);
    }
  }

  ctx.fillStyle = "#111";
  ctx.font = "16px Trebuchet MS";
  ctx.fillText("Board Image Missing", x + 90, y + size + 30);
}

function drawBoardImage(p) {
  const x = 120;
  const y = 140;
  const size = 360;

  const entry = boardImages[p.id];
  if (entry && entry.ready) {
    ctx.drawImage(entry.img, x, y, size, size);
    return;
  }

  drawBoardPlaceholder(x, y, size);

  if (entry && entry.error) {
    ctx.fillStyle = "#e06b6b";
    ctx.font = "14px Trebuchet MS";
    ctx.fillText(`Missing: ${entry.path}`, x, y - 10);
  }
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (state.screen === "title") {
    drawHeader("Chess Roguelike");
    ctx.fillStyle = "#f4f4f4";
    ctx.font = "20px Trebuchet MS";
    ctx.fillText("Solve chess puzzles, manage HP/coins.", 24, 130);
    ctx.fillStyle = "#b9c0cc";
    ctx.font = "18px Trebuchet MS";
    ctx.fillText("Click Play to begin your 5-puzzle run.", 24, 170);
  }

  if (state.screen === "map") {
    drawHeader("Map");
    drawStats();
    ctx.fillStyle = "#f4f4f4";
    ctx.font = "20px Trebuchet MS";
    ctx.fillText("Choose next: Puzzle or Shop", 24, 130);
    ctx.fillStyle = "#b9c0cc";
    ctx.font = "18px Trebuchet MS";
    ctx.fillText(`Puzzles cleared: ${state.puzzleIndex} / ${puzzles.length}`, 24, 170);
  }

  if (state.screen === "puzzle") {
    drawHeader("Puzzle");
    drawStats();
    ctx.fillStyle = "#f4f4f4";
    ctx.font = "20px Trebuchet MS";
    ctx.fillText("Pick the best move before time runs out.", 24, 130);

    const p = puzzles[state.puzzleIndex];
    drawBoardImage(p);

    ctx.fillStyle = "#f0c36a";
    ctx.font = "24px Trebuchet MS";
    ctx.fillText(`Time Left: ${state.timeLeft}s`, 540, 200);
  }

  if (state.screen === "shop") {
    drawHeader("Shop");
    drawStats();
    ctx.fillStyle = "#f4f4f4";
    ctx.font = "20px Trebuchet MS";
    ctx.fillText("Spend coins to survive.", 24, 130);
  }

  if (state.screen === "gameover") {
    drawHeader("Game Over");
    ctx.fillStyle = "#f4f4f4";
    ctx.font = "22px Trebuchet MS";
    ctx.fillText(`Final Score: ${score()}`, 24, 140);
    ctx.fillStyle = "#b9c0cc";
    ctx.font = "18px Trebuchet MS";
    ctx.fillText(`HP: ${state.hp}  |  Coins: ${state.coins}`, 24, 180);
    ctx.fillText("Click Restart to return to Title.", 24, 220);
  }
}

preloadBoards();
goTo("title");
