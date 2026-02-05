const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const ui = document.getElementById("ui");
const statusEl = document.getElementById("status");

/* =========================
   DATA
========================= */

const puzzles = [
  { id: 1, answers: ["Qh7+", "Nf3", "Re1", "Bb5+"], correctIndex: 2 },
  { id: 2, answers: ["g3", "O-O", "Qd2", "Nd5"], correctIndex: 3 },
  { id: 3, answers: ["Be6", "Qe2", "Rc1", "Bxf7+"], correctIndex: 2 },
  { id: 4, answers: ["Kh1", "Qb3", "Re8", "Ng5"], correctIndex: 3 },
  { id: 5, answers: ["Qd8+", "g4", "Bxh7+", "Ne5"], correctIndex: 2 },
  { id: 6, answers: ["Qf7+", "Nc3", "Qe6", "Bxf7+"], correctIndex: 3 }
];

const bossPuzzles = [
  { id: "B1", answers: ["Qh4+", "Rd1", "Qe8", "Bxf7+"], correctIndex: 2 },
  { id: "B2", answers: ["Ng5", "Re2", "Qf8", "Qh7+"], correctIndex: 3 },
  { id: "B3", answers: ["Bb5+", "Kh1", "Re8", "Qd7"], correctIndex: 2 }
];

const mapNodes = [
  { id: "r0a", row: 0, col: 1, type: "P", connections: ["r1a", "r1b"] },
  { id: "r0b", row: 0, col: 3, type: "?", connections: ["r1b", "r1c"] },
  { id: "r0c", row: 0, col: 4, type: "$", connections: ["r1c"] },

  { id: "r1a", row: 1, col: 0, type: "R", connections: ["r2a"] },
  { id: "r1b", row: 1, col: 2, type: "P", connections: ["r2a", "r2b"] },
  { id: "r1c", row: 1, col: 4, type: "P", connections: ["r2b"] },

  { id: "r2a", row: 2, col: 1, type: "$", connections: ["r3a", "r3b"] },
  { id: "r2b", row: 2, col: 3, type: "?", connections: ["r3b", "r3c"] },

  { id: "r3a", row: 3, col: 0, type: "P", connections: ["boss"] },
  { id: "r3b", row: 3, col: 2, type: "R", connections: ["boss"] },
  { id: "r3c", row: 3, col: 4, type: "P", connections: ["boss"] },

  { id: "boss", row: 4, col: 2, type: "B", connections: [] }
];

const nodeById = {};
mapNodes.forEach((n) => (nodeById[n.id] = n));

const mysteryOrder = mapNodes.filter((n) => n.type === "?").map((n) => n.id);

const fakePlayers = [
  { name: "GM_Rook", score: 320 },
  { name: "BlitzKing", score: 280 },
  { name: "QueenGambit", score: 260 },
  { name: "KnightRush", score: 240 },
  { name: "EndgamePro", score: 220 },
  { name: "Fianchetto", score: 200 },
  { name: "MateIn2", score: 180 },
  { name: "PawnStorm", score: 160 }
];

/* =========================
   STATE
========================= */

const state = {
  screen: "title",
  hp: 3,
  maxHp: 5,
  coins: 5,
  currentRow: 0,
  currentNodeId: null,
  visited: [],
  puzzleIndex: 0,
  bossIndex: 0,
  puzzleMode: "normal",
  currentPuzzle: null,
  timeLeft: 30,
  timerId: null,
  feedback: "",
  feedbackTimer: null,
  delayTimer: null,
  inputLocked: false,
  nextTimeBonus: 0,
  fiftyFifty: false,
  activeFiftyFifty: false,
  bossDefeated: false,
  finalScore: 0,
  leaderboard: null
};

/* =========================
   HELPERS
========================= */

function setStatus(text) {
  statusEl.textContent = text || "";
}

function clearTimers() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
  if (state.feedbackTimer) {
    clearTimeout(state.feedbackTimer);
    state.feedbackTimer = null;
  }
  if (state.delayTimer) {
    clearTimeout(state.delayTimer);
    state.delayTimer = null;
  }
}

