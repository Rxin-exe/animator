// The canvas animation loop. The renderer is kept out of Lustre's virtual DOM:
// Gleam computes the full curve of every path once (whenever the code or
// `shape_slider` changes) and pushes it here via `setDrawing`. A single
// requestAnimationFrame loop owns the clock and, each frame, reveals a growing
// prefix of the precomputed points straight to the 2D context. So per frame
// there is no geometry work and no vdom diffing — just canvas strokes — which
// is what lets many paths animate at high frames per second.
//
// Values cross the Gleam/JS boundary directly — no JSON: a Gleam record arrives
// as an object with named fields, and a Gleam list is iterable.


let canvas = null;
let ctx = null;
// { paths: [{ pts, thickness, color, start, end, fill_mode, fill_color, fill_color2, closed }] }
let drawing = null;
let rate = 1; // a multiple of normal speed; negative plays the drawing backward
let clock = 0; // the drawing's time, in tenths of a second, in [0, endClock]
let lastTs = 0;
let running = false;
let framesWithoutCanvas = 0;
// Post-finish wave: displace finished strokes so lines ripple.
let waveOn = false;
let waveTime = 0; // seconds of wave motion
// Post-finish ink physics: sag, drip, and occasional snaps.
let inkOn = false;
let allowDistort = true; // false while baking flood-fill barriers
// Visual style pack (classic / neon / watercolor / blueprint).
let styleName = "classic";
const STYLES = {
  classic: {
    glow: 0,
    strokeAlpha: 1,
    fillAlpha: 0.82,
    waveAmp: 22,
    soft: 0,
    grid: false,
  },
  neon: {
    glow: 14,
    strokeAlpha: 1,
    fillAlpha: 0.75,
    waveAmp: 30,
    soft: 0,
    grid: false,
  },
  watercolor: {
    glow: 0,
    strokeAlpha: 0.55,
    fillAlpha: 0.4,
    waveAmp: 16,
    soft: 1.8,
    grid: false,
  },
  blueprint: {
    glow: 0,
    strokeAlpha: 0.92,
    fillAlpha: 0.22,
    waveAmp: 8,
    soft: 0,
    grid: true,
  },
};
// Paint-bucket / eraser ops for visually closed pockets (e.g. string art).
// Fills are rasterized once onto fillLayer and composited each frame — flooding
// every animation frame was far too slow for dense line art.
// Ops: { kind:'fill'|'erase', nx, ny, hue1?, hue2?, gradient? } in normalized CSS coords.
let paintOps = [];
let fillAllMode = false; // True after Auto gradients: color every interior pocket
let fillLayer = null; // offscreen canvas with cached fills (no strokes)
let fillLayerDirty = true;
let fillLayerW = 0;
let fillLayerH = 0;
let exporting = false;
// Replication challenge: match a target drawing's ink silhouette.
let challenge = null; // { name, paths, mask, maskW, maskH, bestPct, lastPct }

const TENTHS_PER_SECOND = 10;
const CHALLENGE_BESTS_KEY = "animator-challenge-bests";
// How many frames (about 10 seconds' worth) to wait for the canvas to appear
// before reporting that it hasn't.
const MAX_FRAMES_WITHOUT_CANVAS = 600;

// Replace the drawing being animated. `pathList` is the List(RenderPath) built
// by render.gleam; each path's points are packed into a flat Float64Array so
// the per-frame draw loop touches only contiguous numbers.
export function setDrawing(pathList) {
  const paths = [];
  for (const p of pathList) {
    const flat = [];
    for (const q of p.points) flat.push(q.x, q.y);
    const n = flat.length / 2;
    paths.push({
      pts: new Float64Array(flat),
      thickness: p.thickness,
      color: p.color,
      start: p.start,
      end: p.end,
      fill_mode: p.fill_mode || "none",
      fill_color: p.fill_color || "",
      fill_color2: p.fill_color2 || "",
      closed: !!p.closed,
      pivot_x: p.pivot_x || 0,
      pivot_y: p.pivot_y || 0,
      base_angle: p.base_angle || 0,
      spin_rate: p.spin_rate || 0,
      inkOx: new Float64Array(n),
      inkOy: new Float64Array(n),
      inkVx: new Float64Array(n),
      inkVy: new Float64Array(n),
    });
  }
  // Keep the current clock across drawing swaps: dragging the shape slider on an
  // already-finished drawing shows the new shape complete, rather than restarting.
  // `endClock` is the moment the last path finishes drawing, past which the frame
  // loop holds time still (see frame).
  drawing = { paths, endClock: drawingEndClock(paths) };
  fillLayerDirty = true;
  if (!running) {
    running = true;
    lastTs = performance.now();
    requestAnimationFrame(frame);
  }
}

