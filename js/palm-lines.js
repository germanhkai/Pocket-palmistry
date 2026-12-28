// =========================================================================
// PHASE F: DETAILED PALM-LINE ANALYSIS (100% local, no upload, $0)
// Measures actual palm lines from the Phase C rectified image instead of
// relying on archetype copy. Method: local-contrast dark-line response
// (box-blur background minus luma, a CLAHE-like enhancement) sampled
// along each line's expected corridor in landmark-anchored palm space
// (u: index side 0 -> pinky side 1, v: finger-base row 0 -> wrist 1).
// Per line: presence, depth, length, direction/curvature, start/end
// zones, breaks and forks. Auxiliary lines and fine markings are
// reported ONLY when detected; undetected items stay strictly hidden.
// Any failure returns null and the caller keeps the archetype report.
// =========================================================================
import { mountAnchorPoints } from './svg-overlay.js';

export const PALM_LINES_STATUS = {
  phase: 'F',
  enabled: true,
  note: 'Phase F: measured main/auxiliary lines, fine markings and palm ' +
    'texture from the rectified image, local Canvas only, detected-only ' +
    'reporting, silent fallback to archetype copy.'
};

// Corridors in palm-relative (u, v) coordinates.
export const LINE_DEFS = [
  { key: 'life', kind: 'main', color: '#B23A2E',
    name: { zh: '生命線', en: 'Life Line' },
    corridor: [[0.10, 0.28], [0.14, 0.44], [0.18, 0.62], [0.23, 0.80], [0.30, 0.97]] },
  { key: 'head', kind: 'main', color: '#3E6B5B',
    name: { zh: '智慧線', en: 'Head Line' },
    corridor: [[0.05, 0.33], [0.30, 0.36], [0.55, 0.40], [0.80, 0.46], [0.96, 0.53]] },
  { key: 'heart', kind: 'main', color: '#C29B52',
    name: { zh: '感情線', en: 'Heart Line' },
    corridor: [[0.99, 0.20], [0.76, 0.14], [0.52, 0.11], [0.28, 0.10], [0.07, 0.13]] },
  { key: 'fate', kind: 'aux', color: '#8C6D3F',
    name: { zh: '事業線', en: 'Fate Line' },
    corridor: [[0.52, 0.98], [0.52, 0.74], [0.51, 0.50], [0.50, 0.28], [0.50, 0.12]] },
  { key: 'sun', kind: 'aux', color: '#B8860B',
    name: { zh: '太陽線', en: 'Sun Line' },
    corridor: [[0.68, 0.86], [0.68, 0.62], [0.68, 0.38], [0.68, 0.16]] },
  { key: 'marriage', kind: 'aux', color: '#A0522D',
    name: { zh: '婚姻紋', en: 'Marriage Line' },
    corridor: [[0.99, 0.31], [0.92, 0.305], [0.85, 0.30]] },
  { key: 'health', kind: 'aux', color: '#9A7228',
    name: { zh: '健康紋（最易生滅之紋）', en: 'Health Line (Transient Line)' },
    corridor: [[0.28, 0.96], [0.48, 0.72], [0.68, 0.48], [0.88, 0.27]] }
];

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const median = (vals) => {
  const s = [...vals].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/** Landmark-anchored palm frame; uv -> normalized image coords. */
export function palmFrame(landmarks) {
  if (!Array.isArray(landmarks) || landmarks.length !== 21 ||
      !landmarks.every(p => p && Number.isFinite(p.x) && Number.isFinite(p.y))) {
    return null;
  }
  const tl = landmarks[5];   // index MCP
  const tr = landmarks[17];  // pinky MCP
  const wrist = landmarks[0];
  const width = Math.hypot(tr.x - tl.x, tr.y - tl.y);
  const topMid = { x: (tl.x + tr.x) / 2, y: (tl.y + tr.y) / 2 };
  const length = Math.hypot(wrist.x - topMid.x, wrist.y - topMid.y);
  if (width < 0.05 || length < 0.08) return null;
  const side = { x: (tr.x - tl.x) / width, y: (tr.y - tl.y) / width };
  const half = width * 0.56;
  const bl = { x: wrist.x - side.x * half, y: wrist.y - side.y * half };
  const br = { x: wrist.x + side.x * half, y: wrist.y + side.y * half };
  const uvToXY = (u, v) => ({
    x: (tl.x * (1 - u) + tr.x * u) * (1 - v) + (bl.x * (1 - u) + br.x * u) * v,
    y: (tl.y * (1 - u) + tr.y * u) * (1 - v) + (bl.y * (1 - u) + br.y * u) * v
  });
  return { tl, tr, bl, br, wrist, width, length, uvToXY };
}

/**
 * Local-contrast dark-line response map: R = localBackground - luma,
 * positive where a pixel is darker than its neighbourhood (palm lines).
 * Pure function over raw RGBA pixels. Returns { response, opaque, width,
 * height } or null.
 */
export function darkLineResponse(pixels) {
  if (!pixels || !pixels.data) return null;
  const { data, width, height } = pixels;
  if (!Number.isFinite(width) || !Number.isFinite(height) ||
      width < 32 || height < 32 || data.length < width * height * 4) {
    return null;
  }
  const n = width * height;
  const luma = new Float32Array(n);
  const opaque = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const idx = i * 4;
    luma[i] = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
    opaque[i] = data[idx + 3] >= 128 ? 1 : 0;
  }
  // Integral image for box blur (background estimate).
  const integral = new Float64Array((width + 1) * (height + 1));
  for (let y = 0; y < height; y++) {
    let rowSum = 0;
    for (let x = 0; x < width; x++) {
      rowSum += luma[y * width + x];
      integral[(y + 1) * (width + 1) + x + 1] =
        integral[y * (width + 1) + x + 1] + rowSum;
    }
  }
  const radius = Math.max(4, Math.round(width * 0.035));
  const response = new Float32Array(n);
  const boxSum = (x0, y0, x1, y1) =>
    integral[y1 * (width + 1) + x1] - integral[y0 * (width + 1) + x1] -
    integral[y1 * (width + 1) + x0] + integral[y0 * (width + 1) + x0];
  for (let y = 0; y < height; y++) {
    const y0 = Math.max(0, y - radius), y1 = Math.min(height, y + radius + 1);
    for (let x = 0; x < width; x++) {
      const x0 = Math.max(0, x - radius), x1 = Math.min(width, x + radius + 1);
      const bg = boxSum(x0, y0, x1, y1) / ((x1 - x0) * (y1 - y0));
      response[y * width + x] = bg - luma[y * width + x];
    }
  }
  return { response, opaque, width, height };
}

