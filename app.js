/* ============================================================
   Pallavi's Magical Doraemon Birthday Surprise — Interactions
   Reads all editable content from SITE_CONFIG in ./config.js
   Page Order (after Passcode-Locked Anywhere Door):
     0: Entry Gate (Passcode + 3D Anywhere Door)
     1: Home / Welcome (Doraemon greeting)
     2: Cake Cutting ("First things first — Make a wish!")
     3: Pop the 5 Balloons!
     4: Friendship Band ("First, your friendship band.")
     5: Photo Puzzle (3x3 swap puzzle)
     6: Bestie Photo Wall (clothesline + flip Polaroids)
     7: Doraemon & Friends Wishes (one by one)
     8: Grand Finale & Dedicated Heartfelt Note
   ============================================================ */

const SCENE_KEYS = [
  "door",      // 0: Entry Gate
  "welcome",   // 1: Home / Welcome
  "celebrate", // 2: Cake Cutting
  "celebrate", // 3: Pop the 5 Balloons!
  "band",      // 4: Friendship Band
  "puzzle",    // 5: Photo Puzzle (3x3)
  "memories",  // 6: Bestie Photo Wall
  "wishes",    // 7: Doraemon & Friends Wishes
  "finale",    // 8: Grand Finale & Heartfelt Note
];

let currentScene = 0;
let soundEnabled = true;
let audioCtx = null;

function getCharImgUrl(filename) {
  return `${SITE_CONFIG.imageBasePath}${encodeURIComponent(filename)}`;
}

/* ============================================================
   WEB AUDIO API — Gentle Magical Chimes & Pop Effects
   ============================================================ */
function ensureAudio() {
  if (!soundEnabled) return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, delay = 0, dur = 0.28, peak = 0.06, type = "sine") {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.04);
}

const SFX = {
  tap() { playTone(660, 0, 0.09, 0.035, "sine"); },
  error() {
    playTone(260, 0, 0.16, 0.055, "sawtooth");
    playTone(210, 0.12, 0.2, 0.05, "sawtooth");
  },
  doorUnlock() {
    [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51].forEach((n, i) => {
      playTone(n, i * 0.085, 0.72, 0.075, "triangle");
      playTone(n * 2, i * 0.085, 0.42, 0.022, "sine");
    });
  },
  sparkle() {
    [784, 987.77, 1174.66, 1567.98].forEach((n, i) => playTone(n, i * 0.06, 0.38, 0.05, "triangle"));
  },
  pop() {
    playTone(420, 0, 0.07, 0.08, "triangle");
    playTone(880, 0.03, 0.12, 0.045, "sine");
  },
  friend() {
    playTone(587.33, 0, 0.2, 0.05, "triangle");
    playTone(880, 0.06, 0.25, 0.04, "sine");
  },
  fanfare() {
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => playTone(n, i * 0.055, 0.9, 0.068, "triangle"));
    playTone(1318.51, 0.28, 0.95, 0.055, "sine");
    playTone(1567.98, 0.38, 1.0, 0.05, "sine");
  },
};

/* ============================================================
   HIGH-DPI CONFETTI & SPARKLE CANNON
   ============================================================ */
const confettiCanvas = document.getElementById("confettiCanvas");
const cCtx = confettiCanvas.getContext("2d");
let particles = [];
let confettiRaf = null;

function resizeConfetti() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeConfetti);
resizeConfetti();

const CONFETTI_PALETTE = ["#00A0E9", "#F48FB1", "#FFD400", "#E60012", "#FFFFFF", "#5CE1E6", "#FFA6C9"];

function launchConfetti(ox = 0.5, oy = 0.48, count = 80, spread = 1.0) {
  const x = window.innerWidth * ox;
  const y = window.innerHeight * oy;
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = (3.4 + Math.random() * 8.2) * spread;
    particles.push({
      x, y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - (2.6 + Math.random() * 3.4),
      size: 6 + Math.random() * 7,
      color: CONFETTI_PALETTE[Math.floor(Math.random() * CONFETTI_PALETTE.length)],
      rot: Math.random() * 360,
      rotV: (Math.random() - 0.5) * 14,
      g: 0.16 + Math.random() * 0.08,
      drag: 0.985,
      alpha: 1,
      decay: 0.0085 + Math.random() * 0.008,
      shape: Math.random() > 0.35 ? "rect" : "circle",
    });
  }
  if (!confettiRaf) confettiRaf = requestAnimationFrame(tickConfetti);
}

function fireFinaleVolley() {
  launchConfetti(0.2, 0.62, 65, 1.05);
  launchConfetti(0.8, 0.62, 65, 1.05);
  setTimeout(() => launchConfetti(0.5, 0.32, 95, 1.2), 220);
}

