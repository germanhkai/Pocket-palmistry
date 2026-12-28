// =========================================================================
// SVG PALM GENERATOR (with Quadrangle & Great Triangle Layer!)
// =========================================================================

/**
 * Phase C/D shared mount anchors: normalized coords in the rectified
 * image for the six scored mounts, interpolated from the mapped
 * landmarks toward the wrist. Phase D sampling (canvas-metrics.js)
 * imports this so sampled regions sit exactly under the SVG marks.
 * Returns null for missing/invalid landmarks.
 */
export function mountAnchorPoints(landmarks) {
  if (!Array.isArray(landmarks) || landmarks.length !== 21 ||
      !landmarks.every(p => p && Number.isFinite(p.x) && Number.isFinite(p.y))) {
    return null;
  }
  const lerp = (a, b, f) => ({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f });
  const lm = landmarks;
  return [
    { key: 'jupiter', ...lerp(lm[5], lm[0], 0.16) },
    { key: 'saturn', ...lerp(lm[9], lm[0], 0.14) },
    { key: 'sun', ...lerp(lm[13], lm[0], 0.14) },
    { key: 'mercury', ...lerp(lm[17], lm[0], 0.18) },
    { key: 'venus', ...lerp(lm[2], lm[0], 0.25) },
    { key: 'moon', ...lerp(lm[17], lm[0], 0.72) }
  ];
}

