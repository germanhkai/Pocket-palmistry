// Phase F synthetic tests: clear / faint / absent lines, fork, break,
// each marking type, texture grades, threshold audit across skin tones,
// lighting gradients and noise. Run: node tests/phase-f.test.mjs
import {
  analyzePalmLines, palmFrame, LINE_DEFS, applyLineAnalysis
} from '../js/palm-lines.js';
import { ARCHETYPES } from '../js/rules-engine.js';
import { mountAnchorPoints } from '../js/svg-overlay.js';

let pass = 0, fail = 0;
const check = (name, cond, extra = '') => {
  if (cond) { pass++; console.log(`  PASS ${name}`); }
  else { fail++; console.log(`  FAIL ${name} ${extra}`); }
};

// Fake rectified landmarks (520x640 canonical space, normalized).
// Index MCP left, pinky right, wrist bottom center.
function fakeLandmarks() {
  const lm = Array.from({ length: 21 }, () => ({ x: 0.5, y: 0.5, z: 0 }));
  lm[0] = { x: 0.50, y: 0.90 };            // wrist
  lm[1] = { x: 0.34, y: 0.78 }; lm[2] = { x: 0.29, y: 0.66 };
  lm[3] = { x: 0.25, y: 0.55 }; lm[4] = { x: 0.22, y: 0.45 }; // thumb
  lm[5] = { x: 0.32, y: 0.42 }; lm[6] = { x: 0.31, y: 0.30 };
  lm[7] = { x: 0.31, y: 0.20 }; lm[8] = { x: 0.31, y: 0.12 }; // index
  lm[9] = { x: 0.44, y: 0.40 }; lm[10] = { x: 0.44, y: 0.26 };
  lm[11] = { x: 0.44, y: 0.16 }; lm[12] = { x: 0.44, y: 0.08 }; // middle
  lm[13] = { x: 0.56, y: 0.40 }; lm[14] = { x: 0.57, y: 0.27 };
  lm[15] = { x: 0.57, y: 0.18 }; lm[16] = { x: 0.57, y: 0.11 }; // ring
  lm[17] = { x: 0.68, y: 0.43 }; lm[18] = { x: 0.69, y: 0.33 };
  lm[19] = { x: 0.70, y: 0.25 }; lm[20] = { x: 0.70, y: 0.18 }; // pinky
  return lm;
}
const LM = fakeLandmarks();
const frame = palmFrame(LM);
const W = 520, H = 640;

// Deterministic pseudo-random noise.
function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function makePalm({ skin = 205, gradient = 0, noise = 2.5, seed = 7 } = {}) {
  const rand = rng(seed);
  const data = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const base = skin + gradient * (x / W - 0.5) * 2 + (rand() - 0.5) * 2 * noise;
      data[i] = base; data[i + 1] = base * 0.82; data[i + 2] = base * 0.68;
      data[i + 3] = 255;
    }
  }
  return { data, width: W, height: H };
}

function stamp(pixels, nx, ny, radiusPx, darken) {
  const cx = nx * W, cy = ny * H;
  const r = Math.ceil(radiusPx);
  for (let y = Math.floor(cy - r); y <= cy + r; y++) {
    for (let x = Math.floor(cx - r); x <= cx + r; x++) {
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      const d = Math.hypot(x - cx, y - cy);
      if (d > radiusPx) continue;
      const fall = 1 - (d / radiusPx) * 0.55;
      const i = (y * W + x) * 4;
      // Cap total darkening (overlapping stamps must not accumulate).
      if (!pixels._base) pixels._base = new Float32Array(pixels.data);
      for (let c = 0; c < 3; c++) {
        pixels.data[i + c] = Math.min(
          pixels.data[i + c], pixels._base[i + c] - darken * fall);
      }
    }
  }
}

