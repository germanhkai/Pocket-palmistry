import { I18N, loadSavedLang, saveLang, getText, pickLang } from './i18n.js';
import { ARCHETYPES, deriveReportFromMetrics } from './rules-engine.js';
import { analyzeImageLocally, sampleMountScoresFromCanvas, applyMountScores } from './canvas-metrics.js';
import { analyzePalmLinesFromCanvas, applyLineAnalysis } from './palm-lines.js';
import { detectHandLandmarks } from './mediapipe-landmarks.js';
import { rectifyPalmPerspective } from './perspective-rectification.js';
import { buildPalmSvg } from './svg-overlay.js';
import { createReportUI } from './ui-report.js';


// =========================================================================
// STATE
// =========================================================================
// loadSavedLang imported from ./i18n.js
function _unusedLoadSavedLang() {
  try {
    return localStorage.getItem('palmistry_lang') === 'en' ? 'en' : 'zh';
  } catch (e) {
    return 'zh';
  }
}

const state = {
  lang: loadSavedLang(),
  hand: 'left',
  demoKey: 'earth',
  sourceType: 'demo',
  photoDataUrl: null,
  layers: { major: true, mounts: true, quad: true, special: true },
  activeTab: 'all',
  scanTimer: null,
  currentReport: null,
  handLandmarks: null, // Phase B result (21 points); null in demo/fallback
  rectifiedPhotoDataUrl: null, // Phase C warped palm image; null = original photo
  rectifiedLandmarks: null, // Phase C landmarks in rectified-image coords
  mountScoreSource: null, // Phase D: 'rectified-sampling' or null = demo scores
  lineAnalysisSource: null, // Phase F: 'rectified-line-analysis' or null
  openAnat: new Set([0]),
  openGuide: new Set([0]),
  selectedMarkId: 'triangle'
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const T = () => I18N[state.lang];
const L = (obj) => (obj && typeof obj === 'object' ? (obj[state.lang] ?? obj.zh ?? '') : obj);

function showToast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2100);
}

