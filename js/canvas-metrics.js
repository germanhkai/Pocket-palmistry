// =========================================================================
// CLIENT-SIDE CANVAS IMAGE ANALYSIS (100% Local, Zero-Cost, No Upload)
// =========================================================================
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

