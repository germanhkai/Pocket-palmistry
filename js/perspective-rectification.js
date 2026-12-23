// =========================================================================
// PERSPECTIVE RECTIFICATION MODULE (Phase A Stub — Phase B Ready)
// Reference: yeonsumia/palmistry (browser-local WASM / Canvas ROI warping)
// 100% browser-local execution; no images ever leave the user's device.
// =========================================================================

export const RECTIFICATION_STATUS = {
  phase: 'A-stub',
  enabled: false,
  note: 'Phase A analyzes the uploaded palm image directly. Phase B can add palm-plane homography rectification here.'
};

/**
 * Stub palm perspective rectification.
 * @param {HTMLImageElement|HTMLCanvasElement} imageSource
 * @param {Array} _landmarks
 * @returns {Promise<{ rectified: boolean, canvas: HTMLCanvasElement|null, source: HTMLImageElement|HTMLCanvasElement }>}
 */
export async function rectifyPalmPerspective(imageSource, _landmarks = []) {
  return {
    rectified: false,
    canvas: null,
    source: imageSource
  };
}
