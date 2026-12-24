// =========================================================================
// CLIENT-SIDE CANVAS IMAGE ANALYSIS (100% Local, Zero-Cost, No Upload)
// =========================================================================
import { mountAnchorPoints } from './svg-overlay.js';
export function analyzeImageLocally(img, canvas = document.querySelector('#analysis-canvas')) {
  const maxDim = 180;
  const ratio = img.naturalWidth / Math.max(1, img.naturalHeight);
  let w = maxDim, h = Math.round(maxDim / Math.max(0.2, ratio));
  if (h > maxDim) { h = maxDim; w = Math.round(maxDim * ratio); }
  w = Math.max(16, w); h = Math.max(16, h);
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, w, h);

  let data;
  try {
    data = ctx.getImageData(0, 0, w, h).data;
  } catch (e) {
    return { brightNum: 150, contrastNum: 44, satNum: 32, ratioNum: ratio, edgeNum: 20, avgHex: '#D8B398', bright: '150', contrast: '44', sat: '32%', ratio: ratio.toFixed(2), edge: '20%' };
  }

  const count = w * h;
  const luma = new Float32Array(count);
  let sum = 0, satSum = 0, rSum = 0, gSum = 0, bSum = 0, warmCount = 0;

  for (let i = 0; i < count; i++) {
    const idx = i * 4;
    const r = data[idx], g = data[idx + 1], b = data[idx + 2];
    const y = 0.299 * r + 0.587 * g + 0.114 * b;
    luma[i] = y;
    sum += y; rSum += r; gSum += g; bSum += b;
    const maxC = Math.max(r, g, b), minC = Math.min(r, g, b);
    satSum += maxC > 0 ? (maxC - minC) / maxC : 0;
    if (r > g && r > b && r - b > 20) warmCount++;
  }

  const mean = sum / count;
  let varSum = 0;
  for (let i = 0; i < count; i++) { const d = luma[i] - mean; varSum += d * d; }
  const stdDev = Math.sqrt(varSum / count);

  let edgeHits = 0;
  const threshold = Math.max(18, stdDev * 0.65);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      if (Math.abs(luma[i + 1] - luma[i - 1]) + Math.abs(luma[i + w] - luma[i - w]) > threshold) edgeHits++;
    }
  }
  const edgePct = Math.min(95, Math.max(4, Math.round((edgeHits / count) * 100)));
  const satPct = Math.round((satSum / count) * 100);
  const toHex = (n) => Math.min(255, Math.max(0, Math.round(n))).toString(16).padStart(2, '0');
  const avgHex = `#${toHex(rSum / count)}${toHex(gSum / count)}${toHex(bSum / count)}`;

  return {
    brightNum: Math.round(mean),
    contrastNum: Math.round(stdDev),
    satNum: satPct,
    ratioNum: ratio,
    edgeNum: edgePct,
    warmthNum: Math.round((warmCount / count) * 100),
    avgHex,
    bright: String(Math.round(mean)),
    contrast: String(Math.round(stdDev)),
    sat: satPct + '%',
    ratio: ratio.toFixed(2),
    edge: edgePct + '%'
  };
}


// =========================================================================
// PHASE D: MOUNT REGION SAMPLING (local only, no upload, zero cost)
// The six scored mounts (venus/jupiter/saturn/sun/mercury/moon; the
// Plain of Mars card stays unscored as before) are sampled as discs on
// the Phase C rectified image (520x640 canonical), centred on the same
// landmark anchors the SVG overlay draws (mountAnchorPoints), so the
// score follows the photo instead of the archetype demo preset.
// Any failure returns null and the caller keeps the demo scores.
// =========================================================================

export const MOUNT_SCORE_KEYS = ['venus', 'jupiter', 'saturn', 'sun', 'mercury', 'moon'];

const clampScore = (v) => Math.min(5, Math.max(1, Math.round(v)));
const median = (vals) => {
  const s = [...vals].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
};

/**
 * Sample brightness / contrast (luma std-dev) / edge density in a disc
 * around each mount anchor. Pure function over raw pixels.
 * pixels: { data, width, height } (RGBA). landmarks: 21 mapped points
 * in normalized rectified-image coords. Returns
 * { key: { bright, contrast, edge, samples, center } } or null when
 * the image/landmarks are unusable or any disc has too few opaque
 * pixels (e.g. warped-transparent area) — all-or-nothing so scores
 * never mix sampled and demo values.
 */