function showScreen(id) {
  $$('.screen').forEach(s => s.classList.remove('active'));
  $('#' + id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cautionHtml(text) {
  return `<div class="caution-box"><span class="caution-icon" aria-hidden="true">⚠</span><div><strong>${T().cautionLabel}</strong>${text}</div></div>`;
}


const {
  updatePerspectiveFields,
  renderAnnotatedOverlay,
  renderMarkingDetail,
  renderReport,
  applyTabFilter,
  buildCopyText,
  copyTextFallback
} = createReportUI({ state, $, $$, T, L, cautionHtml, showToast, buildPalmSvg, syncHandUI });

// =========================================================================
// LANGUAGE SWITCH (Pure Single Language, Zero Reset)
// =========================================================================
function applyLanguage() {
  const t = T();
  document.documentElement.lang = state.lang === 'zh' ? 'zh-Hant' : 'en';
  document.title = t.docTitle;

  $('#lang-zh').classList.toggle('active', state.lang === 'zh');
  $('#lang-zh').setAttribute('aria-pressed', String(state.lang === 'zh'));
  $('#lang-en').classList.toggle('active', state.lang === 'en');
  $('#lang-en').setAttribute('aria-pressed', String(state.lang === 'en'));

  $('#ui-brand-title').textContent = t.brandTitle;
  $('#ui-brand-sub').textContent = t.brandSub;
  $('#ui-disclaimer-home').textContent = t.disclaimer;
  $('#ui-disclaimer-report').textContent = t.disclaimer;
  $('#ui-privacy-banner').textContent = t.privacyBanner;

  $('#ui-step1-eye').textContent = t.step1Eye;
  $('#ui-step1-title').textContent = t.step1Title;
  $('#ui-step1-sub').textContent = t.step1Sub;
  $('#ui-hand-left-main').textContent = t.handLeftMain;
  $('#ui-hand-left-sub').textContent = t.handLeftSub;
  $('#ui-hand-right-main').textContent = t.handRightMain;
  $('#ui-hand-right-sub').textContent = t.handRightSub;
  $('#ui-hand-hint').textContent = t.handHint;
  $('#ui-tip-1').textContent = t.tip1;
  $('#ui-tip-2').textContent = t.tip2;
  $('#ui-tip-3').textContent = t.tip3;
  $('#ui-btn-camera').textContent = t.btnCamera;
  $('#ui-btn-upload').textContent = t.btnUpload;
  $('#ui-demo-divider').textContent = t.demoDivider;
  $('#ui-btn-demo').textContent = t.btnDemo;

  ['metal', 'wood', 'water', 'fire', 'earth'].forEach(k => {
    $(`#dc-${k}-badge`).textContent = t.demos[k].badge;
    $(`#dc-${k}-title`).textContent = t.demos[k].title;
    $(`#dc-${k}-sub`).textContent = t.demos[k].sub;
  });

  $('#ui-scan-eye').textContent = t.scanEye;
  $('#ui-scan-title').textContent = t.scanTitle;
  $('#ui-step-text-1').textContent = t.step1;
  $('#ui-step-text-2').textContent = t.step2;
  $('#ui-step-text-3').textContent = t.step3;

  ['1', '2'].forEach(idx => {
    $(`#ml-b${idx}`).textContent = t.metrics.bright;
    $(`#ml-c${idx}`).textContent = t.metrics.contrast;
    $(`#ml-s${idx}`).textContent = t.metrics.sat;
    $(`#ml-r${idx}`).textContent = t.metrics.ratio;
    $(`#ml-e${idx}`).textContent = t.metrics.edge;
  });

  $('#ui-rpt-left-main').textContent = t.rptLeftMain;
  $('#ui-rpt-right-main').textContent = t.rptRightMain;
  $('#ui-overlay-eye').textContent = t.overlayEye;
  $('#ui-overlay-title').textContent = t.overlayTitle;
  $('#ui-layer-major').textContent = t.layerMajor;
  $('#ui-layer-mounts').textContent = t.layerMounts;
  $('#ui-layer-quad').textContent = t.layerQuad;
  $('#ui-layer-special').textContent = t.layerSpecial;

  $('#ui-syn-eye').textContent = t.synEye;
  $('#ui-syn-title').textContent = t.synTitle;
  $('#ui-syn-sub').textContent = t.synSub;
  $('#ui-syn-trad-tag').textContent = t.tradTag;
  $('#ui-syn-mod-tag').textContent = t.modTag;

  $('#ui-tone-eye').textContent = t.toneEye;
  $('#ui-tone-title').textContent = t.toneTitle;
  $('#ui-tone-sub').textContent = t.toneSub;

  $('#ui-qt-eye').textContent = t.qtEye;
  $('#ui-qt-title').textContent = t.qtTitle;
  $('#ui-qt-sub').textContent = t.qtSub;

  $('#ui-m1-eye').textContent = t.m1Eye;
  $('#ui-m1-title').textContent = t.m1Title;
  $('#ui-m1-trad-tag').textContent = t.tradTag;
  $('#ui-m1-mod-tag').textContent = t.modTag;

  $('#ui-m2-eye').textContent = t.m2Eye;
  $('#ui-m2-title').textContent = t.m2Title;
  $('#ui-m2-sub').textContent = t.m2Sub;

  $('#ui-time-eye').textContent = t.timeEye;
  $('#ui-time-title').textContent = t.timeTitle;
  $('#ui-time-sub').textContent = t.timeSub;

  $('#ui-guide-eye').textContent = t.guideEye;
  $('#ui-guide-title').textContent = t.guideTitle;
  $('#ui-guide-sub').textContent = t.guideSub;

  $('#ui-m4-eye').textContent = t.m4Eye;
  $('#ui-m4-title').textContent = t.m4Title;
  $('#ui-m4-sub').textContent = t.m4Sub;

  $('#ui-sec-eye').textContent = t.secEye;
  $('#ui-sec-title').textContent = t.secTitle;
  $('#ui-sec-sub').textContent = t.secSub;

  $('#ui-9m-eye').textContent = t.m9Eye;
  $('#ui-9m-title').textContent = t.m9Title;
  $('#ui-9m-sub').textContent = t.m9Sub;

  $('#ui-m3-eye').textContent = t.m3Eye;
  $('#ui-m3-title').textContent = t.m3Title;
  $('#ui-m3-sub').textContent = t.m3Sub;

  $('#ui-m5-eye').textContent = t.m5Eye;
  $('#ui-m5-title').textContent = t.m5Title;
  $('#ui-m5-sub').textContent = t.m5Sub;

  $('#ui-footer-note').innerHTML = t.footerNote;
  const hbr = $('#ui-home-book-ref'); if (hbr) hbr.textContent = t.homeBookRef;
  $('#ui-btn-copy').textContent = t.btnCopy;
  $('#ui-btn-again').textContent = t.btnAgain;

  syncHandUI();

  $('#module-tabs').innerHTML = t.tabs.map(tb =>
    `<button type="button" class="tab-pill ${tb.id === state.activeTab ? 'active' : ''}" data-tab="${tb.id}">${tb.label}</button>`
  ).join('');
  $$('#module-tabs .tab-pill').forEach(p => p.addEventListener('click', () => applyTabFilter(p.dataset.tab)));

  if (state.currentReport) {
    $('#scan-source-label').textContent = state.sourceType === 'photo'
      ? t.scanSourcePhoto
      : t.scanSourceDemo(L(state.currentReport.title));
    renderReport();
  }
}

function setLang(newLang) {
  if (state.lang === newLang) return;
  state.lang = newLang;
  saveLang(newLang);
  applyLanguage();
  showToast(T().toastLang);
}

$('#lang-zh').addEventListener('click', () => setLang('zh'));
$('#lang-en').addEventListener('click', () => setLang('en'));


// =========================================================================
// HAND SELECTION
// =========================================================================
function syncHandUI() {
  const isLeft = state.hand === 'left';
  const t = T();
  $('#btn-hand-left').classList.toggle('active', isLeft);
  $('#btn-hand-left').setAttribute('aria-pressed', String(isLeft));
  $('#btn-hand-right').classList.toggle('active', !isLeft);
  $('#btn-hand-right').setAttribute('aria-pressed', String(!isLeft));
  $('#home-palm-wrap').classList.toggle('flipped', !isLeft);
  $('#home-guide-caption').textContent = isLeft ? t.guideLeft : t.guideRight;
  $('#rpt-hand-left').classList.toggle('active', isLeft);
  $('#rpt-hand-left').setAttribute('aria-pressed', String(isLeft));
  $('#rpt-hand-right').classList.toggle('active', !isLeft);
  $('#rpt-hand-right').setAttribute('aria-pressed', String(!isLeft));
}

function setHand(hand, refreshReport = false) {
  state.hand = hand;
  syncHandUI();
  if (refreshReport && state.currentReport) {
    updatePerspectiveFields();
    renderAnnotatedOverlay();
    showToast(hand === 'left' ? T().toastHandLeft : T().toastHandRight);
  }
}

$('#btn-hand-left').addEventListener('click', () => setHand('left', false));
$('#btn-hand-right').addEventListener('click', () => setHand('right', false));
$('#rpt-hand-left').addEventListener('click', () => setHand('left', true));
$('#rpt-hand-right').addEventListener('click', () => setHand('right', true));

// Demo Archetype Selection
$$('.demo-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    $$('.demo-chip').forEach(c => { c.classList.remove('selected'); c.setAttribute('aria-checked', 'false'); });
    chip.classList.add('selected');
    chip.setAttribute('aria-checked', 'true');
    state.demoKey = chip.dataset.demo;
  });
});