function tickConfetti() {
  cCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter((p) => p.alpha > 0.02 && p.y < window.innerHeight + 60);
  for (const p of particles) {
    p.vx *= p.drag;
    p.vy = p.vy * p.drag + p.g;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.rotV;
    p.alpha -= p.decay;
    cCtx.save();
    cCtx.globalAlpha = Math.max(0, p.alpha);
    cCtx.translate(p.x, p.y);
    cCtx.rotate((p.rot * Math.PI) / 180);
    cCtx.fillStyle = p.color;
    if (p.shape === "rect") {
      cCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
    } else {
      cCtx.beginPath();
      cCtx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
      cCtx.fill();
    }
    cCtx.restore();
  }
  if (particles.length > 0) {
    confettiRaf = requestAnimationFrame(tickConfetti);
  } else {
    confettiRaf = null;
    cCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

/* ============================================================
   AMBIENT SKY POPULATION
   ============================================================ */
function initAmbientSky() {
  const starField = document.getElementById("starField");
  const cloudLayer = document.getElementById("cloudLayer");
  const sparkleLayer = document.getElementById("ambientSparkles");
  const heartLayer = document.getElementById("floatingHearts");

  for (let i = 0; i < 36; i++) {
    const s = document.createElement("span");
    s.className = "star";
    const size = 2 + Math.random() * 4;
    s.style.cssText = `width:${size}px;height:${size}px;left:${Math.random() * 100}%;top:${Math.random() * 78}%;--tw-dur:${2.2 + Math.random() * 3.8}s;--tw-delay:${Math.random() * 3}s`;
    starField.appendChild(s);
  }

  [
    { top: "12%", w: 120, h: 36, dur: 46, delay: -8, op: 0.75 },
    { top: "26%", w: 160, h: 46, dur: 60, delay: -28, op: 0.68 },
    { top: "64%", w: 140, h: 40, dur: 52, delay: -14, op: 0.65 },
    { top: "80%", w: 185, h: 50, dur: 66, delay: -40, op: 0.72 },
  ].forEach((c) => {
    const el = document.createElement("div");
    el.className = "cloud";
    el.style.cssText = `top:${c.top};width:${c.w}px;height:${c.h}px;--cl-dur:${c.dur}s;--cl-delay:${c.delay}s;--cl-opacity:${c.op}`;
    cloudLayer.appendChild(el);
  });

  const glyphs = ["✦", "✧", "⋆", "✨"];
  const colors = ["#FFD400", "#FFFFFF", "#F48FB1", "#00A0E9"];
  for (let i = 0; i < 14; i++) {
    const sp = document.createElement("span");
    sp.className = "sparkle-glyph";
    sp.textContent = glyphs[i % glyphs.length];
    sp.style.cssText = `left:${6 + Math.random() * 88}%;top:${8 + Math.random() * 82}%;--sp-size:${13 + Math.random() * 13}px;--sp-color:${colors[i % colors.length]};--sp-dur:${4 + Math.random() * 4}s;--sp-delay:${Math.random() * 4}s`;
    sparkleLayer.appendChild(sp);
  }

  const hearts = ["💗", "💖", "💙", "💛", "🌸"];
  for (let i = 0; i < 10; i++) {
    const h = document.createElement("span");
    h.className = "ambient-heart";
    h.textContent = hearts[i % hearts.length];
    h.style.cssText = `left:${5 + Math.random() * 90}%;--ht-size:${14 + Math.random() * 14}px;--ht-dur:${10 + Math.random() * 8}s;--ht-delay:${Math.random() * 10}s`;
    heartLayer.appendChild(h);
  }
}

/* ============================================================
   SCENE NAVIGATION
   ============================================================ */
const scenes = SCENE_KEYS.map((_, i) => document.getElementById(`scene-${i}`));
const lightBurst = document.getElementById("lightBurst");

function goToScene(index) {
  const safe = Math.max(0, Math.min(SCENE_KEYS.length - 1, index));
  currentScene = safe;
  document.body.setAttribute("data-scene", SCENE_KEYS[safe]);
  document.body.classList.remove("is-wish-dim");

  scenes.forEach((el, i) => {
    const active = i === safe;
    el.classList.toggle("is-active", active);
    if (active) el.scrollTop = 0;
  });

  if (safe === 1) {
    setTimeout(() => launchConfetti(0.5, 0.38, 42, 0.85), 220);
  } else if (safe === 5) {
    ensurePuzzleReady();
  } else if (safe === 8) {
    SFX.fanfare();
    const frame = document.getElementById("finaleFrame");
    frame.classList.remove("is-celebrating");
    void frame.offsetWidth;
    frame.classList.add("is-celebrating");
    fireFinaleVolley();
  }
}

/* ============================================================
   SCENE 0: ENTRY GATE — PASSCODE LOCK + 3D ANYWHERE DOOR
   ============================================================ */
let enteredCode = "";
let doorBusy = false;
const digitSlots = Array.from(document.querySelectorAll(".digit-slot"));
const passcodeCard = document.getElementById("passcodeCard");
const passcodeHint = document.getElementById("passcodeHint");
const doorPadlock = document.getElementById("doorPadlock");
const doorFrame = document.getElementById("anywhereDoorFrame");

function renderPasscodeSlots() {
  digitSlots.forEach((slot, idx) => {
    const filled = idx < enteredCode.length;
    slot.classList.toggle("is-filled", filled);
    slot.textContent = filled ? "♥" : "";
  });
}

function handlePasscodeDigit(digit) {
  if (doorBusy || enteredCode.length >= 4) return;
  SFX.tap();
  enteredCode += digit;
  passcodeHint.classList.remove("is-error", "is-ok");
  passcodeHint.textContent = "Enter the 4-digit birthday code";
  renderPasscodeSlots();

  if (enteredCode.length === 4) {
    setTimeout(checkPasscode, 180);
  }
}

function checkPasscode() {
  if (enteredCode === SITE_CONFIG.passcode) {
    doorBusy = true;
    SFX.doorUnlock();
    passcodeHint.classList.add("is-ok");
    passcodeHint.textContent = SITE_CONFIG.doorScene.unlockedText;
    doorPadlock.classList.add("is-unlocked");

    setTimeout(() => {
      doorFrame.classList.add("is-open");
      lightBurst.classList.remove("is-bursting");
      void lightBurst.offsetWidth;
      lightBurst.classList.add("is-bursting");
      launchConfetti(0.38, 0.48, 80, 1.0);
    }, 320);

    setTimeout(() => {
      goToScene(1);
      doorBusy = false;
    }, 1350);
  } else {
    SFX.error();
    passcodeHint.classList.add("is-error");
    passcodeHint.textContent = `Oops, try again! ${SITE_CONFIG.passcodeHint}`;
    passcodeCard.classList.remove("is-shake");
    doorPadlock.classList.remove("is-shake");
    void passcodeCard.offsetWidth;
    passcodeCard.classList.add("is-shake");
    doorPadlock.classList.add("is-shake");
    setTimeout(() => {
      enteredCode = "";
      renderPasscodeSlots();
    }, 450);
  }
}

function resetDoorGate() {
  enteredCode = "";
  doorBusy = false;
  renderPasscodeSlots();
  doorFrame.classList.remove("is-open");
  doorPadlock.classList.remove("is-unlocked", "is-shake");
  passcodeHint.classList.remove("is-error", "is-ok");
  passcodeHint.textContent = "Enter the 4-digit birthday code";
}

/* ============================================================
   PAGE 2: CAKE CUTTING & CANDLE BLOWOUT
   ============================================================ */
let blownCount = 0;
let cakeIsCut = false;

function initCake() {
  const row = document.getElementById("candlesRow");
  const blowBtn = document.getElementById("blowCandlesBtn");
  const cutBtn = document.getElementById("cutCakeBtn");
  const cakeAssembly = document.getElementById("cakeAssembly");
  const afterCutBanner = document.getElementById("afterCutBanner");
  const cakeNextBtn = document.getElementById("cakeNextBtn");

  row.innerHTML = "";
  blownCount = 0;
  cakeIsCut = false;

  const candleTotal = 3;
  const candleButtons = [];

  function blowCandle(btn) {
    if (btn.classList.contains("is-blown")) return;
    btn.classList.add("is-blown");
    blownCount++;
    SFX.tap();
    if (blownCount === candleTotal) {
      document.body.classList.add("is-wish-dim");
      blowBtn.classList.add("hidden");
      setTimeout(() => {
        document.body.classList.remove("is-wish-dim");
        cutBtn.classList.remove("hidden");
        SFX.sparkle();
        launchConfetti(0.5, 0.42, 85, 1.0);
      }, 1100);
    }
  }

  for (let i = 0; i < candleTotal; i++) {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "candle-btn";
    c.setAttribute("aria-label", `Blow out candle ${i + 1}`);
    c.innerHTML = `<span class="candle-wick"></span><span class="candle-flame"></span><span class="candle-smoke"></span>`;
    c.addEventListener("click", () => blowCandle(c));
    row.appendChild(c);
    candleButtons.push(c);
  }

  blowBtn.addEventListener("click", () => {
    candleButtons.forEach((c, i) => setTimeout(() => blowCandle(c), i * 160));
  });

  cutBtn.addEventListener("click", () => {
    if (cakeIsCut) return;
    cakeIsCut = true;
    cakeAssembly.classList.add("is-cut");
    cutBtn.classList.add("hidden");
    afterCutBanner.classList.remove("hidden");
    SFX.fanfare();
    fireFinaleVolley();
  });

  afterCutBanner.addEventListener("click", () => goToScene(3));
  cakeNextBtn.addEventListener("click", () => {
    SFX.tap();
    goToScene(3);
  });
}

/* ============================================================
   PAGE 3: POP THE 5 BALLOONS!
   ============================================================ */
let poppedCount = 0;

function initBalloons() {
  const arena = document.getElementById("balloonArena");
  const reasonsWrap = document.getElementById("revealedReasons");
  const nextBtn = document.getElementById("balloonsNextBtn");
  arena.innerHTML = "";
  reasonsWrap.innerHTML = "";
  poppedCount = 0;

  SITE_CONFIG.balloonReasons.forEach((b) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pop-balloon-btn";
    btn.style.background = `radial-gradient(circle at 30% 25%, ${b.light} 0%, ${b.color} 72%)`;
    btn.innerHTML = `<span class="b-num">${b.no}</span><span class="b-tap">Tap to pop</span>`;
    btn.addEventListener("click", (e) => {
      if (btn.classList.contains("is-popped")) return;
      btn.classList.add("is-popped");
      SFX.pop();
      const rect = e.currentTarget.getBoundingClientRect();
      launchConfetti(
        (rect.left + rect.width / 2) / window.innerWidth,
        (rect.top + rect.height / 2) / window.innerHeight,
        34,
        0.72
      );

      const card = document.createElement("div");
      card.className = "reason-card";
      card.style.setProperty("--reason-color", b.color);
      card.innerHTML = `<span>${b.no}</span><h4>${b.title}</h4><p>${b.text}</p>`;
      reasonsWrap.appendChild(card);

      poppedCount++;
      if (poppedCount === SITE_CONFIG.balloonReasons.length) {
        SFX.sparkle();
        launchConfetti(0.5, 0.45, 70, 0.9);
      }
    });
    arena.appendChild(btn);
  });

  nextBtn.addEventListener("click", () => {
    SFX.tap();
    goToScene(4);
  });
}

/* ============================================================
   PAGE 4: FRIENDSHIP BAND
   ============================================================ */
function initFriendshipBand() {
  const swatchesWrap = document.getElementById("bandSwatches");
  const mainPath = document.getElementById("bandWaveMain");
  const backPath = document.getElementById("bandWaveBack");
  const stitchPath = document.getElementById("bandWaveStitch");
  const bowL = document.getElementById("bowLoopLeft");
  const bowR = document.getElementById("bowLoopRight");
  const tailL = document.getElementById("bowTailLeft");
  const tailR = document.getElementById("bowTailRight");
  const bandStage = document.getElementById("bandStage");
  const tieBtn = document.getElementById("tieBandBtn");
  const tieLabel = document.getElementById("tieBandLabel");
  const tiedMsg = document.getElementById("bandTiedMsg");
  const nextBtn = document.getElementById("bandNextBtn");

  function applySwatch(sw) {
    mainPath.setAttribute("stroke", sw.primary);
    backPath.setAttribute("stroke", sw.secondary);
    stitchPath.setAttribute("stroke", sw.accent);
    bowL.setAttribute("fill", sw.primary);
    bowR.setAttribute("fill", sw.primary);
    tailL.setAttribute("stroke", sw.secondary);
    tailR.setAttribute("stroke", sw.secondary);
  }

  SITE_CONFIG.friendshipBand.swatches.forEach((sw, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `swatch-btn${idx === 0 ? " is-active" : ""}`;
    btn.style.background = sw.primary;
    btn.title = sw.name;
    btn.setAttribute("aria-label", `Select ${sw.name} band color`);
    btn.addEventListener("click", () => {
      SFX.tap();
      Array.from(swatchesWrap.children).forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      applySwatch(sw);
    });
    swatchesWrap.appendChild(btn);
  });

  tieBtn.addEventListener("click", () => {
    SFX.sparkle();
    bandStage.classList.add("is-tied");
    tiedMsg.textContent = SITE_CONFIG.friendshipBand.tiedMessage;
    tiedMsg.classList.remove("hidden");
    tieLabel.textContent = "Tied with Love! ✓";
    launchConfetti(0.5, 0.45, 75, 0.95);
  });

  nextBtn.addEventListener("click", () => {
    SFX.tap();
    goToScene(5);
  });
}

/* ============================================================
   PAGE 5: PHOTO PUZZLE (3x3 SWAP PUZZLE — SITE_CONFIG.puzzlePhoto)
   ============================================================ */
let puzzleOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8];
let puzzleSelected = null;
let puzzleMoves = 0;
let puzzleSeconds = 0;
let puzzleTimerId = null;
let puzzleSolved = false;
let puzzleDragIndex = null;
let puzzleInitialized = false;
let puzzleSquareDataUrl = null;