function sampleBilinear(map, nx, ny) {
  const { response, opaque, width, height } = map;
  const x = clamp(nx, 0, 1) * (width - 1);
  const y = clamp(ny, 0, 1) * (height - 1);
  const x0 = Math.floor(x), y0 = Math.floor(y);
  const x1 = Math.min(x0 + 1, width - 1), y1 = Math.min(y0 + 1, height - 1);
  if (!opaque[y0 * width + x0] && !opaque[y1 * width + x1]) return 0;
  const fx = x - x0, fy = y - y0;
  const top = response[y0 * width + x0] * (1 - fx) + response[y0 * width + x1] * fx;
  const bot = response[y1 * width + x0] * (1 - fx) + response[y1 * width + x1] * fx;
  return top * (1 - fy) + bot * fy;
}

/**
 * Adaptive noise threshold from the palm region itself: median + k*MAD
 * of the response, with an absolute floor so smooth skin / flat images
 * cannot make noise count as a line. Exported for threshold audits.
 */
export function responseThreshold(map, frame) {
  const vals = [];
  for (let v = 0.05; v <= 0.98; v += 0.03) {
    for (let u = 0.03; u <= 0.98; u += 0.03) {
      const p = frame.uvToXY(u, v);
      vals.push(sampleBilinear(map, p.x, p.y));
    }
  }
  const med = median(vals);
  const mad = median(vals.map(x => Math.abs(x - med)));
  return { threshold: Math.max(6, med + 4 * 1.4826 * mad), median: med, mad };
}

function corridorPoint(corridor, t) {
  // Piecewise-linear interpolation by segment count (corridors are short).
  const segs = corridor.length - 1;
  const pos = clamp(t, 0, 1) * segs;
  const i = Math.min(segs - 1, Math.floor(pos));
  const f = pos - i;
  return {
    u: corridor[i][0] + (corridor[i + 1][0] - corridor[i][0]) * f,
    v: corridor[i][1] + (corridor[i + 1][1] - corridor[i][1]) * f
  };
}

