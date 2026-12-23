// =========================================================================
// PERSPECTIVE RECTIFICATION MODULE (Phase C)
// 100% browser-local Canvas computation; no images ever leave the device,
// no extra library. Uses the Phase B 21 hand landmarks to compute a palm
// ROI quad and warp it (homography) into the canonical palm region of the
// 260x320 SVG overlay space, so report annotations sit on the real palm.
// Any missing/degenerate landmarks or canvas failure is a no-op fallback:
// the caller keeps the original photo + schematic overlay coordinates.
// =========================================================================

export const RECTIFICATION_STATUS = {
  phase: 'C',
  enabled: true,
  note: 'Phase C: palm ROI crop + homography rectification from Phase B ' +
    'landmarks, local Canvas only, no-op fallback to the original photo.'
};

// Canonical destination quad (normalized output coords, order TL,TR,BR,BL
// anatomically: index-MCP side -> pinky-MCP side -> wrist/pinky -> wrist/
// index). Matches the schematic palm in svg-overlay.js (viewBox 260x320):
// MCP row lands near y=128-145, wrist near y=285, palm x within 73-187.
export const CANONICAL_PALM_QUAD = [
  { x: 0.30, y: 0.40 },
  { x: 0.70, y: 0.40 },
  { x: 0.72, y: 0.92 },
  { x: 0.28, y: 0.92 }
];

const DEFAULT_OUTPUT_WIDTH = 520; // 2x the 260x320 SVG space
const DEFAULT_OUTPUT_HEIGHT = 640;
const MAX_SOURCE_DIM = 1600; // cap sampling cost on huge photos

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const avg = (pts) => ({
  x: pts.reduce((s, p) => s + p.x, 0) / pts.length,
  y: pts.reduce((s, p) => s + p.y, 0) / pts.length
});

/** Accept a landmarks array or a Phase B result object; null if unusable. */
export function normalizeLandmarks(input) {
  const pts = Array.isArray(input) ? input : input && input.landmarks;
  if (!Array.isArray(pts) || pts.length !== 21) return null;
  const normalized = pts.map((p) => ({
    x: Number(p && p.x),
    y: Number(p && p.y),
    z: Number(p && p.z) || 0
  }));
  return normalized.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y))
    ? normalized
    : null;
}

/**
 * Palm ROI quad from landmarks (normalized image coords, clamped to the
 * image). Top edge = index MCP (5) -> pinky MCP (17), expanded slightly;
 * bottom edge centred on the wrist (0), extrapolated along the palm axis.
 * Returns null for degenerate geometry (tiny/collapsed palm).
 */
export function computePalmQuad(landmarksInput) {
  const lm = normalizeLandmarks(landmarksInput);
  if (!lm) return null;
  const wrist = lm[0];
  const indexMcp = lm[5];
  const pinkyMcp = lm[17];
  const topMid = avg([lm[5], lm[9], lm[13], lm[17]]);
  const palmWidth = dist(indexMcp, pinkyMcp);
  const palmLength = dist(wrist, topMid);
  if (palmWidth < 0.03 || palmLength < 0.05) return null;

  const side = {
    x: (pinkyMcp.x - indexMcp.x) / palmWidth,
    y: (pinkyMcp.y - indexMcp.y) / palmWidth
  };
  const up = {
    x: (topMid.x - wrist.x) / palmLength,
    y: (topMid.y - wrist.y) / palmLength
  };
  const expandSide = palmWidth * 0.18;
  const expandTop = palmLength * 0.08;
  const bottomCentre = {
    x: wrist.x - up.x * palmLength * 0.08,
    y: wrist.y - up.y * palmLength * 0.08
  };
  const halfBottom = palmWidth * 0.62;
  const raw = [
    { // TL (index side)
      x: indexMcp.x - side.x * expandSide + up.x * expandTop,
      y: indexMcp.y - side.y * expandSide + up.y * expandTop
    },
    { // TR (pinky side)
      x: pinkyMcp.x + side.x * expandSide + up.x * expandTop,
      y: pinkyMcp.y + side.y * expandSide + up.y * expandTop
    },
    { // BR
      x: bottomCentre.x + side.x * halfBottom,
      y: bottomCentre.y + side.y * halfBottom
    },
    { // BL
      x: bottomCentre.x - side.x * halfBottom,
      y: bottomCentre.y - side.y * halfBottom
    }
  ];
  const quad = raw.map((p) => ({ x: clamp01(p.x), y: clamp01(p.y) }));
  // Reject collapsed / self-intersecting quads (e.g. clamping crushed it).
  let area2 = 0;
  for (let i = 0; i < 4; i++) {
    const a = quad[i];
    const b = quad[(i + 1) % 4];
    area2 += a.x * b.y - b.x * a.y;
  }
  if (Math.abs(area2) / 2 < 0.002) return null;
  const signs = quad.map((p, i) => {
    const a = quad[(i + 1) % 4];
    const b = quad[(i + 2) % 4];
    return Math.sign((a.x - p.x) * (b.y - a.y) - (a.y - p.y) * (b.x - a.x));
  });
  if (signs.some((s) => s === 0) || !signs.every((s) => s === signs[0])) {
    return null;
  }
  return quad;
}