function handleFileSelected(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const dataUrl = ev.target.result;
    const img = new Image();
    img.onload = () => {
      const metrics = analyzeImageLocally(img);
      state.photoMetrics = metrics; // Phase E: re-derive once landmarks arrive
      state.sourceType = 'photo';
      state.photoDataUrl = dataUrl;
      state.currentReport = deriveReportFromMetrics(metrics);
      state.selectedMarkId = 'triangle';
      state.handLandmarks = null;
      state.rectifiedPhotoDataUrl = null;
      state.rectifiedLandmarks = null;
      state.mountScoreSource = null;
      state.lineAnalysisSource = null;
      startScanning();
      // Phase B: local landmark detection runs alongside scanning and never
      // blocks or alters the report. Failure silently keeps Canvas mode.
      detectHandLandmarks(img).then((result) => {
        state.handLandmarks = result.detected ? result : null;
        // Phase E: classify by real palm proportions once landmarks are
        // known (initial report used the raised-threshold metrics
        // fallback). Mount sampling below then applies to this report.
        if (result.detected && state.photoDataUrl === dataUrl &&
            state.sourceType === 'photo' && state.photoMetrics) {
          state.currentReport = deriveReportFromMetrics(state.photoMetrics, result.landmarks);
          if ($('#screen-report').classList.contains('active')) renderReport();
        }
        if (
          result.detected &&
          result.handedness &&
          result.handedness !== state.hand &&
          (result.handednessScore === null || result.handednessScore >= 0.7)
        ) {
          showToast(T().toastHandMismatch);
        }
        // Phase C: warp the palm into canonical overlay space in the
        // background. Failure is a silent no-op (original photo kept).
        if (result.detected && state.photoDataUrl === dataUrl) {
          rectifyPalmPerspective(img, result.landmarks).then((rect) => {
            if (!rect.rectified || state.photoDataUrl !== dataUrl) return;
            try {
              state.rectifiedPhotoDataUrl = rect.canvas.toDataURL('image/jpeg', 0.92);
              state.rectifiedLandmarks = rect.landmarks;
              // Phase D: sample mount regions on the rectified image so
              // 1-5 scores follow the photo. Failure silently keeps the
              // archetype demo scores; wording is never changed.
              const sampled = sampleMountScoresFromCanvas(rect.canvas, rect.landmarks);
              const applied = sampled && state.currentReport &&
                applyMountScores(state.currentReport, sampled.scores);
              if (applied) state.mountScoreSource = sampled.source;
              // Phase F: measure actual palm lines / markings / texture
              // on the rectified image. Failure silently keeps the
              // archetype report; detected-only items are wired inside.
              const lineAnalysis = analyzePalmLinesFromCanvas(rect.canvas, rect.landmarks);
              const linesApplied = lineAnalysis && state.currentReport &&
                applyLineAnalysis(state.currentReport, lineAnalysis);
              if (linesApplied) state.lineAnalysisSource = lineAnalysis.source;
              if (state.currentReport && state.sourceType === 'photo') {
                if (applied || linesApplied) renderReport();
                else renderAnnotatedOverlay();
              }
            } catch (e) { /* keep original photo + demo scores */ }
          });
        }
      });
    };
    img.onerror = () => showToast(T().toastImgFail);
    img.src = dataUrl;
  };
  reader.readAsDataURL(file);
}