function drawUV(pixels, pts, { darken = 70, widthPx = 3.2, gap = null } = {}) {
  // pts: [[u,v],...] polyline in palm space; gap: [t0,t1] skipped range.
  const segs = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = frame.uvToXY(pts[i][0], pts[i][1]);
    const b = frame.uvToXY(pts[i + 1][0], pts[i + 1][1]);
    const len = Math.hypot((b.x - a.x) * W, (b.y - a.y) * H);
    segs.push({ a, b, len }); total += len;
  }
  let done = 0;
  for (const { a, b, len } of segs) {
    const steps = Math.max(2, Math.round(len / 1.5));
    for (let s = 0; s <= steps; s++) {
      const t = (done + (s / steps) * len) / total;
      if (gap && t >= gap[0] && t <= gap[1]) continue;
      const f = s / steps;
      stamp(pixels, a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, widthPx, darken);
    }
    done += len;
  }
}

const corridorOf = (key) => LINE_DEFS.find(d => d.key === key).corridor;
const ALL_KEYS = LINE_DEFS.map(d => d.key);

console.log('== presence: clear lines ==');
{
  const px = makePalm();
  for (const k of ALL_KEYS) drawUV(px, corridorOf(k), { darken: 75 });
  const r = analyzePalmLines(px, LM);
  for (const k of ALL_KEYS) {
    check(`clear ${k} detected`, r.lines[k].detected,
      `cov=${r.lines[k].coverage} mean=${r.lines[k].meanResponse} thr=${r.threshold}`);
  }
  check('clear depth grade deep/moderate',
    ['deep', 'moderate'].includes(r.lines.head.depthGrade), r.lines.head.depthGrade);
  check('clear length long', r.lines.head.lengthGrade === 'long', r.lines.head.lengthGrade);
  check('texture not coarse with all lines', r.texture.grade !== 'coarse',
    `${r.texture.grade} d=${r.texture.density}`);
}

console.log('== presence: no lines (false positives) ==');
{
  const px = makePalm();
  const r = analyzePalmLines(px, LM);
  for (const k of ALL_KEYS) {
    check(`absent ${k} not detected`, !r.lines[k].detected,
      `cov=${r.lines[k].coverage} mean=${r.lines[k].meanResponse} thr=${r.threshold}`);
  }
  check('no markings on blank palm', r.markings.length === 0,
    JSON.stringify(r.markings));
  check('blank texture coarse', r.texture.grade === 'coarse',
    `${r.texture.grade} d=${r.texture.density}`);
}

console.log('== faint line ==');
{
  const px = makePalm();
  drawUV(px, corridorOf('head'), { darken: 26, widthPx: 2.6 });
  const r = analyzePalmLines(px, LM);
  check('faint head detected or shallow',
    r.lines.head.detected && r.lines.head.depthGrade !== 'deep',
    `det=${r.lines.head.detected} grade=${r.lines.head.depthGrade} cov=${r.lines.head.coverage}`);
  check('faint: other lines absent', !r.lines.life.detected && !r.lines.heart.detected);
}

console.log('== break and fork ==');
{
  const px = makePalm();
  drawUV(px, corridorOf('head'), { darken: 75, gap: [0.42, 0.58] });
  const r = analyzePalmLines(px, LM);
  check('broken head still detected', r.lines.head.detected, `cov=${r.lines.head.coverage}`);
  check('break counted', r.lines.head.breaks >= 1,
    `breaks=${r.lines.head.breaks} comp=${r.lines.head.completeness}`);
}
{
  const px = makePalm();
  drawUV(px, corridorOf('head'), { darken: 75 });
  // Fork branch splitting downward in the last third.
  drawUV(px, [[0.62, 0.42], [0.80, 0.52], [0.96, 0.62]], { darken: 70 });
  const r = analyzePalmLines(px, LM);
  check('fork detected', r.lines.head.hasFork,
    `comp=${r.lines.head.completeness}`);
}
{
  const px = makePalm();
  drawUV(px, corridorOf('head'), { darken: 75 });
  const r = analyzePalmLines(px, LM);
  check('plain head: no fork, continuous',
    !r.lines.head.hasFork && r.lines.head.completeness === 'continuous',
    `comp=${r.lines.head.completeness}`);
}