/** Trace one line corridor; returns measured features (see header). */
export function traceLine(map, frame, def, threshold) {
  const STATIONS = 48;
  const searchPx = frame.width * 0.055; // perpendicular search, normalized units
  const stations = [];
  for (let s = 0; s < STATIONS; s++) {
    const t = s / (STATIONS - 1);
    const c = corridorPoint(def.corridor, t);
    const cNext = corridorPoint(def.corridor, Math.min(1, t + 0.02));
    const p = frame.uvToXY(c.u, c.v);
    const pNext = frame.uvToXY(cNext.u, cNext.v);
    let dx = pNext.x - p.x, dy = pNext.y - p.y;
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    const px = -dy, py = dx; // perpendicular
    // Perpendicular profile for peak + fork detection.
    const profile = [];
    for (let o = -1; o <= 1.0001; o += 0.1) {
      const off = o * searchPx;
      profile.push({
        off,
        r: sampleBilinear(map, p.x + px * off, p.y + py * off)
      });
    }
    let best = profile[0];
    for (const q of profile) if (q.r > best.r) best = q;
    // Fork: a second separated peak with a real valley between.
    let fork = false;
    for (const q of profile) {
      if (Math.abs(q.off - best.off) < searchPx * 0.45) continue;
      if (q.r < threshold * 1.05) continue;
      const lo = Math.min(q.off, best.off), hi = Math.max(q.off, best.off);
      const valley = Math.min(...profile
        .filter(z => z.off > lo && z.off < hi).map(z => z.r), Infinity);
      if (valley < 0.72 * Math.min(q.r, best.r)) { fork = true; break; }
    }
    stations.push({
      t, u: c.u, v: c.v,
      x: p.x + px * best.off, y: p.y + py * best.off,
      offset: best.off, response: best.r, fork
    });
  }
  // Median-of-3 smoothing so single-pixel noise cannot fake presence.
  const resp = stations.map((s, i) => {
    const a = stations[Math.max(0, i - 1)].response;
    const b = s.response;
    const c = stations[Math.min(STATIONS - 1, i + 1)].response;
    return median([a, b, c]);
  });
  stations.forEach((s, i) => { s.smoothed = resp[i]; s.strong = resp[i] >= threshold; });

  const strongIdx = stations.map((s, i) => s.strong ? i : -1).filter(i => i >= 0);
  const coverage = strongIdx.length / STATIONS;
  const sorted = [...resp].sort((a, b) => b - a);
  const meanTop = sorted.slice(0, Math.ceil(STATIONS * 0.6))
    .reduce((a, b) => a + b, 0) / Math.ceil(STATIONS * 0.6);
  const detected = coverage >= 0.42 && meanTop >= threshold * 1.12;

  let span = 0, startT = null, endT = null, breaks = 0;
  if (strongIdx.length) {
    startT = strongIdx[0] / (STATIONS - 1);
    endT = strongIdx[strongIdx.length - 1] / (STATIONS - 1);
    span = endT - startT;
    let gap = 0;
    for (let i = strongIdx[0]; i <= strongIdx[strongIdx.length - 1]; i++) {
      if (!stations[i].strong) { gap++; }
      else { if (gap >= 3) breaks++; gap = 0; }
    }
  }
  const forkStations = stations.filter(s => s.fork && s.strong).length;
  const hasFork = detected && forkStations >= 3;

  // Direction / curvature from traced strong stations (uv space).
  const strong = stations.filter(s => s.strong);
  let direction = 'flat';
  if (strong.length >= 6) {
    const first = strong.slice(0, Math.ceil(strong.length / 4));
    const last = strong.slice(-Math.ceil(strong.length / 4));
    const avgU = a => a.reduce((s, x) => s + x.u, 0) / a.length;
    const avgV = a => a.reduce((s, x) => s + x.v, 0) / a.length;
    if (def.key === 'life') {
      const mid = strong.slice(
        Math.floor(strong.length * 0.4), Math.ceil(strong.length * 0.6));
      const chordU = (avgU(first) + avgU(last)) / 2;
      const bow = chordU - avgU(mid); // >0: bows toward thumb (wide arc)
      direction = bow > 0.035 ? 'arc-wide' : (bow < -0.02 ? 'arc-narrow' : 'flat');
    } else if (['heart', 'head', 'marriage'].includes(def.key)) {
      const dv = avgV(last) - avgV(first);
      // Corridor order: heart runs pinky->index, head index->pinky.
      const slope = def.key === 'heart' ? -dv : dv;
      direction = slope < -0.055 ? 'rising' : (slope > 0.055 ? 'falling' : 'flat');
    } else {
      const du = avgU(last) - avgU(first);
      direction = du < -0.05 ? 'lean-index' : (du > 0.05 ? 'lean-pinky' : 'flat');
    }
  }

  const depthRatio = meanTop / threshold;
  // Absolute response grades (luma units): ratio alone saturates when
  // the adaptive threshold hits its floor on smooth skin.
  const depthGrade = !detected ? 'faint'
    : meanTop >= 32 ? 'deep' : meanTop >= 17 ? 'moderate' : 'shallow';
  const lengthGrade = span >= 0.72 && coverage >= 0.6 ? 'long'
    : span >= 0.45 ? 'medium' : 'short';
  const completeness = !detected ? 'faint'
    : breaks >= 1 && hasFork ? 'breaks-forks'
    : breaks >= 1 ? 'breaks' : hasFork ? 'forks' : 'continuous';

  return {
    key: def.key, kind: def.kind, detected,
    coverage: Math.round(coverage * 100) / 100,
    span: Math.round(span * 100) / 100,
    meanResponse: Math.round(meanTop * 10) / 10,
    depthRatio: Math.round(depthRatio * 100) / 100,
    depthGrade, lengthGrade, direction, completeness,
    breaks, hasFork, startT, endT,
    scores: {
      length: clamp(Math.round(span * 72 + coverage * 28), 5, 97),
      depth: clamp(Math.round(30 + depthRatio * 24), 5, 97),
      clarity: clamp(Math.round(coverage * 88 + Math.min(10, depthRatio * 3)), 5, 97)
    },
    path: detected
      ? stations.filter(s => s.strong).map(s => ({
          x: Math.round(s.x * 1000) / 1000, y: Math.round(s.y * 1000) / 1000
        }))
      : []
  };
}