const puzzleBoard = document.getElementById("puzzleBoard");
const puzzleMovesEl = document.getElementById("puzzleMoves");
const puzzleTimerEl = document.getElementById("puzzleTimer");
const puzzleSolvedMsg = document.getElementById("puzzleSolvedMsg");

function buildSquarePuzzleImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const side = Math.min(img.naturalWidth, img.naturalHeight);
      const sx = (img.naturalWidth - side) / 2;
      // Bias slightly toward center-upper face area so Pallavi's face sits cleanly
      const sy = Math.max(0, (img.naturalHeight - side) * 0.25);
      const off = document.createElement("canvas");
      const out = 600;
      off.width = out;
      off.height = out;
      const oCtx = off.getContext("2d");
      oCtx.drawImage(img, sx, sy, side, side, 0, 0, out, out);
      try {
        resolve(off.toDataURL("image/jpeg", 0.92));
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function startPuzzleTimer() {
  if (puzzleTimerId) return;
  puzzleTimerId = setInterval(() => {
    puzzleSeconds++;
    puzzleTimerEl.textContent = formatTime(puzzleSeconds);
  }, 1000);
}

function stopPuzzleTimer() {
  if (puzzleTimerId) {
    clearInterval(puzzleTimerId);
    puzzleTimerId = null;
  }
}

async function ensurePuzzleReady() {
  if (puzzleInitialized) return;
  puzzleInitialized = true;
  puzzleSquareDataUrl = await buildSquarePuzzleImage(SITE_CONFIG.puzzlePhoto);
  shufflePuzzle();
}

function shufflePuzzle() {
  stopPuzzleTimer();
  puzzleMoves = 0;
  puzzleSeconds = 0;
  puzzleSelected = null;
  puzzleSolved = false;
  puzzleMovesEl.textContent = "0";
  puzzleTimerEl.textContent = "0:00";
  puzzleSolvedMsg.classList.add("hidden");

  puzzleOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  do {
    for (let i = puzzleOrder.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [puzzleOrder[i], puzzleOrder[j]] = [puzzleOrder[j], puzzleOrder[i]];
    }
  } while (puzzleOrder.every((v, i) => v === i));

  renderPuzzleBoard();
}

function swapPuzzleTiles(idxA, idxB) {
  if (idxA === idxB || puzzleSolved) return;
  startPuzzleTimer();
  [puzzleOrder[idxA], puzzleOrder[idxB]] = [puzzleOrder[idxB], puzzleOrder[idxA]];
  puzzleMoves++;
  puzzleMovesEl.textContent = String(puzzleMoves);
  puzzleSelected = null;
  SFX.tap();
  renderPuzzleBoard();

  if (puzzleOrder.every((val, idx) => val === idx)) {
    puzzleSolved = true;
    stopPuzzleTimer();
    puzzleSolvedMsg.textContent = SITE_CONFIG.puzzleScene.solvedMessage;
    puzzleSolvedMsg.classList.remove("hidden");
    SFX.fanfare();
    launchConfetti(0.5, 0.45, 95, 1.05);
  }
}

function renderPuzzleBoard() {
  const imgUrl = puzzleSquareDataUrl || SITE_CONFIG.puzzlePhoto;
  puzzleBoard.innerHTML = "";

  puzzleOrder.forEach((pieceIdx, slotIdx) => {
    const col = pieceIdx % 3;
    const row = Math.floor(pieceIdx / 3);
    const tile = document.createElement("button");
    tile.type = "button";
    tile.draggable = !puzzleSolved;
    tile.className = "puzzle-tile";
    if (puzzleSelected === slotIdx) tile.classList.add("is-selected");
    if (pieceIdx === slotIdx) tile.classList.add("is-correct");
    tile.style.backgroundImage = `url("${imgUrl}")`;
    tile.style.backgroundPosition = `${col * 50}% ${row * 50}%`;
    tile.setAttribute("aria-label", `Puzzle tile ${slotIdx + 1}`);

    tile.addEventListener("click", () => {
      if (puzzleSolved) return;
      if (puzzleSelected === null) {
        puzzleSelected = slotIdx;
        SFX.tap();
        renderPuzzleBoard();
      } else if (puzzleSelected === slotIdx) {
        puzzleSelected = null;
        renderPuzzleBoard();
      } else {
        swapPuzzleTiles(puzzleSelected, slotIdx);
      }
    });

    tile.addEventListener("dragstart", () => { puzzleDragIndex = slotIdx; });
    tile.addEventListener("dragover", (e) => {
      e.preventDefault();
      tile.classList.add("is-dragover");
    });
    tile.addEventListener("dragleave", () => tile.classList.remove("is-dragover"));
    tile.addEventListener("drop", (e) => {
      e.preventDefault();
      tile.classList.remove("is-dragover");
      if (puzzleDragIndex !== null && puzzleDragIndex !== slotIdx) {
        swapPuzzleTiles(puzzleDragIndex, slotIdx);
      }
      puzzleDragIndex = null;
    });

    puzzleBoard.appendChild(tile);
  });
}

document.getElementById("puzzleNextBtn").addEventListener("click", () => {
  SFX.tap();
  goToScene(6);
});

/* ============================================================
   PAGE 6: BESTIE PHOTO WALL (CLOTHESLINE + FLIP POLAROIDS)
   ============================================================ */
let deckIndex = 0;
let deckFlipped = false;

function initMemoriesScene() {
  const banner = document.getElementById("memoriesBanner");
  const letters = (SITE_CONFIG.memoriesScene.bannerText || "BESTIE").split("");
  const bgPalette = ["#00A0E9", "#F48FB1", "#FFD400", "#E60012", "#43C6AC", "#9C88FF"];
  const tilts = [-6, 5, -4, 6, -5, 4];
  banner.innerHTML = "";
  letters.forEach((ch, idx) => {
    const span = document.createElement("span");
    span.className = "cutout-letter";
    span.textContent = ch;
    span.style.background = bgPalette[idx % bgPalette.length];
    if (bgPalette[idx % bgPalette.length] === "#FFD400") span.style.color = "#5b3300";
    span.style.setProperty("--ltr-tilt", `${tilts[idx % tilts.length]}deg`);
    banner.appendChild(span);
  });

  renderClothesline();
  renderPolaroidDeck();

  document.getElementById("polaroidPrevBtn").addEventListener("click", () => changeDeck(-1));
  document.getElementById("polaroidNextBtn").addEventListener("click", () => changeDeck(1));
  document.getElementById("memoriesNextBtn").addEventListener("click", () => {
    SFX.tap();
    goToScene(7);
  });

  const deck = document.getElementById("polaroidDeck");
  let startX = null;
  let justSwiped = false;

  deck.addEventListener("pointerdown", (e) => { startX = e.clientX; });
  deck.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 48) {
      justSwiped = true;
      changeDeck(dx < 0 ? 1 : -1);
      setTimeout(() => { justSwiped = false; }, 120);
    }
    startX = null;
  });
  deck.addEventListener("click", () => {
    if (justSwiped) return;
    deckFlipped = !deckFlipped;
    deck.classList.toggle("is-flipped", deckFlipped);
    SFX.tap();
  });
}