// The clock at which every path has fully drawn — the largest per-path finish
// time (u = 1). A path finishes at its `end` time, or right at `start` when it
// has no positive duration (end ≤ start, an instant path). An empty drawing
// has nothing to finish, so time runs on unbounded (Infinity).
function drawingEndClock(paths) {
  let end = Infinity;
  for (const p of paths) {
    const finish = Math.max(p.start, p.end);
    end = end === Infinity ? finish : Math.max(end, finish);
  }
  return end;
}

export function setSpeed(r) {
  rate = r;
}

// Jump the animation back to the start (empty canvas).
export function resetClock() {
  clock = 0;
  waveTime = 0;
}

/// Toggle post-finish wave distortion of the drawn lines.
export function setWave(on) {
  waveOn = !!on;
  if (!waveOn) waveTime = 0;
}

/// Toggle post-finish ink physics (sag / drip / snap).
export function setInk(on) {
  inkOn = !!on;
  if (!inkOn && drawing) resetInkState(drawing.paths);
}

/// Apply a named visual style pack.
export function setStyle(name) {
  styleName = STYLES[name] ? name : "classic";
}

function style() {
  return STYLES[styleName] || STYLES.classic;
}

function resetInkState(paths) {
  for (const p of paths) {
    if (!p.inkOx) continue;
    p.inkOx.fill(0);
    p.inkOy.fill(0);
    p.inkVx.fill(0);
    p.inkVy.fill(0);
  }
}

/// Best finish time in ms for a challenge target, or 0 if none.
export function getChallengeBest(targetName) {
  const bests = loadChallengeBests();
  const v = bests[targetName];
  return typeof v === "number" && v > 0 ? v : 0;
}

export function getChallengeElapsed() {
  return challenge ? challenge.elapsedMs : 0;
}

/// Begin a replication challenge with a hollow ghost of pathList.
export function startChallenge(pathList, targetName) {
  const name = targetName || "target";
  const paths = listToPaths(pathList);
  challenge = {
    name,
    paths,
    mask: null,
    maskW: 0,
    maskH: 0,
    bestMs: getChallengeBest(name),
    lastPct: 0,
    elapsedMs: 0,
    running: true,
    completed: false,
    isPb: false,
  };
  rebuildChallengeMask();
}

export function clearChallenge() {
  challenge = null;
}

export function after(ms, cb) {
  globalThis.setTimeout(cb, ms);
}

/// Compare the attempt to the target silhouette; returns match percent 0–100.
/// At ≥70% the timer stops and a faster time becomes the personal best.
export function scoreChallenge() {
  if (!challenge || !findCanvas()) return 0;
  ensureSize();
  const w = canvas.width;
  const h = canvas.height;
  rebuildChallengeMask();
  if (!challenge.mask) return 0;
  const mine = rasterizePathsInk(drawing ? drawing.paths : [], w, h);
  const pct = inkOverlapPercent(challenge.mask, mine);
  challenge.lastPct = pct;
  if (pct >= 70 && challenge.running) {
    challenge.running = false;
    challenge.completed = true;
    if (challenge.bestMs <= 0 || challenge.elapsedMs < challenge.bestMs) {
      challenge.isPb = true;
      challenge.bestMs = challenge.elapsedMs;
      saveChallengeBest(challenge.name, challenge.elapsedMs);
    }
  }
  return pct;
}

function listToPaths(pathList) {
  const paths = [];
  for (const p of pathList) {
    const flat = [];
    for (const q of p.points) flat.push(q.x, q.y);
    const n = flat.length / 2;
    paths.push({
      pts: new Float64Array(flat),
      thickness: p.thickness,
      color: p.color,
      start: p.start,
      end: p.end,
      fill_mode: p.fill_mode || "none",
      fill_color: p.fill_color || "",
      fill_color2: p.fill_color2 || "",
      closed: !!p.closed,
      pivot_x: p.pivot_x || 0,
      pivot_y: p.pivot_y || 0,
      base_angle: p.base_angle || 0,
      spin_rate: 0, // freeze spin for a stable target silhouette
      inkOx: new Float64Array(n),
      inkOy: new Float64Array(n),
      inkVx: new Float64Array(n),
      inkVy: new Float64Array(n),
    });
  }
  return paths;
}