// ---------------------------------------------------------------------
// Fine markings per mount region. Orientation-projection signatures on
// the thresholded response inside each mount disc. Deliberately strict:
// ambiguous texture reads as "none" (hidden), never as a marking.
// ---------------------------------------------------------------------
export const MARKING_IDS = ['cross', 'star', 'island', 'grille', 'triangle'];

function projectionPeaks(binary, size, angleDeg) {
  // Project binary pixels onto the axis perpendicular to angleDeg.
  const rad = angleDeg * Math.PI / 180;
  const ca = Math.cos(rad), sa = Math.sin(rad);
  const bins = new Float32Array(size * 2);
  const c = size / 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (!binary[y * size + x]) continue;
      const proj = (x - c) * -sa + (y - c) * ca;
      const bin = Math.round(proj + size);
      if (bin >= 0 && bin < bins.length) bins[bin]++;
    }
  }
  // Smooth over 3 bins, then count separated peaks.
  const smooth = new Float32Array(bins.length);
  for (let i = 0; i < bins.length; i++) {
    smooth[i] = (bins[i - 1] || 0) + bins[i] * 2 + (bins[i + 1] || 0);
  }
  const maxBin = Math.max(...smooth) / 4; // undo smoothing weight approx
  const peakThr = Math.max(size * 0.42, maxBin * 0.62);
  let peaks = 0, inPeak = false, lastPeakAt = -99;
  for (let i = 0; i < smooth.length; i++) {
    const isPeak = smooth[i] / 4 >= peakThr &&
      smooth[i] >= (smooth[i - 1] || 0) && smooth[i] >= (smooth[i + 1] || 0);
    if (isPeak && i - lastPeakAt >= Math.max(4, size * 0.16)) {
      peaks++; lastPeakAt = i; inPeak = true;
    } else if (smooth[i] / 4 < peakThr * 0.7) inPeak = false;
  }
  return { peaks, strength: maxBin / size };
}