function setScreen(screen) {
  if (screen !== "puzzle") {
    clearTimers();
  }
  state.screen = screen;
  setStatus("");
  renderButtons();
  render();
}

function resetRun() {
  clearTimers();
  state.hp = 3;
  state.coins = 5;
  state.currentRow = 0;
  state.currentNodeId = null;
  state.visited = [];
  state.puzzleIndex = 0;
  state.bossIndex = 0;
  state.puzzleMode = "normal";
  state.currentPuzzle = null;
  state.timeLeft = 30;
  state.feedback = "";
  state.inputLocked = false;
  state.nextTimeBonus = 0;
  state.fiftyFifty = false;
  state.activeFiftyFifty = false;
  state.bossDefeated = false;
  state.finalScore = 0;
  state.leaderboard = null;
}

function score() {
  const bossBonus = state.bossDefeated ? 50 : 0;
  return state.coins * 5 + state.hp * 10 + bossBonus;
}

function consumeTimeBonus() {
  const bonus = state.nextTimeBonus;
  state.nextTimeBonus = 0;
  return bonus;
}

function consumeFiftyFifty() {
  const active = state.fiftyFifty;
  state.fiftyFifty = false;
  return active;
}

function startTimer(seconds) {
  clearTimers();
  state.timeLeft = seconds;
  state.timerId = setInterval(() => {
    state.timeLeft -= 1;
    if (state.timeLeft <= 0) {
      handleAnswer(false);
    }
    render();
  }, 1000);
}

function getAvailableNodes() {
  if (state.currentRow === 0) {
    return mapNodes.filter((n) => n.row === 0);
  }
  if (!state.currentNodeId) return [];
  const prev = nodeById[state.currentNodeId];
  return prev.connections.map((id) => nodeById[id]);
}

/* =========================
   GAME FLOW
========================= */

function startRun() {
  resetRun();
  setScreen("map");
}

function selectNode(nodeId) {
  const node = nodeById[nodeId];
  state.currentNodeId = nodeId;
  state.visited.push(nodeId);
  state.currentRow = node.row + 1;

  if (node.type === "P") startNormalPuzzle();
  if (node.type === "$") setScreen("shop");
  if (node.type === "R") startRest();
  if (node.type === "?") startMystery(nodeId);
  if (node.type === "B") setScreen("bossIntro");
}

function startNormalPuzzle() {
  const puzzle = puzzles[state.puzzleIndex % puzzles.length];
  state.puzzleMode = "normal";
  state.currentPuzzle = puzzle;
  state.activeFiftyFifty = consumeFiftyFifty();
  state.feedback = "";
  state.inputLocked = false;

  const baseTime = 30;
  const timeLimit = baseTime + consumeTimeBonus();
  setScreen("puzzle");
  startTimer(timeLimit);
}

function startBossSequence() {
  state.bossIndex = 0;
  state.puzzleMode = "boss";
  startBossPuzzle();
}

function startBossPuzzle() {
  const puzzle = bossPuzzles[state.bossIndex];
  state.puzzleMode = "boss";
  state.currentPuzzle = puzzle;
  state.activeFiftyFifty = consumeFiftyFifty();
  state.feedback = "";
  state.inputLocked = false;

  const baseTime = 15;
  const timeLimit = baseTime + consumeTimeBonus();
  setScreen("puzzle");
  startTimer(timeLimit);
}

function handleAnswer(isCorrect) {
  if (state.inputLocked) return;
  state.inputLocked = true;

  clearTimers();

  if (!isCorrect) {
    state.hp -= 1;
    state.feedback = "Wrong! -1 HP";
  } else {
    state.feedback = "Correct!";
  }

  renderButtons();
  render();

  state.feedbackTimer = setTimeout(() => {
    state.feedback = "";
    state.coins += 5;

    if (state.hp <= 0) {
      endRun(false);
      return;
    }

    if (state.puzzleMode === "normal") {
      state.puzzleIndex += 1;
      setScreen("map");
    } else {
      state.bossIndex += 1;
      if (state.bossIndex < bossPuzzles.length) {
        startBossPuzzle();
      } else {
        endRun(true);
      }
    }
  }, 800);
}