function renderClothesline() {
  const grid = document.getElementById("clotheslineGrid");
  grid.innerHTML = "";
  SITE_CONFIG.memoryPhotos.forEach((m, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "hanging-polaroid";
    card.style.setProperty("--tilt", `${m.tilt || 0}deg`);
    card.innerHTML = `
      <span class="clothes-clip" aria-hidden="true"></span>
      <img src="${m.src}" alt="${m.title}" style="object-position:${m.objectPosition || "center center"};" />
      <p class="hanging-caption">${m.title}</p>
      <span class="hanging-sticker" aria-hidden="true">${m.sticker || "💖"}</span>
    `;
    card.addEventListener("click", () => {
      deckIndex = idx;
      deckFlipped = false;
      renderPolaroidDeck();
      SFX.tap();
    });
    grid.appendChild(card);
  });
}

function changeDeck(delta) {
  const len = SITE_CONFIG.memoryPhotos.length;
  deckIndex = (deckIndex + delta + len) % len;
  deckFlipped = false;
  SFX.tap();
  renderPolaroidDeck();
}

function renderPolaroidDeck() {
  const deck = document.getElementById("polaroidDeck");
  const item = SITE_CONFIG.memoryPhotos[deckIndex];
  deck.classList.toggle("is-flipped", deckFlipped);
  deck.innerHTML = `
    <div class="polaroid-flip-inner">
      <div class="polaroid-face polaroid-front">
        <img src="${item.src}" alt="${item.title}" style="object-position:${item.objectPosition || "center center"};" />
        <p class="polaroid-front-cap">${item.title} ${item.sticker || ""}</p>
      </div>
      <div class="polaroid-face polaroid-back">
        <span class="mini-pill pink-pill">${item.date || "Favorite Photo"}</span>
        <p>${item.caption}</p>
        <span style="font-size:0.8rem;color:#6c849d;font-weight:700;">Tap to flip back ↺</span>
      </div>
    </div>
  `;
  document.getElementById("polaroidCounter").textContent = `${deckIndex + 1} / ${SITE_CONFIG.memoryPhotos.length}`;
}