export function classifyMarking(binary, size) {
  let count = 0, cx = 0, cy = 0, centerCount = 0, centerTotal = 0;
  let annulusCount = 0, annulusTotal = 0;
  const c = size / 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const d = Math.hypot(x - c, y - c) / c; // 0 center -> 1 edge
      if (d > 1) continue;
      const on = binary[y * size + x] ? 1 : 0;
      count += on; cx += x * on; cy += y * on;
      if (d <= 0.34) { centerTotal++; centerCount += on; }
      if (d >= 0.52 && d <= 0.92) { annulusTotal++; annulusCount += on; }
    }
  }
  const discArea = Math.PI * c * c;
  const density = count / discArea;
  if (density < 0.035 || density > 0.42) return null;
  const centerDensity = centerTotal ? centerCount / centerTotal : 0;
  const annulusDensity = annulusTotal ? annulusCount / annulusTotal : 0;
  // Ringness: island marks concentrate binary pixels at a near-constant
  // radius from their centroid; triangles/crosses spread across radii.
  let ringness = 0;
  if (count > 10) {
    const gx = cx / count, gy = cy / count;
    let dSum = 0, dSq = 0;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (!binary[y * size + x]) continue;
        const d = Math.hypot(x - gx, y - gy);
        dSum += d; dSq += d * d;
      }
    }
    const meanD = dSum / count;
    const stdD = Math.sqrt(Math.max(0, dSq / count - meanD * meanD));
    ringness = meanD > 0 ? 1 - stdD / meanD : 0;
  }

  const horiz = projectionPeaks(binary, size, 0);    // horizontal lines
  const vert = projectionPeaks(binary, size, 90);    // vertical lines
  const diagA = projectionPeaks(binary, size, 45);
  const diagB = projectionPeaks(binary, size, 135);
  const diagC = projectionPeaks(binary, size, 60);
  const diagD = projectionPeaks(binary, size, 120);
  const strongDirs = [horiz, vert, diagA, diagB]
    .filter(p => p.peaks >= 1 && p.strength >= 0.5).length;

  let id = null;
  if (horiz.peaks >= 2 && vert.peaks >= 2 &&
      horiz.strength >= 0.62 && vert.strength >= 0.62) id = 'grille';
  else if (ringness >= 0.70 && annulusDensity >= 0.13 &&
           centerDensity <= 0.07) id = 'island';
  else if (horiz.strength >= 0.38 && diagC.strength >= 0.30 &&
           diagD.strength >= 0.30 && centerDensity <= 0.20) id = 'triangle';
  else if (annulusDensity >= 0.16 && centerDensity <= 0.06 && strongDirs <= 2) id = 'island';
  else if (strongDirs >= 3 && centerDensity >= 0.14) id = 'star';
  else if (strongDirs >= 3 && centerDensity <= 0.10) id = 'triangle';
  else if (horiz.peaks >= 1 && vert.peaks >= 1 &&
           horiz.strength >= 0.52 && vert.strength >= 0.52 &&
           centerDensity >= 0.10) id = 'cross';
  if (!id) return null;
  return {
    id, density: Math.round(density * 1000) / 1000,
    centroid: { x: cx / count / size, y: cy / count / size }
  };
}

export function scanMarkings(map, landmarks, threshold) {
  const anchors = mountAnchorPoints(landmarks);
  if (!anchors) return [];
  const found = [];
  const radius = Math.max(10, Math.round(map.width * 0.048));
  const size = radius * 2;
  for (const anchor of anchors) {
    const cx = anchor.x * map.width, cy = anchor.y * map.height;
    const binary = new Uint8Array(size * size);
    let opaqueCount = 0;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const ix = Math.round(cx - radius + x);
        const iy = Math.round(cy - radius + y);
        if (ix < 0 || iy < 0 || ix >= map.width || iy >= map.height) continue;
        const i = iy * map.width + ix;
        if (!map.opaque[i]) continue;
        opaqueCount++;
        if (map.response[i] >= threshold * 1.25) binary[y * size + x] = 1;
      }
    }
    if (opaqueCount < size * size * 0.45) continue;
    const hit = classifyMarking(binary, size);
    if (hit) {
      found.push({
        id: hit.id, mount: anchor.key,
        x: Math.round((anchor.x + (hit.centroid.x - 0.5) * 2 * radius / map.width) * 1000) / 1000,
        y: Math.round((anchor.y + (hit.centroid.y - 0.5) * 2 * radius / map.height) * 1000) / 1000,
        density: hit.density
      });
    }
  }
  return found;
}