function startRest() {
  setScreen("rest");
  const before = state.hp;
  state.hp = Math.min(state.maxHp, state.hp + 1);

  if (state.hp > before) {
    setStatus("Rested. +1 HP.");
  } else {
    setStatus("Rested, but already at max HP.");
  }

  state.delayTimer = setTimeout(() => {
    setScreen("map");
  }, 1000);
}

function startMystery(nodeId) {
  setScreen("mystery");
  const idx = mysteryOrder.indexOf(nodeId);
  const isA = idx % 2 === 0;

  if (isA) {
    state.coins += 8;
    setStatus("Found coins! +8 Coins.");
  } else {
    state.hp -= 1;
    state.coins += 3;
    setStatus("Trap! -1 HP, +3 Coins.");
  }

  state.delayTimer = setTimeout(() => {
    if (state.hp <= 0) {
      endRun(false);
    } else {
      setScreen("map");
    }
  }, 1000);
}

function endRun(victory) {
  state.bossDefeated = victory;
  state.finalScore = score();
  state.leaderboard = buildLeaderboard(state.finalScore);
  setScreen("final");
}

/* =========================
   SHOP
========================= */

function buyHp() {
  if (state.coins < 5) return setStatus("Not enough coins.");
  if (state.hp >= state.maxHp) return setStatus("HP already full.");
  state.coins -= 5;
  state.hp += 1;
  setStatus("Purchased! +1 HP.");
  render();
  renderButtons();
}

function buyTimeBonus() {
  if (state.coins < 5) return setStatus("Not enough coins.");
  state.coins -= 5;
  state.nextTimeBonus += 30;
  setStatus("Purchased! Next puzzle +30s.");
  render();
  renderButtons();
}

function buyFiftyFifty() {
  if (state.coins < 10) return setStatus("Not enough coins.");
  if (state.fiftyFifty) return setStatus("50/50 already ready.");
  state.coins -= 10;
  state.fiftyFifty = true;
  setStatus("Purchased! 50/50 ready.");
  render();
  renderButtons();
}

/* =========================
   LEADERBOARD
========================= */

function buildLeaderboard(playerScore) {
  const entries = fakePlayers.map((p) => ({
    name: p.name,
    score: p.score,
    isPlayer: false
  }));

  entries.push({ name: "You", score: playerScore, isPlayer: true });

  entries.sort((a, b) => b.score - a.score);
  entries.forEach((e, i) => (e.rank = i + 1));

  const playerIndex = entries.findIndex((e) => e.isPlayer);
  const playerRank = playerIndex + 1;

  let start = 0;
  if (playerRank > 5) {
    start = Math.max(0, playerRank - 4);
  }
  let end = Math.min(entries.length, start + 5);
  if (end - start < 5) {
    start = Math.max(0, end - 5);
  }

  return {
    rank: playerRank,
    view: entries.slice(start, end)
  };
}

/* =========================
   UI BUTTONS
========================= */

function renderButtons() {
  ui.innerHTML = "";

  if (state.screen === "title") {
    addButton("Start Run", "primary", () => startRun());
  }

  if (state.screen === "map") {
    const available = getAvailableNodes();
    available.forEach((node) => {
      const label = `${typeName(node.type)} (Lane ${node.col + 1})`;
      addButton(label, "primary", () => selectNode(node.id));
    });
  }

  if (state.screen === "puzzle") {
    const p = state.currentPuzzle;
    p.answers.forEach((ans, idx) => {
      const disabled = state.inputLocked || (state.activeFiftyFifty && idx < 2);
      addButton(ans, "", () => handleAnswer(idx === p.correctIndex), disabled);
    });
  }

  if (state.screen === "shop") {
    addButton("+1 HP (5)", "primary", () => buyHp(), state.coins < 5 || state.hp >= state.maxHp);
    addButton("+30s Next Puzzle (5)", "", () => buyTimeBonus(), state.coins < 5);
    addButton("50/50 Next Puzzle (10)", "", () => buyFiftyFifty(), state.coins < 10 || state.fiftyFifty);
    addButton("Back to Map", "", () => setScreen("map"));
  }

  if (state.screen === "bossIntro") {
    addButton("Begin Boss", "danger", () => startBossSequence());
  }

  if (state.screen === "final") {
    addButton("Restart Run", "primary", () => setScreen("title"));
  }
}