export function buildPalmSvg({ mode = 'report', report, layers = { major: true, mounts: true, quad: true, special: true }, showBaseHand = true, t, lang = 'zh', landmarks = null }) {
  // Phase C: when rectified landmarks are supplied (normalized coords in
  // the rectified image, which shares this 260x320 space), anchor mount /
  // quadrangle / triangle marks to the real palm. Without them the
  // schematic coordinates below are used unchanged (fallback).
  const lm = Array.isArray(landmarks) && landmarks.length === 21 &&
    landmarks.every(p => p && Number.isFinite(p.x) && Number.isFinite(p.y))
    ? landmarks.map(p => ({ x: Math.min(248, Math.max(12, p.x * 260)), y: Math.min(308, Math.max(12, p.y * 320)) }))
    : null;
  const lerpPt = (a, b, f) => ({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f });
  const ptStr = (pts) => pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const hasSimian = report && report.special.find(s => s.key === 'simian')?.status === 'present';
  const hasTriple = report && report.special.find(s => s.key === 'triple')?.status === 'present';
  const hasPhoenix = report && report.special.find(s => s.key === 'phoenix')?.status === 'present';

  const baseFill = showBaseHand ? 'rgba(247, 236, 217, 0.92)' : 'rgba(255, 253, 248, 0.08)';
  const baseStroke = mode === 'scan' ? '#E8B968' : (showBaseHand ? '#B89B72' : 'rgba(255,253,248,0.68)');
  const drawCls = mode === 'scan' ? 'draw-line' : '';

  // Quadrangle & Great Triangle highlights
  const quadMarkup = layers.quad ? `
    <g>
      <polygon points="${lm ? ptStr([lerpPt(lm[5], lm[0], 0.18), lerpPt(lm[17], lm[0], 0.18), lerpPt(lm[17], lm[0], 0.55), lerpPt(lm[5], lm[0], 0.55)]) : '98,154 168,171 163,212 96,184'}" fill="rgba(194,155,82,0.18)" stroke="#8F6D2C" stroke-width="1.2" stroke-dasharray="3 2"
        style="cursor:pointer;" data-info="${t.lineTags.quad}" />
      <polygon points="${lm ? ptStr([lerpPt(lm[5], lm[0], 0.35), lerpPt(lm[9], lm[0], 0.45), lerpPt(lm[9], lm[0], 0.85)]) : '103,186 128,196 124,244'}" fill="rgba(62,107,91,0.18)" stroke="#3E6B5B" stroke-width="1.2" stroke-dasharray="3 2"
        style="cursor:pointer;" data-info="${t.lineTags.tri}" />
    </g>
  ` : '';

  const mountCoords = lm ? mountAnchorPoints(landmarks).map(m => ({
    key: m.key,
    x: Math.min(248, Math.max(12, m.x * 260)),
    y: Math.min(308, Math.max(12, m.y * 320))
  })) : [
    { key: 'jupiter', x: 102, y: 148 },
    { key: 'saturn', x: 126, y: 142 },
    { key: 'sun', x: 150, y: 146 },
    { key: 'mercury', x: 170, y: 158 },
    { key: 'venus', x: 96, y: 234 },
    { key: 'moon', x: 156, y: 242 }
  ];

  const mountMarkup = layers.mounts ? mountCoords.map(m => {
    const score = report?.mounts?.find(x => x.key === m.key)?.score || 3;
    const r = 10 + score * 1.4;
    const info = `${t.mountNames[m.key]} · ${t.lineTags.fullness} ${score}/5`;
    return `
      <g class="svg-interactive" data-info="${info}" style="cursor:pointer;">
        <circle cx="${m.x}" cy="${m.y}" r="${r}" fill="rgba(194,155,82,0.28)" stroke="#C29B52" stroke-width="1.4" />
        <text class="svg-label" x="${m.x}" y="${m.y + 3.5}" text-anchor="middle" font-size="${lang === 'zh' ? '10.5' : '8.8'}" font-weight="700" fill="#6E521C">${t.mountLabels[m.key]}</text>
      </g>
    `;
  }).join('') : '';

  const lifePath = hasTriple ? 'M86 190 C112 206 124 236 120 278' : 'M84 178 C110 198 124 232 119 278';
  const headPath = hasSimian ? 'M84 176 C116 178 148 178 175 180' : (hasTriple ? 'M88 174 C118 182 142 198 166 214' : 'M85 178 C115 186 140 202 165 218');
  const heartPath = hasSimian ? '' : 'M173 169 C149 162 125 157 98 148';

  // Phase F: measured line paths (normalized rectified coords) replace
  // the schematic paths for detected lines; undetected main lines are
  // not drawn as if seen. Auxiliary measured paths join the special
  // layer; detected markings get a marker at their measured position.
  const measured = report && report.lineAnalysis ? report.lineAnalysis : null;
  const pathD = (pts) => pts && pts.length > 1
    ? 'M' + pts.map(p => `${(p.x * 260).toFixed(1)} ${(p.y * 320).toFixed(1)}`).join(' L')
    : '';
  const mLife = measured ? pathD(measured.paths.life) : '';
  const mHead = measured ? pathD(measured.paths.head) : '';
  const mHeart = measured ? pathD(measured.paths.heart) : '';
  const mFate = measured ? pathD(measured.paths.fate) : '';

  const majorMarkup = layers.major ? `
    <g>
      ${measured
        ? `${mLife ? `<path class="${drawCls}" d="${mLife}" stroke="#B23A2E" stroke-width="3.2" stroke-linecap="round" fill="none" style="cursor:pointer;" data-info="${t.lineTags.life}" />` : ''}
      ${mHead ? `<path class="${drawCls} d2" d="${mHead}" stroke="#3E6B5B" stroke-width="3" stroke-linecap="round" fill="none" style="cursor:pointer;" data-info="${t.lineTags.head}" />` : ''}
      ${mHeart ? `<path class="${drawCls} d3" d="${mHeart}" stroke="#C29B52" stroke-width="3" stroke-linecap="round" fill="none" style="cursor:pointer;" data-info="${t.lineTags.heart}" />` : ''}
      ${mFate ? `<path class="${drawCls} d4" d="${mFate}" stroke="#8C6D3F" stroke-width="1.8" stroke-dasharray="3 3" opacity="0.85" fill="none" style="cursor:pointer;" data-info="${t.lineTags.fate}" />` : ''}`
        : `<path class="${drawCls}" d="${lifePath}" stroke="#B23A2E" stroke-width="3.2" stroke-linecap="round" fill="none" style="cursor:pointer;" data-info="${t.lineTags.life}" />
      <path class="${drawCls} d2" d="${headPath}" stroke="#3E6B5B" stroke-width="3" stroke-linecap="round" fill="none" style="cursor:pointer;" data-info="${hasSimian ? t.lineTags.simian : t.lineTags.head}" />
      ${heartPath ? `<path class="${drawCls} d3" d="${heartPath}" stroke="#C29B52" stroke-width="3" stroke-linecap="round" fill="none" style="cursor:pointer;" data-info="${t.lineTags.heart}" />` : ''}
      <path class="${drawCls} d4" d="M128 272 C128 232 128 194 129 156" stroke="#8C6D3F" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.72" fill="none" style="cursor:pointer;" data-info="${t.lineTags.fate}" />`}
    </g>
  ` : '';

  const hasIntuition = report && report.secondary?.find(s => s.key === 'intuition')?.status === 'clear';
  const hasIndulgence = report && report.secondary?.find(s => s.key === 'indulgence')?.status === 'clear';
  const hasHealth = report && report.minor?.find(s => s.key === 'health')?.status === 'clear';

  const specialMarkup = layers.special ? `
    <g>
      ${hasSimian ? `<circle cx="132" cy="178" r="7" fill="rgba(178,58,46,0.22)" stroke="#B23A2E" stroke-width="1.5" style="cursor:pointer;" data-info="${t.lineTags.simian}" />` : ''}
      ${hasTriple ? `<circle cx="86" cy="182" r="8" fill="rgba(62,107,91,0.2)" stroke="#3E6B5B" stroke-width="1.5" stroke-dasharray="2 2" style="cursor:pointer;" data-info="${t.lineTags.triple}" />` : ''}
      ${hasPhoenix ? `<ellipse cx="52" cy="164" rx="7" ry="4.5" transform="rotate(-36 52 164)" fill="rgba(62,107,91,0.26)" stroke="#3E6B5B" stroke-width="1.5" style="cursor:pointer;" data-info="${t.lineTags.phoenix}" />` : ''}
      ${hasIntuition ? `<path d="M168 172 Q182 212 162 252" stroke="#3E6B5B" stroke-width="1.8" stroke-dasharray="3 2" fill="none" opacity="0.88" style="cursor:pointer;" data-info="${t.lineTags.intuition}" />` : ''}
      ${hasHealth ? `<path d="M116 266 Q135 232 146 210 T166 168" stroke="#9A7228" stroke-width="1.6" stroke-dasharray="4 3" fill="none" opacity="0.86" style="cursor:pointer;" data-info="${t.lineTags.health}" />` : ''}
      ${hasIndulgence ? `<g stroke="#B23A2E" stroke-width="1.4" opacity="0.72" style="cursor:pointer;" data-info="${t.lineTags.indulgence}"><line x1="149" y1="262" x2="164" y2="258" /><line x1="147" y1="268" x2="161" y2="265" /></g>` : ''}
      ${measured ? `
      ${pathD(measured.paths.sun) ? `<path d="${pathD(measured.paths.sun)}" stroke="#B8860B" stroke-width="1.6" stroke-dasharray="3 2" fill="none" opacity="0.9" style="cursor:pointer;" data-info="${t.lineTags.sun || 'Sun Line'}" />` : ''}
      ${pathD(measured.paths.marriage) ? `<path d="${pathD(measured.paths.marriage)}" stroke="#A0522D" stroke-width="1.8" fill="none" opacity="0.9" style="cursor:pointer;" data-info="${t.lineTags.marriage || 'Marriage Line'}" />` : ''}
      ${pathD(measured.paths.health) ? `<path d="${pathD(measured.paths.health)}" stroke="#9A7228" stroke-width="1.6" stroke-dasharray="4 3" fill="none" opacity="0.9" style="cursor:pointer;" data-info="${t.lineTags.health}" />` : ''}
      ${(measured.markings || []).map(mk => `
        <g style="cursor:pointer;" data-info="${t.lineTags[mk.id] || mk.id}">
          <circle cx="${(mk.x * 260).toFixed(1)}" cy="${(mk.y * 320).toFixed(1)}" r="8" fill="rgba(178,58,46,0.18)" stroke="#B23A2E" stroke-width="1.4" />
          <text x="${(mk.x * 260).toFixed(1)}" y="${(mk.y * 320 + 3.5).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="#B23A2E">${{ cross: '✚', star: '✦', island: '◎', grille: '▦', triangle: '△' }[mk.id] || '•'}</text>
        </g>`).join('')}` : ''}
    </g>
  ` : '';

  return `
    <svg viewBox="0 0 260 320" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Annotated palm diagram">
      <path d="M98 292 C78 274 68 242 66 206 C64 192 50 174 36 154 C27 141 32 128 45 129 C55 130 66 144 74 157 L74 102 C74 88 89 88 91 102 L93 144 L97 66 C98 51 114 51 115 66 L116 135 L125 52 C126 36 143 36 144 52 L144 134 L154 68 C156 54 172 56 171 70 L165 148 L178 106 C183 93 197 98 193 112 L179 180 C176 218 168 258 148 292 Z"
        fill="${baseFill}" stroke="${baseStroke}" stroke-width="${showBaseHand ? '2' : '1.6'}" />
      ${quadMarkup}
      ${mountMarkup}
      ${majorMarkup}
      ${specialMarkup}
    </svg>
  `;
}