/** Overall palm texture: fine-line density + coarseness grading. */
export function palmTexture(map, frame, threshold) {
  let total = 0, linePx = 0, respSum = 0;
  for (let v = 0.04; v <= 0.98; v += 0.012) {
    for (let u = 0.03; u <= 0.98; u += 0.012) {
      const p = frame.uvToXY(u, v);
      const r = sampleBilinear(map, p.x, p.y);
      total++;
      if (r >= threshold) { linePx++; respSum += r; }
    }
  }
  const density = total ? linePx / total : 0;
  const meanLineResponse = linePx ? respSum / linePx : 0;
  const grade = density >= 0.10 ? 'fine' : density >= 0.05 ? 'moderate' : 'coarse';
  return {
    density: Math.round(density * 1000) / 1000,
    meanLineResponse: Math.round(meanLineResponse * 10) / 10,
    grade
  };
}

/**
 * Full Phase F analysis over rectified pixels + mapped landmarks.
 * Returns { lines: {key: measured}, markings: [...], texture, threshold }
 * or null on any failure (caller keeps archetype report unchanged).
 */
export function analyzePalmLines(pixels, landmarks) {
  try {
    const frame = palmFrame(landmarks);
    if (!frame) return null;
    const map = darkLineResponse(pixels);
    if (!map) return null;
    const { threshold } = responseThreshold(map, frame);
    const lines = {};
    for (const def of LINE_DEFS) {
      lines[def.key] = traceLine(map, frame, def, threshold);
    }
    return {
      source: 'rectified-line-analysis',
      threshold: Math.round(threshold * 10) / 10,
      lines,
      markings: scanMarkings(map, landmarks, threshold),
      texture: palmTexture(map, frame, threshold)
    };
  } catch (e) {
    return null;
  }
}

/** Canvas wrapper: read pixels locally; null on any failure. */
export function analyzePalmLinesFromCanvas(canvas, landmarks) {
  try {
    if (!canvas || !canvas.width || !canvas.height) return null;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    return analyzePalmLines(
      { data: imageData.data, width: canvas.width, height: canvas.height },
      landmarks
    );
  } catch (e) {
    return null;
  }
}

// ---------------------------------------------------------------------
// Report wiring: measured copy (bilingual objects, single-language UI
// picks one). Detected-only for auxiliary lines / markings / special
// signs; main lines always show their measured state honestly.
// ---------------------------------------------------------------------
const DEPTH_TXT = {
  deep: { zh: '深而清晰', en: 'deep and clear' },
  moderate: { zh: '深淺適中', en: 'moderately deep' },
  shallow: { zh: '偏淺柔和', en: 'shallow and soft' },
  faint: { zh: '未能清晰偵測', en: 'not clearly detected' }
};
const LENGTH_TXT = {
  long: { zh: '修長', en: 'long' },
  medium: { zh: '長度適中', en: 'medium length' },
  short: { zh: '偏短', en: 'short' }
};
const DIRECTION_TXT = {
  rising: { zh: '尾段上揚', en: 'rising toward the end' },
  falling: { zh: '尾段下垂', en: 'drooping toward the end' },
  flat: { zh: '走向平直', en: 'running fairly straight' },
  'arc-wide': { zh: '弧度寬廣', en: 'with a wide arc' },
  'arc-narrow': { zh: '弧度收窄', en: 'with a narrow arc' },
  'lean-index': { zh: '尾段偏向食指側', en: 'leaning toward the index side' },
  'lean-pinky': { zh: '尾段偏向小指側', en: 'leaning toward the pinky side' }
};
const COMPLETENESS_TXT = {
  continuous: { zh: '連貫完整', en: 'continuous' },
  breaks: { zh: '中段見斷點', en: 'with a break midway' },
  forks: { zh: '尾段見分叉', en: 'forking near the end' },
  'breaks-forks': { zh: '見斷點與分叉', en: 'with breaks and a fork' },
  faint: { zh: '紋路淺淡', en: 'faint in this photo' }
};
const ZONE_TXT = [
  { zh: '近起點段', en: 'near its start' },
  { zh: '中段', en: 'midway' },
  { zh: '近尾段', en: 'near its end' }
];
const zoneOf = (t) => t === null ? null : ZONE_TXT[t < 0.34 ? 0 : t < 0.67 ? 1 : 2];