function addButton(text, className, onClick, disabled = false) {
  const btn = document.createElement("button");
  btn.textContent = text;
  if (className) btn.classList.add(className);
  if (disabled) {
    btn.disabled = true;
    btn.classList.add("disabled");
  }
  btn.onclick = onClick;
  ui.appendChild(btn);
}

/* =========================
   RENDERING
========================= */

const typeColors = {
  P: "#4db1ff",
  "$": "#f0c36a",
  R: "#7fe08a",
  "?": "#c88bff",
  B: "#ff6b6b"
};

function typeName(type) {
  if (type === "P") return "Puzzle";
  if (type === "$") return "Shop";
  if (type === "R") return "Rest";
  if (type === "?") return "Mystery";
  if (type === "B") return "Boss";
  return "Unknown";
}

function drawHeader(title) {
  ctx.fillStyle = "#1f232b";
  ctx.fillRect(0, 0, canvas.width, 70);
  ctx.fillStyle = "#f0c36a";
  ctx.font = "bold 26px Trebuchet MS";
  ctx.fillText(title, 24, 45);
}

function drawStats() {
  ctx.fillStyle = "#c1c7d3";
  ctx.font = "18px Trebuchet MS";
  ctx.fillText(`HP: ${state.hp}`, 640, 40);
  ctx.fillText(`Coins: ${state.coins}`, 740, 40);

  let buffText = [];
  if (state.nextTimeBonus > 0) buffText.push("Next +30s");
  if (state.fiftyFifty) buffText.push("50/50 Ready");
  if (buffText.length > 0) {
    ctx.fillStyle = "#9fb3d1";
    ctx.font = "14px Trebuchet MS";
    ctx.fillText(buffText.join("  |  "), 24, 95);
  }
}

function drawBoard() {
  const x = 120;
  const y = 170;
  const size = 360;
  const cell = size / 8;

  ctx.fillStyle = "#242a34";
  ctx.fillRect(x, y, size, size);

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const isLight = (r + c) % 2 === 0;
      ctx.fillStyle = isLight ? "#d9d9d9" : "#6b6b6b";
      ctx.fillRect(x + c * cell, y + r * cell, cell, cell);
    }
  }

  ctx.fillStyle = "#111";
  ctx.font = "16px Trebuchet MS";
  const label = state.puzzleMode === "boss" ? "Boss Puzzle" : "Puzzle";
  ctx.fillText(label, x + 10, y + size + 28);
}