/** Axis-aligned ROI (normalized) around a quad, clamped to the image. */
export function quadRoi(quad) {
  const xs = quad.map((p) => p.x);
  const ys = quad.map((p) => p.y);
  return {
    x: clamp01(Math.min(...xs)),
    y: clamp01(Math.min(...ys)),
    width: clamp01(Math.max(...xs)) - clamp01(Math.min(...xs)),
    height: clamp01(Math.max(...ys)) - clamp01(Math.min(...ys))
  };
}

/**
 * Homography mapping srcQuad -> dstQuad (4 points each). Returns a 3x3
 * matrix as a flat 9-array (h[8] = 1), or null if singular.
 */
export function computeHomography(srcQuad, dstQuad) {
  const A = [];
  const b = [];
  for (let i = 0; i < 4; i++) {
    const { x, y } = srcQuad[i];
    const { x: u, y: v } = dstQuad[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }
  // Gaussian elimination with partial pivoting (8x8).
  const n = 8;
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let row = col + 1; row < n; row++) {
      if (Math.abs(A[row][col]) > Math.abs(A[pivot][col])) pivot = row;
    }
    if (Math.abs(A[pivot][col]) < 1e-12) return null;
    [A[col], A[pivot]] = [A[pivot], A[col]];
    [b[col], b[pivot]] = [b[pivot], b[col]];
    for (let row = 0; row < n; row++) {
      if (row === col) continue;
      const factor = A[row][col] / A[col][col];
      for (let k = col; k < n; k++) A[row][k] -= factor * A[col][k];
      b[row] -= factor * b[col];
    }
  }
  const h = b.map((v, i) => v / A[i][i]);
  return [...h, 1];
}

export function applyHomography(h, p) {
  const w = h[6] * p.x + h[7] * p.y + h[8];
  if (!Number.isFinite(w) || Math.abs(w) < 1e-12) return null;
  return {
    x: (h[0] * p.x + h[1] * p.y + h[2]) / w,
    y: (h[3] * p.x + h[4] * p.y + h[5]) / w
  };
}

/**
 * Pure pixel warp (testable without a browser): inverse-maps every output
 * pixel through dst->src homography with bilinear sampling. Pixels mapping
 * outside the source stay transparent.
 * src/dst: { data: Uint8ClampedArray, width, height }
 */
export function warpPixels(src, dstWidth, dstHeight, dstToSrc) {
  const out = new Uint8ClampedArray(dstWidth * dstHeight * 4);
  for (let dy = 0; dy < dstHeight; dy++) {
    for (let dx = 0; dx < dstWidth; dx++) {
      const p = applyHomography(dstToSrc, {
        x: (dx + 0.5) / dstWidth,
        y: (dy + 0.5) / dstHeight
      });
      if (!p || p.x < 0 || p.x > 1 || p.y < 0 || p.y > 1) continue;
      const sx = p.x * (src.width - 1);
      const sy = p.y * (src.height - 1);
      const x0 = Math.floor(sx);
      const y0 = Math.floor(sy);
      const x1 = Math.min(x0 + 1, src.width - 1);
      const y1 = Math.min(y0 + 1, src.height - 1);
      const fx = sx - x0;
      const fy = sy - y0;
      const di = (dy * dstWidth + dx) * 4;
      for (let c = 0; c < 4; c++) {
        const top =
          src.data[(y0 * src.width + x0) * 4 + c] * (1 - fx) +
          src.data[(y0 * src.width + x1) * 4 + c] * fx;
        const bottom =
          src.data[(y1 * src.width + x0) * 4 + c] * (1 - fx) +
          src.data[(y1 * src.width + x1) * 4 + c] * fx;
        out[di + c] = top * (1 - fy) + bottom * fy;
      }
    }
  }
  return { data: out, width: dstWidth, height: dstHeight };
}