/* ============================================================
   PAGE 7: DORAEMON & FRIENDS WISHES (ALL 7 CHARACTERS)
   ============================================================ */
let currentFriendIndex = 0;
const wishSpotlight = document.getElementById("wishSpotlight");
const wishDots = document.getElementById("wishDots");

function initWishesScene() {
  wishDots.innerHTML = "";
  SITE_CONFIG.wishesScene.friends.forEach((friend, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot-btn";
    dot.title = friend.name;
    dot.setAttribute("aria-label", `Read ${friend.name}'s wish`);
    dot.addEventListener("click", () => {
      if (idx === currentFriendIndex) return;
      showFriend(idx, idx > currentFriendIndex ? "next" : "prev");
      SFX.friend();
    });
    wishDots.appendChild(dot);

    const preload = new Image();
    preload.src = getCharImgUrl(friend.image);
  });

  showFriend(0, null);

  document.getElementById("prevFriendBtn").addEventListener("click", () => {
    if (currentFriendIndex > 0) {
      SFX.friend();
      showFriend(currentFriendIndex - 1, "prev");
    }
  });
  document.getElementById("nextFriendBtn").addEventListener("click", () => {
    const total = SITE_CONFIG.wishesScene.friends.length;
    if (currentFriendIndex < total - 1) {
      SFX.friend();
      showFriend(currentFriendIndex + 1, "next");
    }
  });
  document.getElementById("viewAllBtn").addEventListener("click", () => goToScene(8));
}

