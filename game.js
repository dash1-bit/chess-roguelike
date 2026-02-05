const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const ui = document.getElementById("ui");
const statusEl = document.getElementById("status");

/* =========================
   TRANSLATIONS
========================= */

const STRINGS = {
  en: {
    langTitle: "Choose your language",
    langSubtitle: "You can change it later on the title screen.",
    titleName: "Chess Roguelike v2",
    titleLine1: "Pick a path. Solve puzzles. Buy upgrades.",
    titleLine2: "Reach the boss and survive the final streak.",
    startRun: "Start Run",
    changeLanguage: "Change Language",
    mapTitle: "Map",
    mapPrompt: "Choose your next challenge.",
    puzzleTitle: "Puzzle",
    bossPuzzleTitle: "Boss Puzzle",
    puzzlePrompt: "Pick the best move before time runs out.",
    timeLeft: "Time Left",
    fiftyActive: "50/50 Active (first two disabled)",
    correct: "Correct!",
    wrong: "Wrong! -1 HP",
    shopTitle: "Shop",
    shopPrompt: "Spend coins to survive.",
    hpButton: "+1 HP (5)",
    timeButton: "+30s Next Puzzle (5)",
    fiftyButton: "50/50 Next Puzzle (10)",
    backToMap: "Back to Map",
    notEnoughCoins: "Not enough coins.",
    hpFull: "HP already full.",
    purchasedHp: "Purchased! +1 HP.",
    purchasedTime: "Purchased! Next puzzle +30s.",
    purchasedFifty: "Purchased! 50/50 ready.",
    restTitle: "Rest",
    mysteryTitle: "Mystery",
    restMsg: "Rested. +1 HP.",
    restFull: "Rested, but already at max HP.",
    foundCoins: "Found coins! +8 Coins.",
    trap: "Trap! -1 HP, +3 Coins.",
    resolving: "Resolving...",
    continue: "Continue",
    continueHint: "Click Continue to return to the map.",
    bossTitle: "Boss",
    bossIntro1: "Magnus is waiting...",
    bossIntro2: "3 puzzles. 15 seconds each.",
    beginBoss: "Begin Boss",
    victory: "Victory",
    gameOver: "Game Over",
    finalScore: "Final Score",
    yourRank: "Your Rank",
    leaderboard: "Leaderboard",
    restartRun: "Restart Run",
    buffTime: "Next +30s",
    buffFifty: "50/50 Ready",
    boardMissing: "Board Image Missing",
    missing: "Missing",
    randomPath: "Random Path",
    startLabel: "START",
    youLabel: "YOU",
    startLetter: "S",
    hpLabel: "HP",
    coinsLabel: "Coins",
    res1: "Best: Qh2+ — improve and build pressure.",
    res2: "Best: Nxf8+ — central jump with tactics.",
    res3: "Best: Qg8+ — control the open file.",
    res4: "Best: Bd8+ — attack continues.",
    res5: "Best: Rg5 — classic sacrifice.",
    res6: "Best: Qd5+ — tactical shot.",
    bossRes1: "Best: Kb8 — decisive attack.",
    bossRes2: "Best: Qf6+ — forcing line.",
    bossRes3: "Best: Qg8+ — winning tactic."
  },
  es: {
    langTitle: "Elige tu idioma",
    langSubtitle: "Puedes cambiarlo luego en la pantalla de inicio.",
    titleName: "Chess Roguelike v2",
    titleLine1: "Elige un camino. Resuelve puzzles. Compra mejoras.",
    titleLine2: "Llega al jefe y sobrevive la racha final.",
    startRun: "Iniciar partida",
    changeLanguage: "Cambiar idioma",
    mapTitle: "Mapa",
    mapPrompt: "Elige tu próximo desafío.",
    puzzleTitle: "Puzzle",
    bossPuzzleTitle: "Puzzle del jefe",
    puzzlePrompt: "Elige la mejor jugada antes de que se acabe el tiempo.",
    timeLeft: "Tiempo restante",
    fiftyActive: "50/50 activo (las dos primeras deshabilitadas)",
    correct: "¡Correcto!",
    wrong: "¡Incorrecto! -1 HP",
    shopTitle: "Tienda",
    shopPrompt: "Gasta monedas para sobrevivir.",
    hpButton: "+1 HP (5)",
    timeButton: "+30s próximo puzzle (5)",
    fiftyButton: "50/50 próximo puzzle (10)",
    backToMap: "Volver al mapa",
    notEnoughCoins: "No tienes suficientes monedas.",
    hpFull: "HP ya está lleno.",
    purchasedHp: "¡Comprado! +1 HP.",
    purchasedTime: "¡Comprado! Próximo puzzle +30s.",
    purchasedFifty: "¡Comprado! 50/50 listo.",
    restTitle: "Descanso",
    mysteryTitle: "Misterio",
    restMsg: "Descansaste. +1 HP.",
    restFull: "Descansaste, pero el HP ya está al máximo.",
    foundCoins: "¡Monedas encontradas! +8 monedas.",
    trap: "¡Trampa! -1 HP, +3 monedas.",
    resolving: "Resolviendo...",
    continue: "Continuar",
    continueHint: "Haz clic en Continuar para volver al mapa.",
    bossTitle: "Jefe",
    bossIntro1: "Magnus te espera...",
    bossIntro2: "3 puzzles. 15 segundos cada uno.",
    beginBoss: "Iniciar jefe",
    victory: "Victoria",
    gameOver: "Fin del juego",
    finalScore: "Puntuación final",
    yourRank: "Tu puesto",
    leaderboard: "Tabla de posiciones",
    restartRun: "Reiniciar partida",
    buffTime: "Próximo +30s",
    buffFifty: "50/50 listo",
    boardMissing: "Falta la imagen del tablero",
    missing: "Falta",
    randomPath: "Ruta aleatoria",
    startLabel: "INICIO",
    youLabel: "TÚ",
    startLetter: "I",
    hpLabel: "HP",
    coinsLabel: "Monedas",
    res1: "Mejor: Qh2+ — mejora y crea presión.",
    res2: "Mejor: Nxf8+ — salto central con táctica.",
    res3: "Mejor: Qg8+ — controla la columna abierta.",
    res4: "Mejor: Bd8+ — el ataque continúa.",
    res5: "Mejor: Rg5 — sacrificio clásico.",
    res6: "Mejor: Qd5+ — golpe táctico.",
    bossRes1: "Mejor: Kb8 — ataque decisivo.",
    bossRes2: "Mejor: Qf6+ — línea forzada.",
    bossRes3: "Mejor: Qg8+ — táctica ganadora."
  },
  sr: {
    langTitle: "Izaberite jezik",
    langSubtitle: "Kasnije ga možete promeniti na početnom ekranu.",
    titleName: "Chess Roguelike v2",
    titleLine1: "Izaberi put. Rešavaj zagonetke. Kupi nadogradnje.",
    titleLine2: "Stigni do bosa i preživi završni niz.",
    startRun: "Započni rundu",
    changeLanguage: "Promeni jezik",
    mapTitle: "Mapa",
    mapPrompt: "Izaberi sledeći izazov.",
    puzzleTitle: "Zagonetka",
    bossPuzzleTitle: "Zagonetka bosa",
    puzzlePrompt: "Izaberi najbolji potez pre isteka vremena.",
    timeLeft: "Preostalo vreme",
    fiftyActive: "50/50 aktivan (prve dve su onemogućene)",
    correct: "Tačno!",
    wrong: "Netačno! -1 HP",
    shopTitle: "Prodavnica",
    shopPrompt: "Troši novčiće da preživiš.",
    hpButton: "+1 HP (5)",
    timeButton: "+30s sledeća zagonetka (5)",
    fiftyButton: "50/50 sledeća zagonetka (10)",
    backToMap: "Nazad na mapu",
    notEnoughCoins: "Nema dovoljno novčića.",
    hpFull: "HP je već pun.",
    purchasedHp: "Kupljeno! +1 HP.",
    purchasedTime: "Kupljeno! Sledeća zagonetka +30s.",
    purchasedFifty: "Kupljeno! 50/50 spreman.",
    restTitle: "Odmor",
    mysteryTitle: "Misterija",
    restMsg: "Odmorio si se. +1 HP.",
    restFull: "Odmorio si se, ali HP je već maksimum.",
    foundCoins: "Nađeni novčići! +8 novčića.",
    trap: "Zamka! -1 HP, +3 novčića.",
    resolving: "Rešava se...",
    continue: "Nastavi",
    continueHint: "Klikni Nastavi da se vratiš na mapu.",
    bossTitle: "Bos",
    bossIntro1: "Magnus te čeka...",
    bossIntro2: "3 zagonetke. 15 sekundi svaka.",
    beginBoss: "Započni bosa",
    victory: "Pobeda",
    gameOver: "Kraj igre",
    finalScore: "Konačni rezultat",
    yourRank: "Tvoj rang",
    leaderboard: "Tabela rezultata",
    restartRun: "Pokreni ponovo",
    buffTime: "Sledeća +30s",
    buffFifty: "50/50 spreman",
    boardMissing: "Nedostaje slika table",
    missing: "Nedostaje",
    randomPath: "Nasumični put",
    startLabel: "POČETAK",
    youLabel: "TI",
    startLetter: "P",
    hpLabel: "HP",
    coinsLabel: "Novčići",
    res1: "Najbolje: Qh2+ — poboljšaj i pojačaj pritisak.",
    res2: "Najbolje: Nxf8+ — skok u centar sa taktikom.",
    res3: "Najbolje: Qg8+ — kontrola otvorene linije.",
    res4: "Najbolje: Bd8+ — napad se nastavlja.",
    res5: "Najbolje: Rg5 — klasična žrtva.",
    res6: "Najbolje: Qd5+ — taktički udarac.",
    bossRes1: "Najbolje: Kb8 — odlučujući napad.",
    bossRes2: "Najbolje: Qf6+ — forsirana linija.",
    bossRes3: "Najbolje: Qg8+ — dobitna taktika."
  }
};

