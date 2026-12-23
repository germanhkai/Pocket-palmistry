// =========================================================================
// MEDIAPIPE HAND LANDMARKS MODULE (Phase B)
// Reference: samuelwbarber/palm-line-reader, dhruvpandit46/Palm-Reading
// 100% browser-local execution; no images ever leave the user's device.
// The MediaPipe library + model are lazy-loaded from CDN on first photo
// use (browser-cached afterwards). Any load/detect failure gracefully
// falls back to the Phase A Canvas-metrics mode — the caller always gets
// a resolved result, never a rejection.
// =========================================================================

const TASKS_VISION_VERSION = '0.10.14';
const TASKS_VISION_BUNDLE_URL =
  `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${TASKS_VISION_VERSION}/vision_bundle.mjs`;
const TASKS_VISION_WASM_URL =
  `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${TASKS_VISION_VERSION}/wasm`;
const HAND_LANDMARKER_MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const DEFAULT_TIMEOUT_MS = 20000;

export const MEDIAPIPE_STATUS = {
  phase: 'B',
  enabled: true,
  note: 'Phase B: MediaPipe HandLandmarker (21 points) lazy-loaded from CDN, ' +
    'local inference only, graceful fallback to Canvas metrics on any failure.'
};

function fallbackResult(reason) {
  return {
    detected: false,
    handedness: null,
    handednessScore: null,
    landmarks: [],
    worldLandmarks: [],
    source: 'fallback',
    reason
  };
}

function withTimeout(promise, timeoutMs) {
  let timer = null;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('mediapipe-timeout')), timeoutMs);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

let landmarkerPromise = null;

async function createLandmarkerFromCdn() {
  const vision = await import(/* @vite-ignore */ TASKS_VISION_BUNDLE_URL);
  const fileset = await vision.FilesetResolver.forVisionTasks(TASKS_VISION_WASM_URL);
  const options = (delegate) => ({
    baseOptions: { modelAssetPath: HAND_LANDMARKER_MODEL_URL, delegate },
    runningMode: 'IMAGE',
    numHands: 1,
    minHandDetectionConfidence: 0.5,
    minHandPresenceConfidence: 0.5,
    minTrackingConfidence: 0.5
  });
  try {
    return await vision.HandLandmarker.createFromOptions(fileset, options('GPU'));
  } catch (gpuError) {
    // GPU delegate unavailable on some devices/browsers — CPU still local.
    return vision.HandLandmarker.createFromOptions(fileset, options('CPU'));
  }
}

function loadLandmarker(createLandmarker) {
  if (!landmarkerPromise) {
    landmarkerPromise = Promise.resolve()
      .then(() => (createLandmarker ? createLandmarker() : createLandmarkerFromCdn()))
      .catch((err) => {
        // Allow a later retry (e.g. back online) instead of caching failure.
        landmarkerPromise = null;
        throw err;
      });
  }
  return landmarkerPromise;
}

function normalizePoints(points) {
  if (!Array.isArray(points) || points.length !== 21) return null;
  const normalized = points.map((p) => ({
    x: Number(p && p.x),
    y: Number(p && p.y),
    z: Number(p && p.z) || 0
  }));
  return normalized.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y))
    ? normalized
    : null;
}

/**
 * Normalize a raw HandLandmarker result into the module's stable shape.
 * Exported for unit testing with mocked library output.
 * Handedness labels are the subject's own left/right (per MediaPipe docs);
 * a horizontally mirrored image would invert them, so uploaded photos are
 * taken at face value and the raw label is preserved for Phase C.
 */
export function normalizeHandResult(raw) {
  const landmarks = normalizePoints(raw && raw.landmarks && raw.landmarks[0]);
  if (!landmarks) return fallbackResult('no-hand-detected');

  const worldLandmarks =
    normalizePoints(raw.worldLandmarks && raw.worldLandmarks[0]) ||
    normalizePoints(raw.world_landmarks && raw.world_landmarks[0]) ||
    [];

  const handednessList = raw.handednesses || raw.handedness || [];
  const category = (handednessList[0] && handednessList[0][0]) || {};
  const label = String(
    category.categoryName || category.category_name || category.displayName || ''
  ).toLowerCase();
  const handedness = label === 'left' || label === 'right' ? label : null;
  const score = Number(category.score);

  return {
    detected: true,
    handedness,
    handednessScore: Number.isFinite(score) ? score : null,
    landmarks,
    worldLandmarks,
    source: 'mediapipe',
    reason: null
  };
}

/**
 * Detect 21 hand landmarks locally. Never rejects: offline / CDN failure /
 * no hand all resolve to a fallback result so Phase A Canvas mode continues.
 * @param {HTMLImageElement|HTMLCanvasElement} imageSource
 * @param {{ timeoutMs?: number, createLandmarker?: Function }} [options]
 *        createLandmarker is a test seam for mocked library output.
 * @returns {Promise<{ detected: boolean, handedness: string|null,
 *   handednessScore: number|null, landmarks: Array, worldLandmarks: Array,
 *   source: string, reason: string|null }>}
 */
export async function detectHandLandmarks(imageSource, options = {}) {
  if (!imageSource) return fallbackResult('no-image-source');
  const timeoutMs = options.timeoutMs || DEFAULT_TIMEOUT_MS;
  try {
    const landmarker = await withTimeout(
      loadLandmarker(options.createLandmarker),
      timeoutMs
    );
    const raw = landmarker.detect(imageSource);
    return normalizeHandResult(raw);
  } catch (err) {
    const reason =
      err && err.message === 'mediapipe-timeout'
        ? 'timeout'
        : 'library-unavailable';
    return fallbackResult(reason);
  }
}