function fallbackResult(imageSource, reason) {
  return {
    rectified: false,
    canvas: null,
    source: imageSource,
    landmarks: null,
    quad: null,
    roi: null,
    reason
  };
}

/**
 * Rectify the palm in imageSource using Phase B landmarks. Never rejects.
 * On success: { rectified:true, canvas, source, landmarks (21 points in
 * normalized rectified-image coords), quad, roi, reason:null }.
 * On any failure: no-op fallback with the original source (interface kept
 * compatible with the Phase A stub's { rectified, canvas, source }).
 */
export async function rectifyPalmPerspective(imageSource, landmarksInput = [], options = {}) {
  try {
    if (!imageSource) return fallbackResult(imageSource, 'no-image-source');
    const landmarks = normalizeLandmarks(landmarksInput);
    if (!landmarks) return fallbackResult(imageSource, 'no-landmarks');
    const quad = computePalmQuad(landmarks);
    if (!quad) return fallbackResult(imageSource, 'degenerate-quad');
    const srcToDst = computeHomography(quad, CANONICAL_PALM_QUAD);
    const dstToSrc = computeHomography(CANONICAL_PALM_QUAD, quad);
    if (!srcToDst || !dstToSrc) {
      return fallbackResult(imageSource, 'singular-homography');
    }
    const mapped = landmarks.map((p) => {
      const m = applyHomography(srcToDst, p);
      return m ? { x: m.x, y: m.y, z: p.z } : null;
    });
    if (mapped.some((p) => !p)) {
      return fallbackResult(imageSource, 'singular-homography');
    }

    const createCanvas =
      options.createCanvas ||
      (typeof document !== 'undefined'
        ? () => document.createElement('canvas')
        : null);
    if (!createCanvas) return fallbackResult(imageSource, 'no-canvas');

    const srcW = imageSource.naturalWidth || imageSource.width;
    const srcH = imageSource.naturalHeight || imageSource.height;
    if (!srcW || !srcH) return fallbackResult(imageSource, 'no-image-size');
    const scale = Math.min(1, MAX_SOURCE_DIM / Math.max(srcW, srcH));
    const sampleW = Math.max(2, Math.round(srcW * scale));
    const sampleH = Math.max(2, Math.round(srcH * scale));

    const sampleCanvas = createCanvas();
    sampleCanvas.width = sampleW;
    sampleCanvas.height = sampleH;
    const sampleCtx = sampleCanvas.getContext('2d');
    sampleCtx.drawImage(imageSource, 0, 0, sampleW, sampleH);
    const srcPixels = sampleCtx.getImageData(0, 0, sampleW, sampleH);

    const outW = options.outputWidth || DEFAULT_OUTPUT_WIDTH;
    const outH = options.outputHeight || DEFAULT_OUTPUT_HEIGHT;
    const warped = warpPixels(
      { data: srcPixels.data, width: sampleW, height: sampleH },
      outW,
      outH,
      dstToSrc
    );
    const canvas = createCanvas();
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    const imageData =
      typeof ImageData !== 'undefined'
        ? new ImageData(warped.data, outW, outH)
        : { data: warped.data, width: outW, height: outH };
    ctx.putImageData(imageData, 0, 0);

    return {
      rectified: true,
      canvas,
      source: imageSource,
      landmarks: mapped,
      quad,
      roi: quadRoi(quad),
      reason: null
    };
  } catch (err) {
    return fallbackResult(imageSource, 'rectification-failed');
  }
}