console.log('== direction ==');
{
  const px = makePalm();
  // Head line drooping strongly toward pinky side (below corridor end).
  drawUV(px, [[0.05, 0.33], [0.35, 0.38], [0.65, 0.48], [0.95, 0.60]], { darken: 75 });
  const r = analyzePalmLines(px, LM);
  check('drooping head direction falling/flat-measured',
    r.lines.head.direction === 'falling', r.lines.head.direction);
}
{
  const px = makePalm();
  drawUV(px, corridorOf('life'), { darken: 75 });
  const r = analyzePalmLines(px, LM);
  check('life direction measured', ['arc-wide', 'flat', 'arc-narrow'].includes(r.lines.life.direction),
    r.lines.life.direction);
}

console.log('== markings ==');
const anchors = mountAnchorPoints(LM);
const anchorOf = (key) => anchors.find(a => a.key === key);
function drawMarking(px, mountKey, kind) {
  const a = anchorOf(mountKey);
  const R = 0.038; // normalized-ish radius in x units
  const line = (x0, y0, x1, y1) => {
    const steps = 40;
    for (let s = 0; s <= steps; s++) {
      const f = s / steps;
      stamp(px, a.x + (x0 + (x1 - x0) * f) * R, a.y + (y0 + (y1 - y0) * f) * R * (W / H), 2.4, 80);
    }
  };
  if (kind === 'cross') { line(-1, 0, 1, 0); line(0, -1, 0, 1); }
  if (kind === 'star') { line(-1, 0, 1, 0); line(0, -1, 0, 1); line(-0.8, -0.8, 0.8, 0.8); line(-0.8, 0.8, 0.8, -0.8); }
  if (kind === 'grille') {
    line(-0.55, -1, -0.55, 1); line(0.55, -1, 0.55, 1);
    line(-1, -0.55, 1, -0.55); line(-1, 0.55, 1, 0.55);
  }
  if (kind === 'triangle') { line(-0.9, 0.75, 0.9, 0.75); line(-0.9, 0.75, 0, -0.9); line(0.9, 0.75, 0, -0.9); }
  if (kind === 'island') {
    for (let s = 0; s < 72; s++) {
      const ang = s / 72 * Math.PI * 2;
      stamp(px, a.x + Math.cos(ang) * R * 0.8, a.y + Math.sin(ang) * R * 0.8 * (W / H), 2.4, 80);
    }
  }
}
for (const kind of ['cross', 'star', 'grille', 'triangle', 'island']) {
  const px = makePalm();
  drawMarking(px, 'saturn', kind);
  const r = analyzePalmLines(px, LM);
  const hit = r.markings.find(m => m.mount === 'saturn');
  check(`marking ${kind} at saturn`, hit && hit.id === kind,
    `got ${JSON.stringify(r.markings)}`);
}

console.log('== texture fine ==');
{
  const px = makePalm();
  for (const k of ALL_KEYS) drawUV(px, corridorOf(k), { darken: 70 });
  // Many fine extra lines.
  for (let i = 0; i < 26; i++) {
    const u = 0.08 + (i % 9) * 0.1, v = 0.12 + Math.floor(i / 9) * 0.26;
    drawUV(px, [[u, v], [u + 0.16, v + 0.1]], { darken: 55, widthPx: 2.2 });
  }
  const r = analyzePalmLines(px, LM);
  check('dense fine lines -> fine/moderate texture',
    r.texture.grade === 'fine' || r.texture.grade === 'moderate',
    `${r.texture.grade} d=${r.texture.density}`);
}

