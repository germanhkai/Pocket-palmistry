// Phase F DOM-flow tests with a minimal DOM shim: report rendering with
// measured analysis, detected-only hiding, copy text, language switch,
// demo report unchanged. Run: node tests/dom-flow.test.mjs
import { I18N } from '../js/i18n.js';
import { ARCHETYPES, deriveReportFromMetrics } from '../js/rules-engine.js';
import { buildPalmSvg } from '../js/svg-overlay.js';
import { createReportUI } from '../js/ui-report.js';
import { analyzePalmLines, applyLineAnalysis, palmFrame, LINE_DEFS } from '../js/palm-lines.js';

let pass = 0, fail = 0;
const check = (name, cond, extra = '') => {
  if (cond) { pass++; console.log(`  PASS ${name}`); }
  else { fail++; console.log(`  FAIL ${name} ${extra}`); }
};

function fakeEl() {
  const el = {
    innerHTML: '', textContent: '', className: '', src: '', dataset: {},
    style: {}, children: [],
    classList: {
      _set: new Set(),
      add(c) { this._set.add(c); },
      remove(c) { this._set.delete(c); },
      toggle(c, force) {
        if (force === undefined) force = !this._set.has(c);
        force ? this._set.add(c) : this._set.delete(c);
        return force;
      },
      contains(c) { return this._set.has(c); }
    },
    setAttribute() {}, getAttribute() { return ''; },
    addEventListener() {},
    querySelector() { return fakeEl(); },
    querySelectorAll() { return []; }
  };
  return el;
}

function makeUI(state) {
  const els = new Map();
  const $ = (sel) => {
    if (!els.has(sel)) els.set(sel, fakeEl());
    return els.get(sel);
  };
  const $$ = () => [];
  const T = () => I18N[state.lang];
  const L = (obj) => (obj && typeof obj === 'object' ? (obj[state.lang] ?? obj.zh ?? '') : obj);
  const ui = createReportUI({
    state, $, $$, T, L,
    cautionHtml: (t) => `<div>${T().cautionLabel}${t}</div>`,
    showToast: () => {},
    buildPalmSvg,
    syncHandUI: () => {}
  });
  return { ui, els, $ };
}

function baseState(report) {
  return {
    lang: 'zh', hand: 'left', sourceType: 'photo', photoDataUrl: 'data:x',
    rectifiedPhotoDataUrl: 'data:y', rectifiedLandmarks: null,
    layers: { major: true, mounts: true, quad: true, special: true },
    activeTab: 'all', currentReport: report,
    openAnat: new Set([0]), openGuide: new Set([0]),
    selectedMarkId: 'triangle', hiddenModules: new Set()
  };
}

// Synthetic measured analysis (reuse corridor drawing, compact version).
const LM = Array.from({ length: 21 }, () => ({ x: 0.5, y: 0.5 }));
LM[0] = { x: 0.5, y: 0.9 }; LM[2] = { x: 0.29, y: 0.66 };
LM[5] = { x: 0.32, y: 0.42 }; LM[9] = { x: 0.44, y: 0.4 };
LM[13] = { x: 0.56, y: 0.4 }; LM[17] = { x: 0.68, y: 0.43 };
const frame = palmFrame(LM);
const W = 520, H = 640;
function syntheticPalm(keys) {
  const data = new Uint8ClampedArray(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    data[i * 4] = 205; data[i * 4 + 1] = 168; data[i * 4 + 2] = 139; data[i * 4 + 3] = 255;
  }
  const px = { data, width: W, height: H };
  const stamp = (nx, ny) => {
    const cx = nx * W, cy = ny * H;
    for (let y = Math.floor(cy - 3); y <= cy + 3; y++) {
      for (let x = Math.floor(cx - 3); x <= cx + 3; x++) {
        if (x < 0 || y < 0 || x >= W || y >= H) continue;
        if (Math.hypot(x - cx, y - cy) > 3.2) continue;
        const i = (y * W + x) * 4;
        data[i] = Math.min(data[i], 130); data[i + 1] = Math.min(data[i + 1], 95);
        data[i + 2] = Math.min(data[i + 2], 70);
      }
    }
  };
  for (const key of keys) {
    const corridor = LINE_DEFS.find(d => d.key === key).corridor;
    for (let s = 0; s <= 200; s++) {
      const t = s / 200, segs = corridor.length - 1;
      const pos = t * segs, i = Math.min(segs - 1, Math.floor(pos)), f = pos - i;
      const u = corridor[i][0] + (corridor[i + 1][0] - corridor[i][0]) * f;
      const v = corridor[i][1] + (corridor[i + 1][1] - corridor[i][1]) * f;
      const p = frame.uvToXY(u, v);
      stamp(p.x, p.y);
    }
  }
  return px;
}