function showFriend(index, direction) {
  const friends = SITE_CONFIG.wishesScene.friends;
  const safe = Math.max(0, Math.min(friends.length - 1, index));
  currentFriendIndex = safe;
  const f = friends[safe];

  document.documentElement.style.setProperty("--char-accent", f.accent);
  document.documentElement.style.setProperty("--char-glow", f.glow);
  document.documentElement.style.setProperty("--char-soft", f.soft);

  if (direction) {
    wishSpotlight.classList.remove("is-switching-next", "is-switching-prev");
    void wishSpotlight.offsetWidth;
    wishSpotlight.classList.add(direction === "next" ? "is-switching-next" : "is-switching-prev");
  }

  const img = document.getElementById("wishCharImg");
  img.src = getCharImgUrl(f.image);
  img.alt = `${f.name} wishing ${SITE_CONFIG.friendName} a Happy Birthday`;
  img.className = f.cropClass || "";

  document.getElementById("wishBadge").textContent = f.name;
  document.getElementById("wishCounter").textContent = `Friend ${safe + 1} of ${friends.length}`;
  document.getElementById("wishRole").textContent = f.role;
  document.getElementById("wishCharName").textContent = f.name;
  document.getElementById("wishQuote").textContent = `“${f.wish}”`;
  document.getElementById("wishSignoff").textContent = f.signoff;

  const prevBtn = document.getElementById("prevFriendBtn");
  prevBtn.disabled = safe === 0;
  prevBtn.style.opacity = safe === 0 ? "0.4" : "1";

  const isLast = safe === friends.length - 1;
  document.getElementById("nextFriendBtn").classList.toggle("hidden", isLast);
  document.getElementById("viewAllBtn").classList.toggle("hidden", !isLast);

  Array.from(wishDots.children).forEach((dot, i) => dot.classList.toggle("is-active", i === safe));
}