export function measuredLineText(def, m) {
  if (!m.detected) {
    return {
      zh: `相片量度：${def.name.zh}在這張相片中未能清晰偵測（覆蓋率 ${Math.round(m.coverage * 100)}%），可能與光線或角度有關，建議在柔和自然光下掌心平展重拍。以下保留手型參考解讀。`,
      en: `Photo measurement: the ${def.name.en} was not clearly detected in this photo (${Math.round(m.coverage * 100)}% coverage) — lighting or angle may be the cause; retake with a flat palm in soft daylight. The hand-shape reference reading is kept below.`
    };
  }
  const startZ = zoneOf(m.startT), endZ = zoneOf(m.endT);
  return {
    zh: `相片量度：${def.name.zh}${DEPTH_TXT[m.depthGrade].zh}、${LENGTH_TXT[m.lengthGrade].zh}，${DIRECTION_TXT[m.direction].zh}，${COMPLETENESS_TXT[m.completeness].zh}；可見範圍由${startZ.zh}延伸至${endZ.zh}（覆蓋率 ${Math.round(m.coverage * 100)}%）。`,
    en: `Photo measurement: the ${def.name.en} is ${DEPTH_TXT[m.depthGrade].en} and ${LENGTH_TXT[m.lengthGrade].en}, ${DIRECTION_TXT[m.direction].en}, ${COMPLETENESS_TXT[m.completeness].en}; visible from ${startZ.en} to ${endZ.en} (${Math.round(m.coverage * 100)}% coverage).`
  };
}

const MARKING_NAMES = {
  cross: { zh: '十字紋', en: 'Cross' },
  star: { zh: '星紋', en: 'Star' },
  island: { zh: '島紋', en: 'Island' },
  grille: { zh: '格紋', en: 'Grille' },
  triangle: { zh: '三角紋', en: 'Triangle' }
};
const MARKING_DESC = {
  cross: {
    zh: '相片量度：在此掌丘偵測到十字交叉紋，傳統視為需要停頓與獨立空間消化想法的小記號。',
    en: 'Photo measurement: a cross was detected on this mount — traditionally a small cue to pause and take independent space to process.',
    watch: { zh: '意見不同時別悶在心裡猜測，把話說清楚能避免不必要的緊張。', en: 'Say things plainly rather than brooding—it prevents unnecessary tension.' }
  },
  star: {
    zh: '相片量度：在此掌丘偵測到星紋（多線交匯），傳統視為靈感與轉折火花較鮮明的記號。',
    en: 'Photo measurement: a star (several lines meeting) was detected on this mount — traditionally a vivid spark of ideas and turning points.',
    watch: { zh: '靈感來得快也容易分心，重要決策前宜先簡化清單、核對細節。', en: 'Sparks can scatter focus—simplify your list and double-check details before big moves.' }
  },
  island: {
    zh: '相片量度：在此掌丘偵測到島紋（環狀紋），傳統視為節奏放緩或短暫分心的提醒記號。',
    en: 'Photo measurement: an island (ring-shaped mark) was detected on this mount — traditionally a cue of brief slowdown or scattered focus.',
    watch: { zh: '壓力偏大時宜減少多工、先顧好睡眠與基本盤。', en: 'Trim multitasking and protect rest when stretched thin.' }
  },
  grille: {
    zh: '相片量度：在此掌丘偵測到格紋（縱橫交織），傳統視為心思細密、感受層次豐富的記號。',
    en: 'Photo measurement: a grille (criss-cross pattern) was detected on this mount — traditionally a sign of layered, attentive feeling.',
    watch: { zh: '容易對瑣事反覆掛心，學會「抓大放小」會輕鬆很多。', en: 'Watch out for fussing over tiny details—pick your battles.' }
  },
  triangle: {
    zh: '相片量度：在此掌丘偵測到三角紋，傳統視作條理分明、擅長統籌的吉記。',
    en: 'Photo measurement: a triangle was detected on this mount — traditionally an emblem of structure and steady stewardship.',
    watch: { zh: '注意別把規則訂得太死而少了一點靈光彈性。', en: 'Avoid letting neat rules squeeze out fresh spontaneity.' }
  }
};
const MOUNT_NAMES = {
  venus: { zh: '金星丘', en: 'Venus Mount' },
  jupiter: { zh: '木星丘', en: 'Jupiter Mount' },
  saturn: { zh: '土星丘', en: 'Saturn Mount' },
  sun: { zh: '太陽丘', en: 'Sun Mount' },
  mercury: { zh: '水星丘', en: 'Mercury Mount' },
  moon: { zh: '月丘', en: 'Moon Mount' }
};
const TEXTURE_TXT = {
  coarse: {
    zh: '掌紋整體偏粗疏：主線以外細紋較少，紋路集中而鮮明，傳統視為處事直接、重心明確。',
    en: 'Overall texture reads coarse and open: few fine lines beyond the mains, traditionally linked to a direct, focused style.'
  },
  moderate: {
    zh: '掌紋整體粗細適中：主線清晰，輔以適量細紋，傳統視為感受與理性取得平衡。',
    en: 'Overall texture is moderate: clear main lines with a balanced amount of fine detail.'
  },
  fine: {
    zh: '掌紋整體偏細密：細紋豐富交織，傳統視為心思細膩、感受層次多，宜留意別想太多。',
    en: 'Overall texture reads fine and dense: rich fine lines, traditionally linked to a sensitive, layered mind—mind overthinking.'
  }
};