$('#btn-take-photo').addEventListener('click', () => $('#input-camera').click());
$('#btn-upload-photo').addEventListener('click', () => $('#input-upload').click());
$('#input-camera').addEventListener('change', (e) => handleFileSelected(e.target.files[0]));
$('#input-upload').addEventListener('change', (e) => handleFileSelected(e.target.files[0]));

$('#btn-try-demo').addEventListener('click', () => {
  state.sourceType = 'demo';
  state.photoDataUrl = null;
  state.currentReport = JSON.parse(JSON.stringify(ARCHETYPES[state.demoKey]));
  state.selectedMarkId = 'triangle';
  state.handLandmarks = null;
  state.rectifiedPhotoDataUrl = null;
  state.rectifiedLandmarks = null;
  state.mountScoreSource = null;
  state.lineAnalysisSource = null;
  startScanning();
});


// =========================================================================
// SCREEN 2: SCANNING SEQUENCE
// =========================================================================
function startScanning() {
  clearTimeout(state.scanTimer);
  showScreen('screen-scan');

  const t = T();
  const report = state.currentReport;
  const isLeft = state.hand === 'left';
  const scanPhoto = $('#scan-photo-img');
  const scanWrap = $('#scan-svg-wrap');

  if (state.sourceType === 'photo' && state.photoDataUrl) {
    scanPhoto.src = state.photoDataUrl;
    scanPhoto.classList.remove('hidden');
    scanWrap.classList.remove('flipped');
    scanWrap.innerHTML = buildPalmSvg({ mode: 'scan', report, layers: { major: true, mounts: false, quad: true, special: false }, showBaseHand: false, t: T(), lang: state.lang });
    $('#scan-source-label').textContent = t.scanSourcePhoto;
  } else {
    scanPhoto.classList.add('hidden');
    scanWrap.classList.toggle('flipped', !isLeft);
    scanWrap.innerHTML = buildPalmSvg({ mode: 'scan', report, layers: { major: true, mounts: true, quad: true, special: true }, showBaseHand: true, t: T(), lang: state.lang });
    $('#scan-source-label').textContent = t.scanSourceDemo(L(report.title));
  }

  $('#m-bright').textContent = report.metrics.bright;
  $('#m-contrast').textContent = report.metrics.contrast;
  $('#m-sat').textContent = report.metrics.sat;
  $('#m-ratio').textContent = report.metrics.ratio;
  $('#m-edge').textContent = report.metrics.edge;

  const s1 = $('#step-1'), s2 = $('#step-2'), s3 = $('#step-3');
  [s1, s2, s3].forEach(el => {
    el.classList.remove('active', 'done');
    el.querySelector('.step-dot').textContent = el.id.slice(-1);
  });
  const fill = $('#scan-progress-fill');
  const bar = $('#scan-progressbar');
  fill.style.width = '12%'; bar.setAttribute('aria-valuenow', '12'); s1.classList.add('active');

  setTimeout(() => {
    fill.style.width = '46%'; bar.setAttribute('aria-valuenow', '46');
    s1.classList.remove('active'); s1.classList.add('done'); s1.querySelector('.step-dot').textContent = '✓';
    s2.classList.add('active');
  }, 800);

  setTimeout(() => {
    fill.style.width = '82%'; bar.setAttribute('aria-valuenow', '82');
    s2.classList.remove('active'); s2.classList.add('done'); s2.querySelector('.step-dot').textContent = '✓';
    s3.classList.add('active');
  }, 1650);

  state.scanTimer = setTimeout(() => {
    fill.style.width = '100%'; bar.setAttribute('aria-valuenow', '100');
    s3.classList.remove('active'); s3.classList.add('done'); s3.querySelector('.step-dot').textContent = '✓';
    renderReport();
    showScreen('screen-report');
  }, 2350);
}


$('#btn-copy-report').addEventListener('click', () => {
  if (!state.currentReport) return;
  const text = buildCopyText();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(T().toastCopied)).catch(() => copyTextFallback(text));
  } else { copyTextFallback(text); }
});

$('#btn-scan-again').addEventListener('click', () => {
  clearTimeout(state.scanTimer);
  $('#input-camera').value = '';
  $('#input-upload').value = '';
  state.activeTab = 'all';
  showScreen('screen-home');
});

applyLanguage();