function loadChallengeBests() {
  try {
    const raw = globalThis.localStorage.getItem(CHALLENGE_BESTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveChallengeBest(key, ms) {
  try {
    const bests = loadChallengeBests();
    bests[key] = ms;
    globalThis.localStorage.setItem(CHALLENGE_BESTS_KEY, JSON.stringify(bests));
  } catch (error) {
    console.error(`Couldn't save challenge best: ${error.message}`);
  }
}

function formatChallengeTime(ms) {
  return (Math.max(0, ms) / 1000).toFixed(2) + "s";
}

function rebuildChallengeMask() {
  if (!challenge || !canvas) return;
  const w = canvas.width;
  const h = canvas.height;
  if (w < 2 || h < 2) return;
  if (
    challenge.mask &&
    challenge.maskW === w &&
    challenge.maskH === h
  ) {
    return;
  }
  challenge.mask = rasterizePathsInk(challenge.paths, w, h);
  challenge.maskW = w;
  challenge.maskH = h;
}

function rasterizePathsInk(paths, w, h) {
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const c = off.getContext("2d");
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = "#000";
  c.fillRect(0, 0, w, h);
  c.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  c.lineCap = "round";
  c.lineJoin = "round";
  const prevDistort = allowDistort;
  allowDistort = false;
  for (const p of paths) {
    withPathTransform(c, p, () => drawInkSilhouette(c, p));
  }
  allowDistort = prevDistort;
  const data = c.getImageData(0, 0, w, h).data;
  const mask = new Uint8Array(w * h);
  for (let i = 0; i < mask.length; i++) {
    mask[i] = data[i * 4] > 40 ? 1 : 0;
  }
  return mask;
}

function drawInkSilhouette(c, p) {
  const pts = p.pts;
  const count = pts.length / 2;
  if (count < 2) return;
  c.beginPath();
  c.moveTo(pts[0], pts[1]);
  for (let i = 1; i < count; i++) c.lineTo(pts[2 * i], pts[2 * i + 1]);
  // Scoring mask includes fills so solid shapes still count.
  if (p.closed) {
    c.closePath();
    if (p.fill_mode && p.fill_mode !== "none") {
      c.fillStyle = "#fff";
      c.fill();
    }
  }
  c.strokeStyle = "#fff";
  c.lineWidth = Math.max(2, p.thickness || 2);
  c.stroke();
}

function inkOverlapPercent(a, b) {
  const n = Math.min(a.length, b.length);
  let inter = 0;
  let uni = 0;
  for (let i = 0; i < n; i++) {
    const av = a[i];
    const bv = b[i];
    if (av | bv) uni += 1;
    if (av & bv) inter += 1;
  }
  if (uni === 0) return 0;
  return Math.round((1000 * inter) / uni) / 10;
}

function drawChallengeOverlay(c, w, h) {
  if (!challenge) return;
  // Hollow ghost: strokes only (no fills), so the attempt canvas stays readable.
  c.save();
  c.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  c.lineCap = "round";
  c.lineJoin = "round";
  c.globalAlpha = 0.45;
  c.strokeStyle = "#7ec8ff";
  c.setLineDash([10, 8]);
  const prevDistort = allowDistort;
  allowDistort = false;
  for (const p of challenge.paths) {
    withPathTransform(c, p, () => {
      const pts = p.pts;
      const count = pts.length / 2;
      if (count < 2) return;
      c.beginPath();
      c.moveTo(pts[0], pts[1]);
      for (let i = 1; i < count; i++) c.lineTo(pts[2 * i], pts[2 * i + 1]);
      if (p.closed) c.closePath();
      c.lineWidth = Math.max(1.5, (p.thickness || 2) * 0.85);
      c.stroke();
    });
  }
  allowDistort = prevDistort;
  c.setLineDash([]);
  c.restore();

  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  const pad = 12;
  c.fillStyle = "rgba(10, 10, 20, 0.75)";
  c.fillRect(pad - 4, pad - 4, Math.min(w - pad * 2 + 8, 380), 56);
  c.font = "600 13px system-ui, sans-serif";
  c.fillStyle = "#e8d8b0";
  const status = challenge.completed
    ? challenge.isPb
      ? "PB!"
      : "Done"
    : "Replicate";
  c.fillText(status + " · " + challenge.name, pad, pad + 14);
  c.fillStyle = "#7ec8ff";
  const time = formatChallengeTime(challenge.elapsedMs);
  const best =
    challenge.bestMs > 0 ? formatChallengeTime(challenge.bestMs) : "—";
  const match =
    challenge.lastPct > 0 ? challenge.lastPct.toFixed(1) + "%" : "check to score";
  c.fillText(time + "   best " + best + "   " + match, pad, pad + 36);
  c.restore();
}

/// Record the canvas to a downloaded WebM (playthrough + a short effects tail).
export function exportVideo() {
  if (!canvas || exporting || !drawing) return;
  let mime = "video/webm;codecs=vp9";
  if (!window.MediaRecorder || !MediaRecorder.isTypeSupported(mime)) {
    mime = "video/webm";
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported(mime)) {
      console.error("WebM recording is not supported in this browser.");
      return;
    }
  }
  exporting = true;
  const stream = canvas.captureStream(30);
  const chunks = [];
  const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 4_000_000 });
  rec.ondataavailable = (e) => {
    if (e.data && e.data.size) chunks.push(e.data);
  };
  rec.onstop = () => {
    exporting = false;
    const blob = new Blob(chunks, { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "animator-export.webm";
    a.click();
    URL.revokeObjectURL(url);
  };
  const savedRate = rate;
  const savedClock = clock;
  const savedWave = waveTime;
  clock = 0;
  waveTime = 0;
  rate = Math.max(Math.abs(savedRate) || 1, 1);
  const playSecs = drawing.endClock / (rate * TENTHS_PER_SECOND);
  const tail = waveOn || inkOn ? 4.0 : 0.6;
  rec.start(100);
  setTimeout(() => {
    try {
      rec.stop();
    } catch (_) {}
    rate = savedRate;
    clock = savedClock;
    waveTime = savedWave;
  }, Math.ceil((playSecs + tail) * 1000));
}

/// Add a paint-bucket fill. nx/ny are 0–1 fractions of the canvas CSS box.
/// Keeps existing Auto gradients: rebuild bakes them into paintOps first.
export function addFloodFill(nx, ny, hue1, hue2, gradient) {
  paintOps.push({
    kind: "fill",
    nx: clamp(nx, 0, 1),
    ny: clamp(ny, 0, 1),
    hue1,
    hue2,
    gradient: !!gradient,
  });
  fillLayerDirty = true;
}

/// Erase the filled pocket under a click (paint-bucket / Auto fills only).
export function eraseFloodFill(nx, ny) {
  paintOps.push({
    kind: "erase",
    nx: clamp(nx, 0, 1),
    ny: clamp(ny, 0, 1),
  });
  fillLayerDirty = true;
}

export function clearFloodFills() {
  paintOps = [];
  fillAllMode = false;
  fillLayerDirty = true;
  fillLayer = null;
}

/// Fill every interior pocket (not the outside background) with a random
/// gradient. `count` is ignored — kept so the Gleam FFI arity stays stable.
export function autoRandomFloodFills(_count) {
  paintOps = [];
  fillAllMode = true;
  fillLayerDirty = true;
}

function frame(ts) {
  // Cap dt so a backgrounded/paused tab can't jump the clock far ahead.
  const dt = Math.min((ts - lastTs) / 1000, 0.1);
  lastTs = ts;
  // The clock runs forward, each path drawing in over its window and then
  // staying; there is no loop back to an empty canvas. It is bounded at both
  // ends: reverse rewinds only as far as the start (0), and forward stops the
  // instant the last path has fully drawn (endClock), so time never runs on past
  // a finished drawing.
  clock += dt * rate * TENTHS_PER_SECOND;
  if (drawing) clock = clamp(clock, 0, drawing.endClock);
  if (challenge && challenge.running) challenge.elapsedMs += dt * 1000;
  // Wave / ink keep moving after the drawing finishes.
  if (drawingFinished()) {
    if (waveOn) waveTime += dt;
    if (inkOn) stepInkPhysics(dt);
  }
  render();
  requestAnimationFrame(frame);
}

function drawingFinished() {
  return (
    drawing &&
    Number.isFinite(drawing.endClock) &&
    clock >= drawing.endClock
  );
}

// Match the backing store to the element's CSS size (× device pixel ratio) so
// the drawing stays crisp; only touched when the size actually changes.
function ensureSize() {
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
    canvas.width = w;
    canvas.height = h;
    fillLayerDirty = true;
    if (challenge) {
      challenge.mask = null;
      challenge.maskW = 0;
      challenge.maskH = 0;
    }
  }
}

// Find the page's canvas, which Lustre can add to the page after the first drawing
// arrives. Returns whether it is there.
function findCanvas() {
  const el = document.getElementById("animation-canvas");
  if (!el) {
    framesWithoutCanvas += 1;
    if (framesWithoutCanvas === MAX_FRAMES_WITHOUT_CANVAS) {
      console.error('The page has no <canvas id="animation-canvas"> element to draw on.');
    }
    return false;
  }
  if (el !== canvas) {
    canvas = el;
    ctx = canvas.getContext("2d");
  }
  return true;
}

function render() {
  if (!findCanvas()) return;
  ensureSize();
  const w = canvas.width;
  const h = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  drawStyleBackdrop(ctx, w, h);

  // Draw functions work in a 0..1000 world centred on the origin: scale it to
  // fill the canvas and translate (0, 0) to the middle, so positive coordinates
  // run toward the bottom-right corner.
  ctx.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // 1) Path fills from Gleam shapes (under the paint-bucket layer).
  if (drawing) {
    for (const p of drawing.paths) {
      if (clock >= p.start) {
        const u = penU(p);
        withPathTransform(ctx, p, () => drawUpToU(ctx, p, u, "fill"));
      }
    }
  }

  // 2) Paint-bucket / Auto fills sit above shape fills so recoloring is visible,
  //    then strokes are drawn on top.
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (fillAllMode || paintOps.length > 0) {
    // Spinning paths move barriers every frame — don't keep a stale cache.
    if (drawingHasSpin()) fillLayerDirty = true;
    rebuildFillLayerIfNeeded(w, h);
    if (fillLayer) {
      ctx.globalAlpha = style().fillAlpha;
      ctx.drawImage(fillLayer, 0, 0);
      ctx.globalAlpha = 1;
    }
  }

  // 3) Strokes (and unfilled progressive drawing) on top.
  ctx.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (drawing) {
    for (const p of drawing.paths) {
      // Each path is revealed by a parameter u ∈ [0, 1] that advances at a steady
      // rate. A path is complete once u reaches 1.
      const u = penU(p);
      // `u` clamps to 0 both before a path starts and at the very instant it
      // does, so it can't tell "not yet" from "just begun". Gate on the start
      // time instead, so a just-begun path is shown at rest at u = 0
      // rather than staying hidden until the clock advances.
      if (clock >= p.start) {
        withPathTransform(ctx, p, () => drawUpToU(ctx, p, u, "stroke"));
      }
    }
  }

  if (challenge) drawChallengeOverlay(ctx, w, h);
}

function drawStyleBackdrop(c, w, h) {
  const s = style();
  if (styleName === "neon") {
    c.fillStyle = "#050510";
    c.fillRect(0, 0, w, h);
  } else if (styleName === "watercolor") {
    c.fillStyle = "#f3efe6";
    c.fillRect(0, 0, w, h);
  } else if (styleName === "blueprint") {
    c.fillStyle = "#0b2a4a";
    c.fillRect(0, 0, w, h);
    if (s.grid) {
      c.strokeStyle = "rgba(120, 180, 255, 0.18)";
      c.lineWidth = 1;
      const step = Math.max(24, Math.floor(Math.min(w, h) / 20));
      c.beginPath();
      for (let x = 0; x <= w; x += step) {
        c.moveTo(x + 0.5, 0);
        c.lineTo(x + 0.5, h);
      }
      for (let y = 0; y <= h; y += step) {
        c.moveTo(0, y + 0.5);
        c.lineTo(w, y + 0.5);
      }
      c.stroke();
    }
  }
}

function drawingHasSpin() {
  if (!drawing) return false;
  for (const p of drawing.paths) {
    if (p.spin_rate) return true;
  }
  return false;
}

function pathAngle(p) {
  return (p.base_angle || 0) + (p.spin_rate || 0) * clock;
}

function withPathTransform(c, p, drawFn) {
  const angle = pathAngle(p);
  if (!angle) {
    drawFn();
    return;
  }
  const px = p.pivot_x || 0;
  const py = p.pivot_y || 0;
  c.save();
  c.translate(px, py);
  c.rotate((angle * Math.PI) / 180);
  c.translate(-px, -py);
  drawFn();
  c.restore();
}

// How much of a path is revealed now: its parameter u ∈ [0, 1], advancing
// linearly from its start time to its end time — 0 before it starts, 1 once
// done. A path with no positive duration (end ≤ start) appears complete the
// moment it starts.
function penU(p) {
  const duration = p.end - p.start;
  if (duration <= 0) return clock >= p.start ? 1 : 0;
  const u = (clock - p.start) / duration;
  return u < 0 ? 0 : u > 1 ? 1 : u;
}

function clamp(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

function effectsActive() {
  return allowDistort && drawingFinished() && (waveOn || inkOn);
}

function stepInkPhysics(dt) {
  if (!drawing) return;
  for (const p of drawing.paths) {
    const n = p.inkOx ? p.inkOx.length : 0;
    for (let i = 0; i < n; i++) {
      // Gravity drip + spring back toward the original stroke.
      p.inkVy[i] += 90 * dt;
      p.inkVx[i] += -p.inkOx[i] * 4.5 * dt;
      p.inkVy[i] += -p.inkOy[i] * 3.2 * dt;
      p.inkVx[i] *= Math.pow(0.92, dt * 60);
      p.inkVy[i] *= Math.pow(0.94, dt * 60);
      // Occasional rubber-band snap.
      if (Math.random() < 0.0015) {
        p.inkVx[i] += (Math.random() - 0.5) * 260;
        p.inkVy[i] -= Math.random() * 140;
      }
      p.inkOx[i] += p.inkVx[i] * dt;
      p.inkOy[i] += p.inkVy[i] * dt;
      if (p.inkOy[i] > 140) {
        p.inkOy[i] = 140;
        p.inkVy[i] *= -0.35;
      }
    }
  }
}

/// Displace a world-space point with wave and/or ink physics.
function distortPoint(p, idx, x, y) {
  if (!effectsActive()) return [x, y];
  let dx = 0;
  let dy = 0;
  if (waveOn) {
    const t = waveTime;
    const amp = style().waveAmp;
    dx +=
      Math.sin(y * 0.012 + t * 2.1) * amp * 0.45 +
      Math.sin(x * 0.008 + y * 0.01 + t * 1.3) * amp * 0.25;
    dy +=
      Math.sin(x * 0.014 + t * 2.4) * amp +
      Math.sin(y * 0.009 + t * 1.6) * amp * 0.35;
  }
  if (inkOn && p && p.inkOx && idx >= 0 && idx < p.inkOx.length) {
    dx += p.inkOx[idx];
    dy += p.inkOy[idx];
  }
  return [x + dx, y + dy];
}

function pathBounds(p) {
  const pts = p.pts;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (let i = 0; i < pts.length; i += 2) {
    const [x, y] = distortPoint(p, i / 2, pts[i], pts[i + 1]);
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  return { minX, minY, maxX, maxY };
}

function fillStyleFor(c, p) {
  if (p.fill_mode === "solid") return p.fill_color;
  if (p.fill_mode === "gradient") {
    const { minX, minY, maxX, maxY } = pathBounds(p);
    const g = c.createLinearGradient(minX, minY, maxX, maxY);
    g.addColorStop(0, p.fill_color || "#fff");
    g.addColorStop(1, p.fill_color2 || p.fill_color || "#fff");
    return g;
  }
  return null;
}

function strokeColorFor(p) {
  if (styleName === "neon") return p.color === "white" ? "#7cf0ff" : p.color;
  if (styleName === "blueprint") return "#9fd0ff";
  if (styleName === "watercolor") return p.color === "white" ? "#4a5560" : p.color;
  return p.color;
}

// Stroke/fill the first `u` fraction of a path's polyline, interpolating the
// final partial segment so the curve reveals smoothly rather than a vertex at
// a time. `part` is "fill", "stroke", or "both" (default).
function drawUpToU(c, p, u, part = "both") {
  const pts = p.pts;
  const count = pts.length / 2;
  if (count < 2) return;
  const segs = count - 1;
  const f = u * segs;
  const k = Math.min(segs, Math.floor(f));
  const [x0, y0] = distortPoint(p, 0, pts[0], pts[1]);
  c.beginPath();
  c.moveTo(x0, y0);
  for (let i = 1; i <= k; i++) {
    const [x, y] = distortPoint(p, i, pts[2 * i], pts[2 * i + 1]);
    c.lineTo(x, y);
  }
  const frac = f - k;
  if (k < segs && frac > 0) {
    const ax = pts[2 * k];
    const ay = pts[2 * k + 1];
    const bx = pts[2 * k + 2];
    const by = pts[2 * k + 3];
    const [x, y] = distortPoint(
      p,
      k,
      ax + (bx - ax) * frac,
      ay + (by - ay) * frac,
    );
    c.lineTo(x, y);
  }

  const fullyDrawn = u >= 1;
  const doFill = part === "fill" || part === "both";
  const doStroke = part === "stroke" || part === "both";
  const s = style();

  if (doFill && p.closed && fullyDrawn) {
    c.closePath();
    const fill = fillStyleFor(c, p);
    if (fill) {
      c.save();
      c.globalAlpha = s.fillAlpha;
      c.fillStyle = fill;
      c.fill();
      c.restore();
    }
  }

  if (doStroke) {
    c.save();
    c.globalAlpha = s.strokeAlpha;
    c.lineWidth = p.thickness;
    c.strokeStyle = strokeColorFor(p);
    if (s.glow > 0) {
      c.shadowBlur = s.glow;
      c.shadowColor = strokeColorFor(p);
    }
    if (s.soft > 0) c.filter = `blur(${s.soft}px)`;
    c.stroke();
    // Neon: second tighter pass for a hot core.
    if (styleName === "neon") {
      c.shadowBlur = 0;
      c.globalAlpha = 1;
      c.lineWidth = Math.max(0.8, p.thickness * 0.35);
      c.strokeStyle = "#ffffff";
      c.stroke();
    }
    c.restore();
  }
}

function isBarrierPixel(data, idx) {
  // Barriers are opaque stroke ink. Ignore near-transparent antialias fringes.
  return data[idx + 3] >= 20;
}

function rebuildFillLayerIfNeeded(w, h) {
  if (!fillLayerDirty && fillLayer && fillLayerW === w && fillLayerH === h) {
    return;
  }
  if (w < 2 || h < 2) return;

  if (!fillLayer) fillLayer = document.createElement("canvas");
  fillLayer.width = w;
  fillLayer.height = h;
  fillLayerW = w;
  fillLayerH = h;
  const fctx = fillLayer.getContext("2d");
  fctx.setTransform(1, 0, 0, 1, 0, 0);
  fctx.clearRect(0, 0, w, h);

  // Barriers = fully drawn strokes only (not path fills). Shape interiors stay
  // floodable so the bucket can recolor a clicked filled shape.
  if (drawing) {
    fctx.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
    fctx.lineCap = "round";
    fctx.lineJoin = "round";
    allowDistort = false;
    for (const p of drawing.paths) {
      withPathTransform(fctx, p, () => drawUpToU(fctx, p, 1, "stroke"));
    }
    allowDistort = true;
    fctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  const image = fctx.getImageData(0, 0, w, h);
  const data = image.data;
  const exterior = new Uint8Array(w * h);

  // Outside background: anything reachable from the canvas border.
  markExterior(data, w, h, exterior);

  const out = fctx.createImageData(w, h);
  const od = out.data;

  // Pending bucket/eraser clicks applied after an Auto bake (if any).
  const pendingOps = paintOps;

  if (fillAllMode) {
    // Bake every interior pocket into stable fill ops so later bucket clicks
    // don't wipe the Auto gradients.
    const baked = [];
    const visited = new Uint8Array(exterior);
    const step = Math.max(2, Math.floor(Math.min(w, h) / 200));
    for (let y = 1; y < h - 1; y += step) {
      for (let x = 1; x < w - 1; x += step) {
        const i = y * w + x;
        if (visited[i] || isBarrierPixel(data, i * 4)) continue;
        const hue1 = Math.random() * 360;
        const hue2 = (hue1 + 40 + Math.random() * 140) % 360;
        const painted = floodInto(
          data,
          od,
          visited,
          w,
          h,
          x,
          y,
          { hue1, hue2, gradient: true },
          true,
        );
        if (!painted) continue;
        baked.push({
          kind: "fill",
          nx: x / Math.max(1, w - 1),
          ny: y / Math.max(1, h - 1),
          hue1,
          hue2,
          gradient: true,
        });
      }
    }
    paintOps = baked.concat(pendingOps);
    fillAllMode = false;
    for (const op of pendingOps) {
      applyPaintOp(data, od, exterior, w, h, op);
    }
  } else {
    for (const op of paintOps) {
      applyPaintOp(data, od, exterior, w, h, op);
    }
  }

  fctx.clearRect(0, 0, w, h);
  fctx.putImageData(out, 0, 0);
  fillLayerDirty = false;
}

function applyPaintOp(data, od, exterior, w, h, op) {
  if (op.kind === "erase") {
    erasePocket(data, od, exterior, w, h, op.nx, op.ny);
    return;
  }
  const visited = new Uint8Array(exterior);
  const seed = findFloodSeed(data, visited, w, h, op.nx, op.ny);
  if (!seed) return;
  floodInto(data, od, visited, w, h, seed.x, seed.y, op, true);
}

/// Prefer the exact click pixel; if it lands on a stroke, spiral outward a bit
/// so "clicking a shape" still paints its interior.
function findFloodSeed(data, visited, w, h, nx, ny) {
  const cx = Math.floor(clamp(nx, 0, 1) * (w - 1));
  const cy = Math.floor(clamp(ny, 0, 1) * (h - 1));
  const tryAt = (x, y) => {
    if (x < 1 || y < 1 || x >= w - 1 || y >= h - 1) return null;
    const i = y * w + x;
    if (visited[i] || isBarrierPixel(data, i * 4)) return null;
    return { x, y };
  };
  const exact = tryAt(cx, cy);
  if (exact) return exact;
  const maxR = Math.max(8, Math.floor(Math.min(w, h) * 0.03));
  for (let r = 1; r <= maxR; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const hit = tryAt(cx + dx, cy + dy);
        if (hit) return hit;
      }
    }
  }
  return null;
}

function markExterior(data, w, h, visited) {
  const stack = [];
  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const i = y * w + x;
    if (visited[i] || isBarrierPixel(data, i * 4)) return;
    visited[i] = 1;
    stack.push(x, y);
  };
  for (let x = 0; x < w; x++) {
    push(x, 0);
    push(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    push(0, y);
    push(w - 1, y);
  }
  while (stack.length) {
    const y = stack.pop();
    const x = stack.pop();
    push(x + 1, y);
    push(x - 1, y);
    push(x, y + 1);
    push(x, y - 1);
  }
}

function erasePocket(src, dst, exterior, w, h, nx, ny) {
  const seed = findFloodSeed(src, exterior, w, h, nx, ny);
  if (!seed) return;
  const seen = new Uint8Array(exterior);
  const stack = [seed.x, seed.y];
  while (stack.length) {
    const y = stack.pop();
    const x = stack.pop();
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    const i = y * w + x;
    if (seen[i]) continue;
    const idx = i * 4;
    if (isBarrierPixel(src, idx)) continue;
    seen[i] = 1;
    dst[idx] = 0;
    dst[idx + 1] = 0;
    dst[idx + 2] = 0;
    dst[idx + 3] = 0;
    stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
  }
}

function floodInto(src, dst, visited, w, h, sx, sy, fill, skipHuge) {
  const stack = [sx, sy];
  const pixels = [];
  let minX = sx;
  let maxX = sx;

  while (stack.length) {
    const y = stack.pop();
    const x = stack.pop();
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    const i = y * w + x;
    if (visited[i]) continue;
    const idx = i * 4;
    if (isBarrierPixel(src, idx)) continue;
    visited[i] = 1;
    pixels.push(i);
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
  }

  if (pixels.length === 0) return false;
  // Huge region is almost certainly exterior leakage.
  if (skipHuge && pixels.length > w * h * 0.35) return false;

  const span = Math.max(1, maxX - minX);
  for (const i of pixels) {
    const x = i % w;
    const idx = i * 4;
    let hue = fill.hue1;
    if (fill.gradient) {
      hue = fill.hue1 + (fill.hue2 - fill.hue1) * ((x - minX) / span);
    }
    const c = hslToRgb(hue, 0.75, 0.55);
    dst[idx] = c[0];
    dst[idx + 1] = c[1];
    dst[idx + 2] = c[2];
    dst[idx + 3] = 210;
  }
  return true;
}

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((b + m) * 255),
  ];
}