/**
 * Apply Phase F measurements to a report (mutates and returns true).
 * Main/fate lines get measured scores + measured copy; sun/marriage/
 * health appear only when detected; markings become measured-only;
 * unmeasured secondary/special archetype items are hidden so nothing
 * unmeasured is presented as seen. Demo reports never pass through here.
 */
export function applyLineAnalysis(report, analysis) {
  if (!report || !analysis || !analysis.lines) return false;
  const defs = Object.fromEntries(LINE_DEFS.map(d => [d.key, d]));

  report.major = (report.major || []).map(line => {
    const m = analysis.lines[line.key];
    if (!m) return line;
    return {
      ...line,
      length: m.scores.length, depth: m.scores.depth, clarity: m.scores.clarity,
      measured: m,
      measuredText: measuredLineText(defs[line.key], m)
    };
  });

  // Auxiliary lines: detected-only.
  const auxEntry = (key) => {
    const m = analysis.lines[key];
    if (!m || !m.detected) return null;
    return {
      key, name: defs[key].name, status: 'clear',
      isTransient: key === 'health',
      trad: measuredLineText(defs[key], m),
      mod: key === 'health'
        ? { zh: '溫馨提示：屬於「最易生滅之紋」，反映當下節奏而非固定命運；保持規律飲食、睡眠與適度伸展即可（非醫療判斷）。', en: 'Gentle Reminder: the most transient line—reflects current pacing, not fixed destiny. Keep steady meals, sleep and gentle stretches (non-medical).' }
        : { zh: '以上為相片實測結果，僅供娛樂參考。', en: 'Measured from your photo; for entertainment reference only.' },
      watch: { zh: '紋路深淺會隨光線與角度變化，僅供娛樂參考。', en: 'Line depth varies with lighting and angle; entertainment reference only.' }
    };
  };

  // Secondary: keep only measured marriage; hide unmeasured archetypes.
  const marriage = auxEntry('marriage');
  report.secondary = (report.secondary || [])
    .filter(s => s.name && s.name.zh === '婚姻紋')
    .map(s => marriage
      ? { ...s, status: 'clear', trad: marriage.trad, watch: marriage.watch }
      : { ...s, status: 'none' });

  // Minor: health measured-only; add sun when detected; hide the rest
  // of the unmeasured archetype minor lines.
  const health = auxEntry('health');
  const sun = auxEntry('sun');
  report.minor = (report.minor || [])
    .filter(mn => mn.key === 'health')
    .map(mn => health
      ? { ...mn, status: 'clear', isTransient: true, trad: health.trad, mod: health.mod }
      : { ...mn, status: 'none', isTransient: true });
  if (sun) report.minor.push(sun);

  // Markings: measured-only (archetype presets are not presented as seen).
  report.markings = (analysis.markings || []).map(hit => ({
    id: hit.id,
    name: MARKING_NAMES[hit.id],
    status: 'present',
    loc: MOUNT_NAMES[hit.mount] || { zh: '掌面', en: 'Palm' },
    desc: { zh: MARKING_DESC[hit.id].zh, en: MARKING_DESC[hit.id].en },
    watch: MARKING_DESC[hit.id].watch,
    measured: hit
  }));

  // Special signs are not measured in Phase F: hide archetype presets.
  report.special = (report.special || []).map(sp => ({ ...sp, status: 'none' }));

  report.texture = {
    ...analysis.texture,
    text: TEXTURE_TXT[analysis.texture.grade]
  };
  report.lineAnalysis = {
    source: analysis.source,
    threshold: analysis.threshold,
    paths: Object.fromEntries(
      Object.values(analysis.lines)
        .filter(m => m.detected && m.path.length > 1)
        .map(m => [m.key, m.path])),
    markings: analysis.markings || []
  };
  return true;
}