const LANGUAGE_LABELS = {
  en: "English",
  sr: "Srpski",
  es: "Español"
};

const RANDOM_TOOLTIP = "Random Path! Let luck choose your next challenge.";

/* =========================
   DATA
========================= */

const puzzles = [
  { id: 1, boardImage: "images/puzzle1.png", answers: ["Qh1+", "Qh2+", "Qxg5", "Rxf2"], correctIndex: 1, resolutionKey: "res1" },
  { id: 2, boardImage: "images/puzzle2.png", answers: ["Qxf8", "Bxh6", "Nxf8+", "h3"], correctIndex: 2, resolutionKey: "res2" },
  { id: 3, boardImage: "images/puzzle3.png", answers: ["Nf5", "Ng8", "Qg8+", "Ng4"], correctIndex: 2, resolutionKey: "res3" },
  { id: 4, boardImage: "images/puzzle4.png", answers: ["Ng2+", "Rf5", "Bd8+", "Nf5+"], correctIndex: 2, resolutionKey: "res4" },
  { id: 5, boardImage: "images/puzzle5.png", answers: ["R2a4", "Rg5", "Rxf2+", "gxf6"], correctIndex: 1, resolutionKey: "res5" },
  { id: 6, boardImage: "images/puzzle6.png", answers: ["Qxf2", "Rg1+", "Qd5+", "Rg6"], correctIndex: 2, resolutionKey: "res6" }
];