function drawMap() {
  const mapArea = { x: 80, y: 150, width: 740, height: 320 };
  const rows = 5;
  const cols = 5;
  const rowGap = mapArea.height / (rows - 1);
  const colGap = mapArea.width / (cols - 1);

  const pos = (node) => ({
    x: mapArea.x + node.col * colGap,
    y: mapArea.y + node.row * rowGap
  });

  ctx.strokeStyle = "#3a4150";
  ctx.lineWidth = 3;
  mapNodes.forEach((n) => {
    n.connections.forEach((id) => {
      const to = nodeById[id];
      const a = pos(n);
      const b = pos(to);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });
  });

  const availableIds = new Set(getAvailableNodes().map((n) => n.id));

  mapNodes.forEach((n) => {
    const p = pos(n);
    const color = typeColors[n.type] || "#fff";
    const visited = state.visited.includes(n.id);
    const available = availableIds.has(n.id);

    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.arc(p.x, p.y, 16, 0, Math.PI * 2);
    ctx.fill();

    if (visited) {
      ctx.strokeStyle = "#1b1d24";
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    if (available) {
      ctx.strokeStyle = "#f0c36a";
      ctx.lineWidth = 4;
      ctx.stroke();
    }

    ctx.fillStyle = "#111";
    ctx.font = "14px Trebuchet MS";
    ctx.fillText(n.type, p.x - 4, p.y + 5);
  });
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (state.screen === "title") {
    drawHeader("Chess Roguelike v2");
    ctx.fillStyle = "#f2f2f2";
    ctx.font = "20px Trebuchet MS";
    ctx.fillText("Pick a path. Solve puzzles. Buy upgrades.", 24, 130);
    ctx.fillStyle = "#c1c7d3";
    ctx.font = "18px Trebuchet MS";
    ctx.fillText("Reach the boss and survive the final streak.", 24, 165);
  }

  if (state.screen === "map") {
    drawHeader("Map");
    drawStats();
    ctx.fillStyle = "#f2f2f2";
    ctx.font = "20px Trebuchet MS";
    ctx.fillText("Choose your next node.", 24, 130);
    drawMap();
  }

  if (state.screen === "puzzle") {
    const header = state.puzzleMode === "boss" ? "Boss Puzzle" : "Puzzle";
    drawHeader(header);
    drawStats();

    ctx.fillStyle = "#f2f2f2";
    ctx.font = "20px Trebuchet MS";
    ctx.fillText("Pick the best move before time runs out.", 24, 130);

    drawBoard();

    ctx.fillStyle = "#f0c36a";
    ctx.font = "24px Trebuchet MS";
    ctx.fillText(`Time Left: ${state.timeLeft}s`, 560, 210);

    if (state.activeFiftyFifty) {
      ctx.fillStyle = "#9fb3d1";
      ctx.font = "16px Trebuchet MS";
      ctx.fillText("50/50 Active (first two disabled)", 520, 250);
    }

    if (state.feedback) {
      ctx.fillStyle = state.feedback.includes("Wrong") ? "#ff6b6b" : "#7fe08a";
      ctx.font = "24px Trebuchet MS";
      ctx.fillText(state.feedback, 520, 300);
    }
  }

  if (state.screen === "shop") {
    drawHeader("Shop");
    drawStats();
    ctx.fillStyle = "#f2f2f2";
    ctx.font = "20px Trebuchet MS";
    ctx.fillText("Spend coins to survive.", 24, 130);
  }

  if (state.screen === "rest") {
    drawHeader("Rest");
    drawStats();
    ctx.fillStyle = "#f2f2f2";
    ctx.font = "20px Trebuchet MS";
    ctx.fillText("Catching your breath...", 24, 130);
  }

  if (state.screen === "mystery") {
    drawHeader("Mystery");
    drawStats();
    ctx.fillStyle = "#f2f2f2";
    ctx.font = "20px Trebuchet MS";
    ctx.fillText("A strange room awaits...", 24, 130);
  }

  if (state.screen === "bossIntro") {
    drawHeader("Boss");
    drawStats();
    ctx.fillStyle = "#f2f2f2";
    ctx.font = "22px Trebuchet MS";
    ctx.fillText("Magnus is waiting...", 24, 140);
    ctx.fillStyle = "#c1c7d3";
    ctx.font = "18px Trebuchet MS";
    ctx.fillText("3 puzzles. 15 seconds each.", 24, 175);
  }

  if (state.screen === "final") {
    const title = state.bossDefeated ? "Victory" : "Game Over";
    drawHeader(title);

    ctx.fillStyle = "#f2f2f2";
    ctx.font = "22px Trebuchet MS";
    ctx.fillText(`Final Score: ${state.finalScore}`, 24, 130);

    ctx.fillStyle = "#c1c7d3";
    ctx.font = "18px Trebuchet MS";
    ctx.fillText(`Your Rank: #${state.leaderboard.rank}`, 24, 160);

    ctx.fillStyle = "#f0c36a";
    ctx.font = "18px Trebuchet MS";
    ctx.fillText("Leaderboard", 24, 205);

    const startY = 235;
    state.leaderboard.view.forEach((e, i) => {
      const y = startY + i * 28;
      ctx.fillStyle = e.isPlayer ? "#7fe08a" : "#f2f2f2";
      ctx.font = e.isPlayer ? "bold 18px Trebuchet MS" : "18px Trebuchet MS";
      ctx.fillText(`${e.rank}. ${e.name} - ${e.score}`, 24, y);
    });
  }
}

setScreen("title");