export function sampleMountRegions(pixels, landmarks, options = {}) {
  const anchors = mountAnchorPoints(landmarks);
  if (!anchors || !pixels || !pixels.data) return null;
  const { data, width, height } = pixels;
  if (!Number.isFinite(width) || !Number.isFinite(height) ||
      width < 32 || height < 32 || data.length < width * height * 4) {
    return null;
  }
  const radiusPx = Math.max(4, (options.radius || 0.042) * width);
  const expected = Math.PI * radiusPx * radiusPx;
  const minSamples = Math.max(40, expected * 0.35);

  const luma = new Float32Array(width * height);
  const opaque = new Uint8Array(width * height);
  for (let i = 0; i < width * height; i++) {
    const idx = i * 4;
    luma[i] = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
    opaque[i] = data[idx + 3] >= 128 ? 1 : 0;
  }

  const samples = {};
  for (const anchor of anchors) {
    const cx = anchor.x * width;
    const cy = anchor.y * height;
    const x0 = Math.max(0, Math.floor(cx - radiusPx));
    const x1 = Math.min(width - 1, Math.ceil(cx + radiusPx));
    const y0 = Math.max(0, Math.floor(cy - radiusPx));
    const y1 = Math.min(height - 1, Math.ceil(cy + radiusPx));
    let count = 0, sum = 0, edgeHits = 0, edgeTotal = 0;
    const values = [];
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        if (Math.hypot(x - cx, y - cy) > radiusPx) continue;
        const i = y * width + x;
        if (!opaque[i]) continue;
        count++;
        sum += luma[i];
        values.push(luma[i]);
        if (x + 1 < width && y + 1 < height && opaque[i + 1] && opaque[i + width]) {
          edgeTotal++;
          if (Math.abs(luma[i + 1] - luma[i]) + Math.abs(luma[i + width] - luma[i]) > 28) {
            edgeHits++;
          }
        }
      }
    }
    if (count < minSamples) return null;
    const mean = sum / count;
    let varSum = 0;
    for (const v of values) { const d = v - mean; varSum += d * d; }
    samples[anchor.key] = {
      bright: Math.round(mean),
      contrast: Math.round(Math.sqrt(varSum / count)),
      edge: edgeTotal ? Math.round((edgeHits / edgeTotal) * 100) : 0,
      samples: count,
      center: { x: anchor.x, y: anchor.y }
    };
  }
  return samples;
}

/**
 * Map mount samples to 1-5 scores (pure function). Mostly relative to
 * the palm's own median across mounts (so overall lighting does not
 * push every mount up/down together), plus a small absolute
 * contrast/texture term and an exposure penalty at the extremes:
 * near-black or blown-out regions read understated (1-2), a smooth
 * evenly-lit palm reads balanced (3), a locally brighter / more
 * textured mount reads full/active (4-5). Always clamped to 1-5.
 * Returns { key: score } or null for invalid input.
 */
export function scoreMountSamples(samples) {
  if (!samples) return null;
  for (const key of MOUNT_SCORE_KEYS) {
    const s = samples[key];
    if (!s || !Number.isFinite(s.bright) ||
        !Number.isFinite(s.contrast) || !Number.isFinite(s.edge)) {
      return null;
    }
  }
  const medBright = median(MOUNT_SCORE_KEYS.map(k => samples[k].bright));
  const medContrast = median(MOUNT_SCORE_KEYS.map(k => samples[k].contrast));
  const medEdge = median(MOUNT_SCORE_KEYS.map(k => samples[k].edge));

  const scores = {};
  for (const key of MOUNT_SCORE_KEYS) {
    const s = samples[key];
    // Phase E audit: old denominators (18/18/12) + gain 2.2 collapsed
    // scores to all-3 on ~61% of palms with small inter-mount differences
    // and made 1 and 5 practically unreachable (0% at small/moderate
    // differences). Sensitivity raised; uniform palm still scores all 3.
    const relative =
      0.55 * Math.tanh((s.bright - medBright) / 13) +
      0.25 * Math.tanh((s.contrast - medContrast) / 13) +
      0.20 * Math.tanh((s.edge - medEdge) / 9);
    const absolute =
      0.5 * Math.tanh((s.contrast - 18) / 22) +
      0.5 * Math.tanh((s.edge - 8) / 14);
    let exposure = 0;
    if (s.bright < 55) exposure = -0.65 * (55 - s.bright) / 55;
    else if (s.bright > 235) exposure = -0.65 * (s.bright - 235) / 20;
    const activity = 0.8 * relative + 0.2 * absolute + exposure;
    scores[key] = clampScore(3 + 3.0 * activity);
  }
  return scores;
}

/** Sample + score in one step; null on any failure (keep demo scores). */
export function deriveMountScores(pixels, landmarks, options = {}) {
  const samples = sampleMountRegions(pixels, landmarks, options);
  if (!samples) return null;
  const scores = scoreMountSamples(samples);
  if (!scores) return null;
  return { scores, samples, source: 'rectified-sampling' };
}

/** Canvas wrapper: read pixels locally; null on any failure. */
export function sampleMountScoresFromCanvas(canvas, landmarks) {
  try {
    if (!canvas || !canvas.width || !canvas.height) return null;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    return deriveMountScores(
      { data: imageData.data, width: canvas.width, height: canvas.height },
      landmarks
    );
  } catch (e) {
    return null;
  }
}

/**
 * Replace report mount scores with sampled ones (score field only;
 * lean/note/watch wording untouched). All-or-nothing: returns false
 * and changes nothing unless every scored mount has a valid 1-5 score.
 */
export function applyMountScores(report, scores) {
  if (!report || !Array.isArray(report.mounts) || !scores) return false;
  for (const key of MOUNT_SCORE_KEYS) {
    const v = scores[key];
    if (!Number.isInteger(v) || v < 1 || v > 5) return false;
    if (!report.mounts.some(m => m.key === key)) return false;
  }
  report.mounts = report.mounts.map(m =>
    MOUNT_SCORE_KEYS.includes(m.key) ? { ...m, score: scores[m.key] } : m
  );
  return true;
}
