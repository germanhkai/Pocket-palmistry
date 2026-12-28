# Pocket Palmistry (傳統中式掌相 AI 分析) — Phase F Modular Web App

100% browser-local, zero-cost, privacy-first traditional Chinese palmistry web app modularized into native ES Modules (Phase A), with MediaPipe hand-landmark detection (Phase B), palm perspective rectification (Phase C), and mount-region sampling scores (Phase D), five-element landmark classification (Phase E), and measured palm-line / marking / texture analysis (Phase F).

## Structure

- `index.html` — Mobile-first semantic layout & screens (Home, Scanning, Report)
- `styles.css` — Warm rice-paper / charcoal / cinnabar / antique-gold design system
- `js/i18n.js` — Single-language dictionary (`zh-Hant` default / `en` toggle), persisted in `localStorage` under `palmistry_lang`
- `js/rules-engine.js` — Classic + modern archetypes (all five elements: `metal`, `wood`, `water`, `fire`, `earth`; Phase E landmark-proportion classification with raised-threshold metrics fallback), metrics-to-report engine, strict visibility filtering
- `js/canvas-metrics.js` — 100% local HTML5 Canvas image analysis (brightness, contrast, saturation, aspect ratio, edge density, warmth, average color); Phase D mount sampling: discs on the rectified image at the SVG mount anchors, brightness/contrast/edge mapped to 1–5 scores (relative to palm median + exposure guard), silent fallback to archetype demo scores
- `js/mediapipe-landmarks.js` — Phase B MediaPipe HandLandmarker: 21-point landmarks + handedness, lazy-loaded from CDN (first photo use, browser-cached), local inference only, graceful fallback to Canvas metrics offline/on failure; coordinates kept in state for Phase C rectification, report content unchanged
- `js/perspective-rectification.js` — Phase C palm ROI crop + homography rectification from Phase B landmarks (local Canvas only, no extra library); warps the palm into canonical SVG overlay space and anchors mount/quadrangle marks to mapped landmarks; missing/degenerate landmarks fall back silently to the original photo + schematic coordinates
- `js/svg-overlay.js` — 4-layer interactive SVG palm overlay (Major Lines, Mounts, Quadrangle/Triangle, Special/Secondary Lines)
- `js/ui-report.js` — Report card renderer, empty-tab auto-hiding, single-language clipboard export
- `js/palm-lines.js` — Phase F detailed line analysis: local-contrast dark-line response on the rectified image, corridor tracing for life/head/heart/fate/sun/marriage/health lines (presence, depth, length, direction, start/end zones, breaks, forks), fine-marking scan per mount (cross/star/island/grille/triangle), overall texture grading; detected-only reporting, undetected items hidden, silent fallback to archetype copy
- `tests/` — synthetic unit tests (`phase-f.test.mjs`) and DOM-flow tests (`dom-flow.test.mjs`), run with Node
- `js/app.js` — State management, event bindings, scanning flow, and module wiring
- `.gitignore` — Excludes `*.pdf` (no reference PDFs committed)

## Non-Negotiable Guardrails

- **100% Browser-Local ($0 Cost):** Zero backend server, zero paid APIs, photos never leave the device.
- **Single-Language Toggle:** One-tap `繁中 / EN` persisted in `palmistry_lang` (default `zh-Hant`). No bilingual side-by-side clutter.
- **Unified Reminder Label:** All balanced cues use **「溫馨提示」** (`Gentle Reminder`).
- **Mount Fullness Legend:** Classic 8 Mounts include the 1–5 dot legend (4–5 full/active, 3 balanced, 1–2 understated).
- **Square Marking:** Rendered as **「護衛・韌性徽章」** (Guardian & Resilience Badge).
- **Strict Visibility Filter:** Unseen or faint secondary lines, markings, and special signs are hidden across report cards, filter tabs, SVG overlays, and copied text.
- **Health Line Framing:** Treated as **「最易生滅之紋」** (most transient line); when unseen, only a brief calm pacing pill is shown.
- **Safety Exclusions:** Zero suicide/self-harm, homicide/crime profiling, lifespan/fatalism predictions, or medical/organ/mental/fertility diagnoses.

## Local Preview

Because native ES Modules require HTTP(S), serve locally:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
