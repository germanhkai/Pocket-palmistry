// =========================================================================
// MEDIAPIPE HAND LANDMARKS MODULE (Phase A Stub — Phase B Ready)
// Reference: samuelwbarber/palm-line-reader, dhruvpandit46/Palm-Reading
// 100% browser-local execution; no images ever leave the user's device.
// =========================================================================

export const MEDIAPIPE_STATUS = {
  phase: 'A-stub',
  enabled: false,
  note: 'Phase A uses local HTML5 Canvas metrics. Phase B can plug in MediaPipe 21-point hand landmarks here.'
};

/**
 * Stub detector for 21 hand landmarks.
 * @param {HTMLImageElement|HTMLCanvasElement} _imageSource
 * @returns {Promise<{ detected: boolean, handedness: string|null, landmarks: Array }>}
 */
export async function detectHandLandmarks(_imageSource) {
  return {
    detected: false,
    handedness: null,
    landmarks: []
  };
}