const bossPuzzles = [
  { id: "B1", boardImage: "images/boss1.png", answers: ["g3", "Kb8", "Kd7", "Kd8"], correctIndex: 1, resolutionKey: "bossRes1" },
  { id: "B2", boardImage: "images/boss2.png", answers: ["Qxd1", "Qe7+", "Qf6+", "Qe5+"], correctIndex: 2, resolutionKey: "bossRes2" },
  { id: "B3", boardImage: "images/boss3.png", answers: ["Nf5", "Ng8", "Qg8+", "Ng4"], correctIndex: 2, resolutionKey: "bossRes3" }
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

const boardImages = {};

const MAP = {
  area: { x: 80, y: 140, width: 740, height: 360 },
  rows: 6,
  cols: 5,
  maxRow: 4,
  startCol: 2
};

/* =========================
   STATE
========================= */

const state = {
  screen: "language",
  language: "en",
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
  lastResolution: "",
  feedbackTimer: null,
  delayTimer: null,
  inputLocked: false,
  nextTimeBonus: 0,
  fiftyFifty: false,
  activeFiftyFifty: false,
  bossDefeated: false,
  finalScore: 0,
  leaderboard: null,
  eventMessage: "",
  canProceed: false,
  animTime: 0,
  randomSeed: 7
};

/* =========================
   HELPERS
========================= */

function t(key) {
  return (STRINGS[state.language] && STRINGS[state.language][key]) || STRINGS.en[key] || key;
}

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

  if (screen !== "rest" && screen !== "mystery") {
    state.eventMessage = "";
    state.canProceed = false;
  }
  if (screen !== "puzzle") {
    state.lastResolution = "";
  }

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
  state.lastResolution = "";
  state.inputLocked = false;
  state.nextTimeBonus = 0;
  state.fiftyFifty = false;
  state.activeFiftyFifty = false;
  state.bossDefeated = false;
  state.finalScore = 0;
  state.leaderboard = null;
  state.eventMessage = "";
  state.canProceed = false;
  state.randomSeed = 7;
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

function setLanguage(lang) {
  state.language = lang;
  setScreen("title");
}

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
  state.lastResolution = "";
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
  state.lastResolution = "";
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

  state.lastResolution = state.currentPuzzle?.resolutionKey ? t(state.currentPuzzle.resolutionKey) : "";

  if (!isCorrect) {
    state.hp -= 1;
    state.feedback = t("wrong");
  } else {
    state.feedback = t("correct");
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

function beginEventDelay() {
  state.canProceed = false;
  state.delayTimer = setTimeout(() => {
    state.canProceed = true;
    renderButtons();
    render();
  }, 1000);
}

function startRest() {
  const before = state.hp;
  state.hp = Math.min(state.maxHp, state.hp + 1);

  if (state.hp > before) {
    state.eventMessage = t("restMsg");
  } else {
    state.eventMessage = t("restFull");
  }

  setScreen("rest");
  beginEventDelay();
}

function startMystery(nodeId) {
  const idx = mysteryOrder.indexOf(nodeId);
  const isA = idx % 2 === 0;

  if (isA) {
    state.coins += 8;
    state.eventMessage = t("foundCoins");
  } else {
    state.hp -= 1;
    state.coins += 3;
    state.eventMessage = t("trap");
  }

  setScreen("mystery");
  beginEventDelay();
}

function proceedAfterEvent() {
  if (!state.canProceed) return;
  if (state.screen === "mystery" && state.hp <= 0) {
    endRun(false);
  } else {
    setScreen("map");
  }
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
  if (state.coins < 5) return setStatus(t("notEnoughCoins"));
  if (state.hp >= state.maxHp) return setStatus(t("hpFull"));
  state.coins -= 5;
  state.hp += 1;
  setStatus(t("purchasedHp"));
  render();
  renderButtons();
}

function buyTimeBonus() {
  if (state.coins < 5) return setStatus(t("notEnoughCoins"));
  state.coins -= 5;
  state.nextTimeBonus += 30;
  setStatus(t("purchasedTime"));
  render();
  renderButtons();
}

function buyFiftyFifty() {
  if (state.coins < 10) return setStatus(t("notEnoughCoins"));
  if (state.fiftyFifty) return setStatus(t("purchasedFifty"));
  state.coins -= 10;
  state.fiftyFifty = true;
  setStatus(t("purchasedFifty"));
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

  if (state.screen === "language") {
    addButton(LANGUAGE_LABELS.en, "primary", () => setLanguage("en"));
    addButton(LANGUAGE_LABELS.sr, "", () => setLanguage("sr"));
    addButton(LANGUAGE_LABELS.es, "", () => setLanguage("es"));
  }

  if (state.screen === "title") {
    addButton(t("startRun"), "primary", () => startRun());
    addButton(t("changeLanguage"), "", () => setScreen("language"));
  }

  if (state.screen === "map") {
    addButton(t("randomPath"), "primary", () => chooseRandomPath(), false, RANDOM_TOOLTIP);
  }

  if (state.screen === "puzzle") {
    const p = state.currentPuzzle;
    p.answers.forEach((ans, idx) => {
      const disabled = state.inputLocked || (state.activeFiftyFifty && (idx === 0 || idx === 3));
      addButton(ans, "", () => handleAnswer(idx === p.correctIndex), disabled);
    });
  }

  if (state.screen === "shop") {
    addButton(t("hpButton"), "primary", () => buyHp(), state.coins < 5 || state.hp >= state.maxHp);
    addButton(t("timeButton"), "", () => buyTimeBonus(), state.coins < 5);
    addButton(t("fiftyButton"), "", () => buyFiftyFifty(), state.coins < 10 || state.fiftyFifty);
    addButton(t("backToMap"), "", () => setScreen("map"));
  }

  if (state.screen === "rest" || state.screen === "mystery") {
    addButton(t("continue"), "primary", () => proceedAfterEvent(), !state.canProceed);
  }

  if (state.screen === "bossIntro") {
    addButton(t("beginBoss"), "danger", () => startBossSequence());
  }

  if (state.screen === "final") {
    addButton(t("restartRun"), "primary", () => setScreen("title"));
  }
}

function addButton(text, className, onClick, disabled = false, title = "") {
  const btn = document.createElement("button");
  btn.textContent = text;
  if (className) btn.classList.add(className);
  if (disabled) {
    btn.disabled = true;
    btn.classList.add("disabled");
  }
  if (title) {
    btn.title = title;
  }
  btn.onclick = onClick;
  ui.appendChild(btn);
}

/* =========================
   MAP + BOARD HELPERS
========================= */

const typeColors = {
  P: "#4db1ff",
  "$": "#f0c36a",
  R: "#7fe08a",
  "?": "#c88bff",
  B: "#ff6b6b"
};

function getMapLayout() {
  const rowGap = MAP.area.height / (MAP.rows - 1);
  const colGap = MAP.area.width / (MAP.cols - 1);
  return {
    rowGap,
    colGap,
    toScreen(displayRow, col) {
      return {
        x: MAP.area.x + col * colGap,
        y: MAP.area.y + displayRow * rowGap
      };
    }
  };
}

function nodeScreenPos(node, layout) {
  const displayRow = MAP.maxRow - node.row;
  return layout.toScreen(displayRow, node.col);
}

function startScreenPos(layout) {
  const displayRow = MAP.maxRow + 1;
  return layout.toScreen(displayRow, MAP.startCol);
}

function drawPlayerMarker(x, y) {
  ctx.strokeStyle = "#f0c36a";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, 22, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#f0c36a";
  ctx.font = "12px Trebuchet MS";
  ctx.fillText(t("youLabel"), x - 13, y - 26);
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
  ctx.fillText(t("boardMissing"), x + 90, y + size + 28);
}

function drawBoardImage(puzzle) {
  const x = 120;
  const y = 170;
  const size = 360;

  const entry = boardImages[puzzle.id];
  if (entry && entry.ready) {
    ctx.drawImage(entry.img, x, y, size, size);
    return;
  }

  drawBoardPlaceholder(x, y, size);

  if (entry && entry.error) {
    ctx.fillStyle = "#ff6b6b";
    ctx.font = "14px Trebuchet MS";
    ctx.fillText(`${t("missing")}: ${entry.path}`, x, y - 10);
  }
}

function preloadBoards() {
  const all = [...puzzles, ...bossPuzzles];
  all.forEach((p) => {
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

/* =========================
   RENDERING
========================= */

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
  ctx.fillText(`${t("hpLabel")}: ${state.hp}`, 640, 40);
  ctx.fillText(`${t("coinsLabel")}: ${state.coins}`, 740, 40);

  let buffText = [];
  if (state.nextTimeBonus > 0) buffText.push(t("buffTime"));
  if (state.fiftyFifty) buffText.push(t("buffFifty"));
  if (buffText.length > 0) {
    ctx.fillStyle = "#9fb3d1";
    ctx.font = "14px Trebuchet MS";
    ctx.fillText(buffText.join("  |  "), 24, 95);
  }
}

function drawEventMessage() {
  ctx.fillStyle = "#f2f2f2";
  ctx.font = "20px Trebuchet MS";
  ctx.fillText(state.eventMessage, 24, 160);

  ctx.fillStyle = "#c1c7d3";
  ctx.font = "16px Trebuchet MS";
  const hint = state.canProceed ? t("continueHint") : t("resolving");
  ctx.fillText(hint, 24, 190);
}

function drawMap() {
  const layout = getMapLayout();
  const start = startScreenPos(layout);
  const pulse = (Math.sin(state.animTime / 200) + 1) / 2;
  const ringRadius = 18 + 6 * pulse;
  const ringAlpha = 0.2 + 0.6 * pulse;

  ctx.strokeStyle = "#3a4150";
  ctx.lineWidth = 3;

  mapNodes.forEach((n) => {
    n.connections.forEach((id) => {
      const to = nodeById[id];
      const a = nodeScreenPos(n, layout);
      const b = nodeScreenPos(to, layout);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });
  });

  mapNodes
    .filter((n) => n.row === 0)
    .forEach((n) => {
      const b = nodeScreenPos(n, layout);
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });

  ctx.fillStyle = "#f0c36a";
  ctx.beginPath();
  ctx.arc(start.x, start.y, 14, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#111";
  ctx.font = "12px Trebuchet MS";
  ctx.fillText(t("startLetter"), start.x - 4, start.y + 4);
  ctx.fillStyle = "#c1c7d3";
  ctx.fillText(t("startLabel"), start.x - 24, start.y + 28);

  const availableIds = new Set(getAvailableNodes().map((n) => n.id));

  mapNodes.forEach((n) => {
    const p = nodeScreenPos(n, layout);
    const color = typeColors[n.type] || "#fff";
    const visited = state.visited.includes(n.id);
    const available = availableIds.has(n.id);

    if (available) {
      ctx.strokeStyle = `rgba(240, 195, 106, ${ringAlpha})`;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, ringRadius, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.arc(p.x, p.y, 16, 0, Math.PI * 2);
    ctx.fill();

    if (visited) {
      ctx.strokeStyle = "#1b1d24";
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    ctx.fillStyle = "#111";
    ctx.font = "14px Trebuchet MS";
    ctx.fillText(n.type, p.x - 4, p.y + 5);
  });

  if (state.currentNodeId) {
    const current = nodeById[state.currentNodeId];
    const p = nodeScreenPos(current, layout);
    drawPlayerMarker(p.x, p.y);
  } else {
    drawPlayerMarker(start.x, start.y);
  }
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (state.screen === "language") {
    drawHeader(t("langTitle"));
    ctx.fillStyle = "#c1c7d3";
    ctx.font = "18px Trebuchet MS";
    ctx.fillText(t("langSubtitle"), 24, 140);
  }

  if (state.screen === "title") {
    drawHeader(t("titleName"));
    ctx.fillStyle = "#f2f2f2";
    ctx.font = "20px Trebuchet MS";
    ctx.fillText(t("titleLine1"), 24, 130);
    ctx.fillStyle = "#c1c7d3";
    ctx.font = "18px Trebuchet MS";
    ctx.fillText(t("titleLine2"), 24, 165);
  }

  if (state.screen === "map") {
    drawHeader(t("mapTitle"));
    drawStats();
    ctx.fillStyle = "#f2f2f2";
    ctx.font = "20px Trebuchet MS";
    ctx.fillText(t("mapPrompt"), 24, 130);
    drawMap();
  }

  if (state.screen === "puzzle") {
    const header = state.puzzleMode === "boss" ? t("bossPuzzleTitle") : t("puzzleTitle");
    drawHeader(header);
    drawStats();

    ctx.fillStyle = "#f2f2f2";
    ctx.font = "20px Trebuchet MS";
    ctx.fillText(t("puzzlePrompt"), 24, 130);

    drawBoardImage(state.currentPuzzle);

    ctx.fillStyle = "#f0c36a";
    ctx.font = "24px Trebuchet MS";
    ctx.fillText(`${t("timeLeft")}: ${state.timeLeft}s`, 520, 210);

    if (state.activeFiftyFifty) {
      ctx.fillStyle = "#9fb3d1";
      ctx.font = "16px Trebuchet MS";
      ctx.fillText(t("fiftyActive"), 520, 250);
    }

    if (state.feedback) {
      ctx.fillStyle = state.feedback === t("wrong") ? "#ff6b6b" : "#7fe08a";
      ctx.font = "24px Trebuchet MS";
      ctx.fillText(state.feedback, 520, 300);

      if (state.lastResolution) {
        ctx.fillStyle = "#c1c7d3";
        ctx.font = "16px Trebuchet MS";
        ctx.fillText(state.lastResolution, 520, 330);
      }
    }
  }

  if (state.screen === "shop") {
    drawHeader(t("shopTitle"));
    drawStats();
    ctx.fillStyle = "#f2f2f2";
    ctx.font = "20px Trebuchet MS";
    ctx.fillText(t("shopPrompt"), 24, 130);
  }

  if (state.screen === "rest") {
    drawHeader(t("restTitle"));
    drawStats();
    drawEventMessage();
  }

  if (state.screen === "mystery") {
    drawHeader(t("mysteryTitle"));
    drawStats();
    drawEventMessage();
  }

  if (state.screen === "bossIntro") {
    drawHeader(t("bossTitle"));
    drawStats();
    ctx.fillStyle = "#f2f2f2";
    ctx.font = "22px Trebuchet MS";
    ctx.fillText(t("bossIntro1"), 24, 140);
    ctx.fillStyle = "#c1c7d3";
    ctx.font = "18px Trebuchet MS";
    ctx.fillText(t("bossIntro2"), 24, 175);
  }

  if (state.screen === "final") {
    const title = state.bossDefeated ? t("victory") : t("gameOver");
    drawHeader(title);

    ctx.fillStyle = "#f2f2f2";
    ctx.font = "22px Trebuchet MS";
    ctx.fillText(`${t("finalScore")}: ${state.finalScore}`, 24, 130);

    ctx.fillStyle = "#c1c7d3";
    ctx.font = "18px Trebuchet MS";
    ctx.fillText(`${t("yourRank")}: #${state.leaderboard.rank}`, 24, 160);

    ctx.fillStyle = "#f0c36a";
    ctx.font = "18px Trebuchet MS";
    ctx.fillText(t("leaderboard"), 24, 205);

    const startY = 235;
    state.leaderboard.view.forEach((e, i) => {
      const y = startY + i * 28;
      ctx.fillStyle = e.isPlayer ? "#7fe08a" : "#f2f2f2";
      ctx.font = e.isPlayer ? "bold 18px Trebuchet MS" : "18px Trebuchet MS";
      ctx.fillText(`${e.rank}. ${e.name} - ${e.score}`, 24, y);
    });
  }
}

/* =========================
   MAP CLICK + RANDOM PATH
========================= */

function getCanvasPoint(evt) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (evt.clientX - rect.left) * scaleX,
    y: (evt.clientY - rect.top) * scaleY
  };
}

function handleCanvasClick(evt) {
  if (state.screen !== "map") return;

  const point = getCanvasPoint(evt);
  const available = getAvailableNodes();
  const layout = getMapLayout();

  for (const node of available) {
    const p = nodeScreenPos(node, layout);
    const dx = point.x - p.x;
    const dy = point.y - p.y;
    if (Math.sqrt(dx * dx + dy * dy) <= 18) {
      selectNode(node.id);
      return;
    }
  }
}

function chooseRandomPath() {
  const available = getAvailableNodes();
  if (available.length === 0) return;
  state.randomSeed = (state.randomSeed * 1103515245 + 12345) % 2147483647;
  const index = state.randomSeed % available.length;
  selectNode(available[index].id);
}

canvas.addEventListener("click", handleCanvasClick);

/* =========================
   ANIMATION LOOP
========================= */

function startAnimationLoop() {
  function tick(time) {
    state.animTime = time;
    if (state.screen === "map") {
      render();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* =========================
   INIT
========================= */

preloadBoards();
startAnimationLoop();
setScreen("language");