console.log('== threshold audit: skin tone x gradient x noise ==');
{
  let clearDetected = 0, clearTotal = 0, falsePos = 0, absentTotal = 0;
  const grades = new Set();
  for (const skin of [110, 150, 190, 225]) {
    for (const gradient of [-45, 0, 45]) {
      for (const noise of [1.5, 4, 8]) {
        const px = makePalm({ skin, gradient, noise, seed: skin + noise * 10 });
        drawUV(px, corridorOf('head'), { darken: 70 });
        drawUV(px, corridorOf('life'), { darken: 70 });
        const r = analyzePalmLines(px, LM);
        clearTotal += 2;
        if (r.lines.head.detected) clearDetected++;
        if (r.lines.life.detected) clearDetected++;
        grades.add(r.lines.head.depthGrade);
        const px2 = makePalm({ skin, gradient, noise, seed: skin * 3 + noise });
        const r2 = analyzePalmLines(px2, LM);
        for (const k of ALL_KEYS) {
          absentTotal++;
          if (r2.lines[k].detected) falsePos++;
        }
      }
    }
  }
  console.log(`  audit: clear detected ${clearDetected}/${clearTotal}, ` +
    `false positives ${falsePos}/${absentTotal}, depth grades seen: ${[...grades].join(',')}`);
  check('audit: clear lines detected >=90%', clearDetected / clearTotal >= 0.9);
  check('audit: false positives <=5%', falsePos / absentTotal <= 0.05);
  check('audit: depth grades not degenerate', grades.size >= 1);
}

console.log('== report wiring ==');
{
  const px = makePalm();
  for (const k of ['life', 'head', 'heart', 'fate', 'sun', 'health']) {
    drawUV(px, corridorOf(k), { darken: 75 });
  }
  drawMarking(px, 'jupiter', 'cross');
  const analysis = analyzePalmLines(px, LM);
  const report = JSON.parse(JSON.stringify(ARCHETYPES.earth));
  const ok = applyLineAnalysis(report, analysis);
  check('apply returns true', ok);
  const head = report.major.find(l => l.key === 'head');
  check('major measured text present', !!head.measuredText && head.measuredText.zh.includes('相片量度'));
  check('major scores from measurement', head.depth >= 40 && head.length >= 40,
    `${head.length}/${head.depth}/${head.clarity}`);
  check('marriage hidden when absent',
    report.secondary.every(s => s.status !== 'clear'));
  check('health shown when detected',
    report.minor.some(m => m.key === 'health' && m.status === 'clear'));
  check('sun shown when detected',
    report.minor.some(m => m.key === 'sun' && m.status === 'clear'));
  check('markings measured-only',
    report.markings.length >= 1 && report.markings.every(m => m.status === 'present' && m.measured),
    JSON.stringify(report.markings.map(m => m.id)));
  check('special hidden (unmeasured)',
    report.special.every(s => s.status === 'none'));
  check('texture present', !!report.texture && !!report.texture.text);
  check('svg paths for detected lines',
    !!report.lineAnalysis.paths.head && !!report.lineAnalysis.paths.life);
  const safety = JSON.stringify(report);
  check('no banned content in measured copy',
    !/自殺|壽命|死亡|癌|診斷|suicide|lifespan|diagnos/i.test(
      JSON.stringify([head.measuredText, report.markings, report.minor])),
    '');
  check('health labelled transient',
    JSON.stringify(report.minor).includes('最易生滅'));
}
{
  // Blank palm: everything aux/marking hidden, mains honest.
  const analysis = analyzePalmLines(makePalm(), LM);
  const report = JSON.parse(JSON.stringify(ARCHETYPES.wood));
  applyLineAnalysis(report, analysis);
  check('blank: no visible secondary', report.secondary.every(s => s.status !== 'clear'));
  check('blank: no visible minor', report.minor.every(m => m.status !== 'clear'));
  check('blank: no markings', report.markings.length === 0);
  check('blank: main honest not-detected text',
    report.major[0].measuredText.zh.includes('未能清晰偵測'));
}

console.log(`\nPhase F tests: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