/* ============================================================
   HYDRATE FROM SITE_CONFIG & BIND GLOBAL EVENTS
   ============================================================ */
function hydrateConfig() {
  document.title = `Happy Birthday ${SITE_CONFIG.friendName}! ✨ A Doraemon Surprise`;
  document.getElementById("doorTitle").textContent = SITE_CONFIG.doorScene.title;
  document.getElementById("doorSubtitle").textContent = SITE_CONFIG.doorScene.subtitle;

  document.getElementById("welcomeMiniTag").textContent = SITE_CONFIG.welcomeScene.miniTag;
  document.getElementById("welcomeHeadline").textContent = SITE_CONFIG.welcomeScene.headline;
  document.getElementById("welcomeSubline").textContent = SITE_CONFIG.welcomeScene.subline;
  document.getElementById("welcomeCtaText").textContent = SITE_CONFIG.welcomeScene.ctaText;
  document.getElementById("welcomeHeroImg").src = getCharImgUrl(SITE_CONFIG.welcomeScene.heroImage);

  document.getElementById("cakeHeading").textContent = SITE_CONFIG.cakeScene.heading;
  document.getElementById("cakeSubtitle").textContent = SITE_CONFIG.cakeScene.subtitle;
  document.getElementById("blowBtnText").textContent = SITE_CONFIG.cakeScene.blowButton;
  document.getElementById("cutBtnText").textContent = SITE_CONFIG.cakeScene.cutButton;
  document.getElementById("afterCutText").textContent = SITE_CONFIG.cakeScene.afterCutText;

  document.getElementById("bandHeading").textContent = SITE_CONFIG.friendshipBand.heading;
  document.getElementById("bandText").textContent = SITE_CONFIG.friendshipBand.text;
  document.getElementById("tieBandLabel").textContent = SITE_CONFIG.friendshipBand.buttonText;

  document.getElementById("puzzleHeading").textContent = SITE_CONFIG.puzzleScene.heading;
  document.getElementById("puzzleSubtitle").textContent = SITE_CONFIG.puzzleScene.subtitle;

  document.getElementById("galleryHeading").textContent = SITE_CONFIG.memoriesScene.galleryHeading;
  document.getElementById("galleryHint").textContent = SITE_CONFIG.memoriesScene.galleryHint;

  document.getElementById("wishesTitle").textContent = SITE_CONFIG.wishesScene.title;

  document.getElementById("finaleHeadline").textContent = SITE_CONFIG.finaleScene.headline;
  document.getElementById("finaleGroupImg").src = SITE_CONFIG.finaleScene.photo;
  document.getElementById("letterTitle").textContent = SITE_CONFIG.finaleScene.letterTitle;
  document.getElementById("letterSignoff").textContent = SITE_CONFIG.finaleScene.letterSignoff;
  document.getElementById("hugBtnLabel").textContent = SITE_CONFIG.finaleScene.hugButtonText || "Send a virtual hug 🫂";
  initFinaleInteractions();
}