console.log('== measured report renders (zh) ==');
{
  const report = JSON.parse(JSON.stringify(ARCHETYPES.earth));
  const analysis = analyzePalmLines(syntheticPalm(['life', 'head', 'heart', 'fate', 'health']), LM);
  applyLineAnalysis(report, analysis);
  const state = baseState(report);
  state.rectifiedLandmarks = LM;
  const { ui, $ } = makeUI(state);
  ui.renderReport();
  const majorHtml = $('#major-lines-container').innerHTML;
  check('texture block rendered', majorHtml.includes('掌紋整體紋理'));
  check('measured badges rendered', majorHtml.includes('相片實測') && majorHtml.includes('深淺：'));
  check('measured copy rendered', majorHtml.includes('相片量度'));
  const svg = $('#report-svg-wrap').innerHTML;
  check('svg has measured paths', svg.includes('<path') && svg.includes('#B23A2E'));
  const copy = ui.buildCopyText();
  check('copy includes measured + disclaimer',
    copy.includes('相片量度') && copy.includes('僅供娛樂參考'));
  check('copy hides undetected marriage/sun',
    !copy.includes('婚姻紋') || copy.includes('未見明顯健康紋') === false);
  check('health transient in copy', copy.includes('最易生滅'));
  check('no banned words in copy',
    !/自殺|壽命|死亡預|癌症|醫療診斷/.test(copy));
}

console.log('== blank photo: aux/marking/special modules hidden ==');
{
  const report = JSON.parse(JSON.stringify(ARCHETYPES.wood));
  const analysis = analyzePalmLines(syntheticPalm([]), LM);
  applyLineAnalysis(report, analysis);
  const state = baseState(report);
  state.rectifiedLandmarks = LM;
  const { ui, $ } = makeUI(state);
  ui.renderReport();
  check('mod-sec hidden', state.hiddenModules.has('mod-sec'));
  check('mod-9m hidden', state.hiddenModules.has('mod-9m'));
  check('mod-5 hidden', state.hiddenModules.has('mod-5'));
  check('health pacing pill shown',
    $('#health-pacing-slot').innerHTML.includes('最易生滅之紋'));
  const copy = ui.buildCopyText();
  check('copy: no markings section', !copy.includes('【明顯記號】'));
  check('copy: honest not-detected', copy.includes('未能清晰偵測'));
}

console.log('== english single-language ==');
{
  const report = JSON.parse(JSON.stringify(ARCHETYPES.metal || ARCHETYPES.earth));
  const analysis = analyzePalmLines(syntheticPalm(['life', 'head', 'heart']), LM);
  applyLineAnalysis(report, analysis);
  const state = baseState(report);
  state.lang = 'en';
  state.rectifiedLandmarks = LM;
  const { ui, $ } = makeUI(state);
  ui.renderReport();
  const majorHtml = $('#major-lines-container').innerHTML;
  check('en measured badges', majorHtml.includes('Photo-measured') && majorHtml.includes('Depth:'));
  check('en no zh measured copy', !majorHtml.includes('相片量度'));
  const copy = ui.buildCopyText();
  check('en copy disclaimer', copy.includes('For Entertainment Purposes Only'));
}

console.log('== demo report unchanged (no analysis) ==');
{
  const report = JSON.parse(JSON.stringify(ARCHETYPES.earth));
  const state = baseState(report);
  state.sourceType = 'demo'; state.photoDataUrl = null; state.rectifiedPhotoDataUrl = null;
  const { ui, $ } = makeUI(state);
  ui.renderReport();
  const majorHtml = $('#major-lines-container').innerHTML;
  check('demo: no measured badges', !majorHtml.includes('相片實測'));
  check('demo: archetype markings still show',
    report.markings.some(m => m.status === 'present'));
  check('demo svg schematic', $('#report-svg-wrap').innerHTML.includes('M84 178'));
}

console.log('== deriveReportFromMetrics still works ==');
{
  const metrics = { bright: '150', contrast: '44', sat: '32%', ratio: '0.82', edge: '20%',
    brightNum: 150, contrastNum: 44, satNum: 32, ratioNum: 0.82, edgeNum: 20,
    warmthNum: 60, avgHex: '#D8B398' };
  const r = deriveReportFromMetrics(metrics, null);
  check('fallback report ok', !!r && Array.isArray(r.major) && r.major.length === 4);
}

console.log(`\nDOM flow tests: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