function bindGlobalEvents() {
  document.querySelectorAll(".key-btn[data-key]").forEach((btn) => {
    btn.addEventListener("click", () => handlePasscodeDigit(btn.dataset.key));
  });
  document.getElementById("backKeyBtn").addEventListener("click", () => {
    if (doorBusy || !enteredCode.length) return;
    SFX.tap();
    enteredCode = enteredCode.slice(0, -1);
    renderPasscodeSlots();
  });
  document.getElementById("clearKeyBtn").addEventListener("click", () => {
    if (doorBusy) return;
    SFX.tap();
    enteredCode = "";
    renderPasscodeSlots();
  });

  window.addEventListener("keydown", (e) => {
    if (currentScene === 0) {
      if (/^[0-9]$/.test(e.key)) handlePasscodeDigit(e.key);
      else if (e.key === "Backspace") {
        enteredCode = enteredCode.slice(0, -1);
        renderPasscodeSlots();
      }
    } else if (currentScene === 7) {
      if (e.key === "ArrowRight") {
        const total = SITE_CONFIG.wishesScene.friends.length;
        if (currentFriendIndex < total - 1) { SFX.friend(); showFriend(currentFriendIndex + 1, "next"); }
        else goToScene(8);
      } else if (e.key === "ArrowLeft" && currentFriendIndex > 0) {
        SFX.friend();
        showFriend(currentFriendIndex - 1, "prev");
      }
    } else if (currentScene === 6) {
      if (e.key === "ArrowRight") changeDeck(1);
      else if (e.key === "ArrowLeft") changeDeck(-1);
    }
  });

  document.getElementById("startSurpriseBtn").addEventListener("click", () => {
    SFX.sparkle();
    goToScene(2);
  });
}

/* ============================================================
   PAGE 8: INTERACTIVE ENVELOPE, PARAGRAPH REVEAL & VIRTUAL HUG
   ============================================================ */
function initFinaleInteractions() {
  const trailsWrap = document.getElementById("finaleTrails");
  trailsWrap.innerHTML = "";
  const trailGlyphs = ["✨", "💛", "🤍", "🥹", "⋆"];
  for (let i = 0; i < 16; i++) {
    const g = document.createElement("span");
    g.className = "finale-trail-glyph";
    g.textContent = trailGlyphs[i % trailGlyphs.length];
    g.style.cssText = `left:${4 + Math.random() * 92}%;--ft-size:${14 + Math.random() * 14}px;--ft-dur:${10 + Math.random() * 9}s;--ft-delay:${Math.random() * 10}s`;
    trailsWrap.appendChild(g);
  }

  const envelopeBtn = document.getElementById("envelopeSealBtn");
  const letterCard = document.getElementById("letterCard");
  const letterBody = document.getElementById("letterBody");
  const readAllBtn = document.getElementById("readAllBtn");
  const hugBtn = document.getElementById("virtualHugBtn");
  const hugMsg = document.getElementById("hugResponseMsg");

  const paragraphs = (SITE_CONFIG.personalNote || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  letterBody.innerHTML = "";
  const paraEls = paragraphs.map((text) => {
    const p = document.createElement("p");
    p.className = "letter-para";
    p.textContent = text;
    letterBody.appendChild(p);
    return p;
  });

  let revealTimers = [];
  let letterOpened = false;

  function showAllParagraphs() {
    revealTimers.forEach((id) => clearTimeout(id));
    revealTimers = [];
    paraEls.forEach((el) => el.classList.add("is-shown"));
    readAllBtn.classList.add("hidden");
  }

  envelopeBtn.addEventListener("click", () => {
    if (letterOpened) return;
    letterOpened = true;
    SFX.sparkle();
    envelopeBtn.setAttribute("aria-expanded", "true");
    envelopeBtn.classList.add("is-open");
    launchConfetti(0.65, 0.45, 55, 0.85);

    setTimeout(() => {
      letterCard.classList.remove("is-sealed");
      letterCard.classList.add("is-revealed");
      paraEls.forEach((el, idx) => {
        const id = setTimeout(() => {
          el.classList.add("is-shown");
          if (idx === paraEls.length - 1) readAllBtn.classList.add("hidden");
        }, 280 + idx * 780);
        revealTimers.push(id);
      });
    }, 420);
  });

  readAllBtn.addEventListener("click", showAllParagraphs);

  hugBtn.addEventListener("click", () => {
    SFX.fanfare();
    hugMsg.textContent = SITE_CONFIG.finaleScene.hugResponse || "Hug received! Forever your partner in crime. 🥹🤍";
    hugMsg.classList.remove("hidden");
    launchConfetti(0.5, 0.55, 90, 1.0);
    setTimeout(() => launchConfetti(0.7, 0.45, 55, 0.85), 180);
  });
}

/* ============================================================
   BOOT
   ============================================================ */
initAmbientSky();
hydrateConfig();
initCake();
initBalloons();
initFriendshipBand();
initMemoriesScene();
initWishesScene();
bindGlobalEvents();
