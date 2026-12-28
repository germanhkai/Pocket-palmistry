// =========================================================================
// UI REPORT RENDERER, FILTER TABS & SINGLE-LANGUAGE EXPORT
// =========================================================================
import { MARKING_GLYPHS } from './i18n.js';

export function createReportUI({ state, $, $$, T, L, cautionHtml, showToast, buildPalmSvg, syncHandUI }) {
  // =========================================================================
  // SCREEN 3: RENDER REPORT
  // =========================================================================
  function updatePerspectiveFields() {
    const r = state.currentReport;
    const t = T();
    const isLeft = state.hand === 'left';
    syncHandUI();
    $('#report-hand-pill').textContent = isLeft ? t.rptPillLeft : t.rptPillRight;
    $('#perspective-insight').textContent = isLeft ? L(r.innateNote) : L(r.acquiredNote);
    $('#mod1-hand-context').textContent = isLeft ? t.m1CtxLeft : t.m1CtxRight;
  }

  function renderAnnotatedOverlay() {
    const report = state.currentReport;
    const isLeft = state.hand === 'left';
    const wrap = $('#report-svg-wrap');
    const photoEl = $('#report-photo-img');

    if (state.sourceType === 'photo' && state.photoDataUrl) {
      // Phase C: prefer the rectified palm image + landmark-anchored marks;
      // fall back to the original photo + schematic coordinates.
      photoEl.src = state.rectifiedPhotoDataUrl || state.photoDataUrl;
      photoEl.classList.remove('hidden');
      wrap.classList.remove('flipped');
      wrap.innerHTML = buildPalmSvg({ mode: 'report', report, layers: state.layers, showBaseHand: false, t: T(), lang: state.lang, landmarks: state.rectifiedLandmarks || null });
    } else {
      photoEl.classList.add('hidden');
      wrap.classList.toggle('flipped', !isLeft);
      wrap.innerHTML = buildPalmSvg({ mode: 'report', report, layers: state.layers, showBaseHand: true, t: T(), lang: state.lang });
    }

    wrap.querySelectorAll('[data-info]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        $('#svg-callout').textContent = el.getAttribute('data-info');
      });
    });
  }

  function renderMarkingDetail(visibleMarkings) {
    const t = T();
    const list = visibleMarkings || state.currentReport.markings.filter(x => x.status === 'present');
    if (!list.length) return;
    const m = list.find(x => x.id === state.selectedMarkId) || list[0];
    state.selectedMarkId = m.id;
    const isSquare = m.id === 'square';
    $('#marking-detail').innerHTML = `
      <div class="minor-head">
        <div class="minor-title">${L(m.name)}</div>
        <span class="status-badge ${isSquare ? 'badge-resilience' : 'badge-present'}">${isSquare ? t.resilienceTag : t.statusMap.present}</span>
      </div>
      <div style="font-size:11.5px;color:var(--gold-dark);font-weight:600;margin-bottom:4px;">${t.m9Loc}${L(m.loc)}</div>
      <p class="copy-text" style="font-size:12.6px;">${L(m.desc)}</p>
      ${cautionHtml(L(m.watch))}
    `;
  }

  function renderReport() {
    const r = state.currentReport;
    const t = T();

    $('#report-hero-seal').style.background = r.color;
    $('#report-hero-seal').textContent = L(r.seal);
    $('#report-title').textContent = L(r.title);
    $('#report-subtitle').textContent = L(r.subtitle);
    updatePerspectiveFields();

    $('#report-source-badge').textContent = state.sourceType === 'photo' ? t.srcPhoto : t.srcDemo;

    $('#rm-bright').textContent = r.metrics.bright;
    $('#rm-contrast').textContent = r.metrics.contrast;
    $('#rm-sat').textContent = r.metrics.sat;
    $('#rm-ratio').textContent = r.metrics.ratio;
    $('#rm-edge').textContent = r.metrics.edge;

    $('#svg-callout').textContent = t.calloutDefault;
    renderAnnotatedOverlay();

    // Synergy
    $('#synergy-formula').innerHTML = `
      <div class="sf-node"><span class="sf-k">${t.synFormulaLabels.el}</span><span class="sf-v">${L(r.synergy.elem)}</span></div>
      <span class="sf-op">×</span>
      <div class="sf-node"><span class="sf-k">${t.synFormulaLabels.ln}</span><span class="sf-v">${L(r.synergy.lines)}</span></div>
      <span class="sf-op">×</span>
      <div class="sf-node"><span class="sf-k">${t.synFormulaLabels.mt}</span><span class="sf-v">${L(r.synergy.mounts)}</span></div>
    `;
    $('#synergy-badges').innerHTML = L(r.synergy.badges).map(b => `<span class="syn-badge">✦ ${b}</span>`).join('');
    $('#syn-trad').textContent = L(r.synergy.trad);
    $('#syn-mod').textContent = L(r.synergy.mod);
    $('#syn-caution').innerHTML = `<span class="caution-icon" aria-hidden="true">⚠</span><div><strong>${t.cautionLabel}</strong>${L(r.synergy.caution)}</div>`;
    $('#syn-key-watchouts').innerHTML = `
      <div class="key-watchouts-title"><span aria-hidden="true">◈</span><span>${t.keyWatchTitle}</span></div>
      <ul class="key-watchouts-list">${L(r.synergy.keyWatchouts).map(x => `<li>${x}</li>`).join('')}</ul>
    `;

    // NEW 5: Palm Tone / Lighting Cue
    $('#tone-swatch').style.background = r.tone.swatch;
    $('#tone-label').textContent = L(r.tone.label);
    $('#tone-metrics').textContent = `${t.metrics.bright} ${r.metrics.bright} · ${t.metrics.sat} ${r.metrics.sat} · ${t.metrics.contrast} ${r.metrics.contrast}`;
    $('#tone-note').textContent = L(r.tone.note);
    $('#tone-caution').innerHTML = `<span class="caution-icon" aria-hidden="true">⚠</span><div><strong>${t.cautionLabel}</strong>${L(r.tone.caution)}</div>`;

    // NEW 1: Quad & Great Triangle
    const q = r.quadTri.quad, tr = r.quadTri.tri;
    $('#qt-container').innerHTML = [q, tr].map(item => {
      const cls = item.status === 'clear' ? 'badge-clear' : (item.status === 'mod' ? 'badge-mod' : 'badge-subtle');
      return `
        <div class="qt-card">
          <div class="qt-head">
            <div class="qt-title">${L(item.title)}</div>
            <span class="status-badge ${cls}">${L(item.statusLabel)}</span>
          </div>
          <p class="copy-text" style="font-size:12.6px;">${L(item.desc)}</p>
          ${cautionHtml(L(item.watch))}
        </div>
      `;
    }).join('');

    // Module 1: Five Elements
    $('#elements-strip').innerHTML = t.elements.map(el => `
      <div class="el-mini ${el.k === r.elKey ? 'current' : ''}">
        <span class="ch">${el.ch}</span>
      </div>
    `).join('');
    $('#ratio-palm-lbl').textContent = t.palmPct(r.palmPct);
    $('#ratio-finger-lbl').textContent = t.fingerPct(r.fingerPct);
    $('#ratio-palm-bar').style.width = r.palmPct + '%';
    $('#ratio-finger-bar').style.width = r.fingerPct + '%';
    $('#ratio-desc').textContent = L(r.ratioDesc);
    $('#m1-trad').textContent = L(r.m1Trad);
    $('#m1-mod').textContent = L(r.m1Mod);
    $('#m1-caution').innerHTML = `<span class="caution-icon" aria-hidden="true">⚠</span><div><strong>${t.cautionLabel}</strong>${L(r.m1Caution)}</div>`;

    // Module 2: Detailed Line Anatomy + Watch-out
    // Phase F: measured texture summary + per-line measured grades/copy
    // when photo line analysis ran; demo reports render unchanged.
    const textureHtml = r.texture ? `
      <div class="minor-item">
        <div class="minor-head">
          <div class="minor-title">${t.textureTitle}</div>
          <span class="status-badge badge-clear">${t.measuredTag}</span>
        </div>
        <p class="copy-text" style="font-size:12.5px;">${L(r.texture.text)}</p>
      </div>` : '';
    $('#major-lines-container').innerHTML = textureHtml + r.major.map((line, i) => {
      const isOpen = state.openAnat.has(i);
      const m = line.measured;
      const measuredHtml = m ? `
          <div class="measured-badges">
            <span class="status-badge badge-clear">${t.measuredTag}</span>
            <span class="status-badge badge-lean">${t.measuredGrades.depth[m.depthGrade]}</span>
            <span class="status-badge badge-lean">${t.measuredGrades.length[m.lengthGrade]}</span>
            <span class="status-badge badge-lean">${t.measuredGrades.direction[m.direction]}</span>
            <span class="status-badge badge-lean">${t.measuredGrades.completeness[m.completeness]}</span>
          </div>
          <p class="copy-text" style="font-size:12.6px;">${L(line.measuredText)}</p>` : '';
      return `
        <div class="line-card">
          <div class="line-name"><span class="line-swatch" style="background:${line.color};"></span><span>${L(line.name)}</span></div>
          ${measuredHtml}
          <div class="meters-grid">
            <div class="meter-item"><div class="meter-label"><span>${t.meterLen}</span><strong>${line.length}</strong></div><div class="meter-track"><div class="meter-fill" style="width:${line.length}%;background:${line.color};"></div></div></div>
            <div class="meter-item"><div class="meter-label"><span>${t.meterDepth}</span><strong>${line.depth}</strong></div><div class="meter-track"><div class="meter-fill" style="width:${line.depth}%;background:${line.color};"></div></div></div>
            <div class="meter-item"><div class="meter-label"><span>${t.meterClarity}</span><strong>${line.clarity}</strong></div><div class="meter-track"><div class="meter-fill" style="width:${line.clarity}%;background:${line.color};"></div></div></div>
          </div>
          <p class="copy-text" style="font-size:12.6px;">${L(line.mod)}</p>
          ${cautionHtml(L(line.watch))}

          <button type="button" class="accordion-trigger" data-idx="${i}" aria-expanded="${isOpen}">
            <span class="lbl">${isOpen ? t.anatClose : t.anatOpen}</span>
            <span class="chev">▼</span>
          </button>
          <div class="accordion-panel ${isOpen ? 'open' : ''}" id="anat-${i}">
            <div class="anatomy-grid">
              <div class="anat-row"><div class="anat-label">${t.anatOrigin}</div><p class="anat-text">${L(line.origin)}</p></div>
              <div class="anat-row"><div class="anat-label">${t.anatEnding}</div><p class="anat-text">${L(line.ending)}</p></div>
              <div class="anat-row"><div class="anat-label">${t.anatBranch}</div><p class="anat-text">${L(line.branches)}</p></div>
            </div>
            <div class="copy-block"><div class="copy-tag">${t.tradBookTag}</div><p class="copy-text" style="font-size:12.4px;">${L(line.trad)}</p></div>
          </div>
        </div>
      `;
    }).join('');

    $$('#major-lines-container .accordion-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const panel = $(`#anat-${idx}`);
        const nowOpen = panel.classList.toggle('open');
        if (nowOpen) state.openAnat.add(idx); else state.openAnat.delete(idx);
        btn.setAttribute('aria-expanded', String(nowOpen));
        btn.querySelector('.lbl').textContent = nowOpen ? T().anatClose : T().anatOpen;
      });
    });

    // Timeline
    $('#timeline-container').innerHTML = r.timeline.map(st => `
      <div class="stage-item">
        <span class="stage-node" aria-hidden="true"></span>
        <div class="stage-head"><div class="stage-title">${L(st.stage)}</div><span class="stage-age">${st.age}</span></div>
        <div class="stage-tags">
          <div class="stage-tag">${t.stCareer}<strong>${L(st.career)}</strong></div>
          <div class="stage-tag">${t.stRhythm}<strong>${L(st.rhythm)}</strong></div>
          <div class="stage-tag">${t.stSocial}<strong>${L(st.social)}</strong></div>
        </div>
        <p class="copy-text" style="font-size:12.5px;">${L(st.desc)}</p>
        <div class="stage-pitfall"><strong>${t.stagePitfallLabel}</strong>${L(st.pitfall)}</div>
      </div>
    `).join('');

    // Strengths, Blind Spots & Guidance
    $('#sb-container').innerHTML = `
      <div class="sb-box strengths"><div class="sb-title"><span>✦</span> ${t.sbStrengths}</div><ul class="sb-list">${L(r.strengths).map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div class="sb-box blindspots"><div class="sb-title"><span>◈</span> ${t.sbBlindspots}</div><ul class="sb-list">${L(r.blindspots).map(x => `<li>${x}</li>`).join('')}</ul></div>
    `;

    $('#guide-accordions-container').innerHTML = r.guidance.map((g, i) => {
      const isOpen = state.openGuide.has(i);
      return `
        <div class="guide-acc">
          <button type="button" class="guide-acc-head" data-gidx="${i}" aria-expanded="${isOpen}">
            <span>${L(g.title)}</span><span class="chev">▼</span>
          </button>
          <div class="guide-acc-body ${isOpen ? 'open' : ''}" id="gacc-${i}">
            <div class="copy-block"><div class="copy-tag">${t.tradTag}</div><p class="copy-text" style="font-size:12.4px;">${L(g.trad)}</p></div>
            <div class="copy-block modern"><div class="copy-tag">${t.actionTag}</div><p class="copy-text" style="font-size:12.4px;">${L(g.mod)}</p></div>
          </div>
        </div>
      `;
    }).join('');

    $$('#guide-accordions-container .guide-acc-head').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.gidx);
        const panel = $(`#gacc-${idx}`);
        const nowOpen = panel.classList.toggle('open');
        if (nowOpen) state.openGuide.add(idx); else state.openGuide.delete(idx);
        btn.setAttribute('aria-expanded', String(nowOpen));
      });
    });

    // NEW 2: Mount Leaning + Plain of Mars
    $('#mount-legend').innerHTML = `
      <div class="mount-legend-title">${t.mountLegendTitle}</div>
      <ul>${t.mountLegendItems.map(li => `<li>${li}</li>`).join('')}</ul>
    `;
    $('#mounts-container').innerHTML = r.mounts.map(m => {
      const dots = [1, 2, 3, 4, 5].map(n => `<span class="gold-dot ${n <= m.score ? 'filled' : ''}"></span>`).join('');
      return `
        <div class="mount-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
            <div class="mount-name">${t.mountNames[m.key]}</div>
            <span class="status-badge badge-lean">${L(m.lean)}</span>
          </div>
          <div class="dots-row">${dots}<span class="mount-rating-txt">${m.score}/5</span></div>
          <p class="mount-note">${L(m.note)}</p>
          <p class="mount-watch">⚠ ${L(m.watch)}</p>
        </div>
      `;
    }).join('');

    $('#mars-plain-container').innerHTML = `
      <div class="minor-head" style="margin-bottom:4px;">
        <div class="minor-title">${t.marsPlainTitle}</div>
        <span class="status-badge badge-present">${L(r.marsPlain.title)}</span>
      </div>
      <p class="copy-text" style="font-size:12.5px;">${L(r.marsPlain.desc)}</p>
      ${cautionHtml(L(r.marsPlain.watch))}
    `;

    // STRICT FILTER: Only clearly detected/present items (hide faint/subtle/unseen!)
    const visibleSecondary = r.secondary.filter(item => item.status === 'clear');
    const visibleMarkings = r.markings.filter(m => m.status === 'present');
    const visibleMinor = r.minor.filter(item => item.status === 'clear');
    const hasVisibleHealth = visibleMinor.some(item => item.key === 'health');
    const pacingSlot = $('#health-pacing-slot');
    if (pacingSlot) {
      pacingSlot.innerHTML = hasVisibleHealth ? '' : `<div class="pacing-pill"><strong>${t.transientTag}</strong> · ${t.healthAbsentNote}</div>`;
    }
    const visibleSpecial = r.special.filter(sp => sp.status === 'present');

    // Track hidden empty sections so tabs & cards both hide cleanly
    state.hiddenModules = new Set();

    // Secondary Lines
    if (visibleSecondary.length) {
      $('#secondary-lines-container').innerHTML = visibleSecondary.map(item => `
        <div class="minor-item">
          <div class="minor-head">
            <div class="minor-title">${L(item.name)}</div>
            <span class="status-badge badge-clear">${t.statusMap.clear}</span>
          </div>
          <p class="copy-text" style="font-size:12.5px;">${L(item.trad)}</p>
          ${cautionHtml(L(item.watch))}
        </div>
      `).join('');
    } else {
      state.hiddenModules.add('mod-sec');
    }

    // Classic Markings (only clearly present!)
    const mg = $('#markings-grid');
    if (visibleMarkings.length) {
      if (!visibleMarkings.some(m => m.id === state.selectedMarkId)) {
        state.selectedMarkId = visibleMarkings[0].id;
      }
      mg.className = 'markings-grid' + (visibleMarkings.length === 1 ? ' cols-1' : (visibleMarkings.length === 2 ? ' cols-2' : ''));
      mg.innerHTML = visibleMarkings.map(m => {
        const isSq = m.id === 'square';
        return `
        <button type="button" class="mark-tile ${isSq ? 'resilience' : 'present'} ${m.id === state.selectedMarkId ? 'selected' : ''}" data-mid="${m.id}">
          ${MARKING_GLYPHS[m.id]}
          <span class="m-name">${L(m.name)}</span>
          <span class="m-stat">${isSq ? t.resilienceTag : t.statusMap.present}</span>
        </button>`;
      }).join('');
      $$('#markings-grid .mark-tile').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedMarkId = btn.dataset.mid;
          $$('#markings-grid .mark-tile').forEach(b => b.classList.toggle('selected', b.dataset.mid === state.selectedMarkId));
          renderMarkingDetail(visibleMarkings);
        });
      });
      renderMarkingDetail(visibleMarkings);
    } else {
      state.hiddenModules.add('mod-9m');
    }

    // Common Minor Lines
    if (visibleMinor.length) {
      $('#minor-lines-container').innerHTML = visibleMinor.map(item => `
        <div class="minor-item">
          <div class="minor-head"><div class="minor-title">${L(item.name)}</div><span class="status-badge ${item.isTransient ? 'badge-transient' : 'badge-clear'}">${item.isTransient ? t.transientTag : t.statusMap.clear}</span></div>
          <p class="copy-text" style="font-size:12.5px;margin-bottom:4px;">${L(item.trad)}</p>
          <p class="copy-text" style="font-size:12.5px;color:var(--jade);">${t.copyPrefix}${L(item.mod)}</p>
        </div>
      `).join('');
    } else {
      state.hiddenModules.add('mod-3');
    }

    // Special Markings
    if (visibleSpecial.length) {
      $('#special-container').innerHTML = visibleSpecial.map(sp => `
        <div class="special-card">
          <div class="minor-head"><div class="minor-title">${L(sp.name)}</div><span class="status-badge badge-present">${t.statusMap.present}</span></div>
          <p class="copy-text" style="font-size:12.6px;">${L(sp.desc)}</p>
        </div>
      `).join('');
    } else {
      state.hiddenModules.add('mod-5');
    }

    // Hide tab pills for empty modules cleanly
    $$('#module-tabs .tab-pill').forEach(p => {
      p.classList.toggle('hidden', state.hiddenModules.has(p.dataset.tab));
    });
    if (state.hiddenModules.has(state.activeTab)) state.activeTab = 'all';

    applyTabFilter(state.activeTab);
  }

  // Layer Toggles
  $$('.layer-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.layer;
      state.layers[key] = !state.layers[key];
      btn.classList.toggle('on', state.layers[key]);
      btn.setAttribute('aria-pressed', String(state.layers[key]));
      renderAnnotatedOverlay();
    });
  });

  function applyTabFilter(tabId) {
    state.activeTab = tabId;
    const hidden = state.hiddenModules || new Set();
    $$('#module-tabs .tab-pill').forEach(p => p.classList.toggle('active', p.dataset.tab === tabId));
    $$('.report-module').forEach(mod => {
      const shouldHide = hidden.has(mod.id) || !(tabId === 'all' || mod.id === tabId);
      mod.classList.toggle('hidden', shouldHide);
    });
  }

  // =========================================================================
  // COPY FULL REPORT (Active Language Only)
  // =========================================================================
  function buildCopyText() {
    const r = state.currentReport;
    const t = T();
    const isLeft = state.hand === 'left';
    const isZh = state.lang === 'zh';

    const lines = [
      isZh ? '【傳統中式掌相 AI 深度分析】' : '[Traditional Chinese Palmistry — Deep Report]',
      `※ ${t.disclaimer}`,
      `${isZh ? '手掌視角' : 'Hand Perspective'}: ${isLeft ? t.rptPillLeft : t.rptPillRight}`,
      L(isLeft ? r.innateNote : r.acquiredNote),
      `${isZh ? '影像指標' : 'Metrics'}: ${t.metrics.bright} ${r.metrics.bright} | ${t.metrics.contrast} ${r.metrics.contrast} | ${t.metrics.sat} ${r.metrics.sat} | ${t.metrics.ratio} ${r.metrics.ratio} | ${t.metrics.edge} ${r.metrics.edge}`,
      '',
      `【${t.synTitle}】${L(r.synergy.elem)} × ${L(r.synergy.lines)} × ${L(r.synergy.mounts)}`,
      `${t.modTag}: ${L(r.synergy.mod)}`,
      `${t.cautionLabel}${L(r.synergy.caution)}`,
      '',
      `【${t.toneTitle}】${L(r.tone.label)}`,
      `${L(r.tone.note)} ${t.cautionLabel}${L(r.tone.caution)}`,
      '',
      `【${t.qtTitle}】`,
      `- ${L(r.quadTri.quad.title)} [${L(r.quadTri.quad.statusLabel)}]: ${L(r.quadTri.quad.desc)} | ${t.cautionLabel}${L(r.quadTri.quad.watch)}`,
      `- ${L(r.quadTri.tri.title)} [${L(r.quadTri.tri.statusLabel)}]: ${L(r.quadTri.tri.desc)} | ${t.cautionLabel}${L(r.quadTri.tri.watch)}`,
      '',
      `【${t.m1Title}】${L(r.title)} (${t.palmPct(r.palmPct)} / ${t.fingerPct(r.fingerPct)})`,
      `${L(r.m1Mod)} | ${t.cautionLabel}${L(r.m1Caution)}`,
      '',
      `【${t.m2Title}】`
    ];

    if (r.texture) lines.push(`- ${t.textureTitle} [${t.measuredTag}]: ${L(r.texture.text)}`);
    r.major.forEach(l => {
      lines.push(`- ${L(l.name)} (${l.length}/${l.depth}/${l.clarity}): ${l.measuredText ? L(l.measuredText) + ' ' : ''}${L(l.mod)} | ${t.cautionLabel}${L(l.watch)}`);
    });

    lines.push('', `【${t.m4Title}】`);
    r.mounts.forEach(m => {
      lines.push(`- ${t.mountNames[m.key]} (${m.score}/5, ${L(m.lean)}): ${L(m.note)} | ${t.cautionLabel}${L(m.watch)}`);
    });
    lines.push(`- ${t.marsPlainTitle} [${L(r.marsPlain.title)}]: ${L(r.marsPlain.desc)} | ${t.cautionLabel}${L(r.marsPlain.watch)}`);

    lines.push('', `【${t.keyWatchTitle}】`);
    L(r.synergy.keyWatchouts).forEach(w => lines.push(`- ${w}`));

    lines.push('', `【${t.timeTitle}】`);
    r.timeline.forEach(st => {
      lines.push(`- ${L(st.stage)} (${st.age}): ${L(st.desc)} | ${t.stagePitfallLabel}${L(st.pitfall)}`);
    });

    const visSec = r.secondary.filter(s => s.status === 'clear');
    if (visSec.length) {
      lines.push('', `【${t.secTitle}】`);
      visSec.forEach(s => lines.push(`- ${L(s.name)}: ${L(s.trad)} | ${t.cautionLabel}${L(s.watch)}`));
    }

    const visMarks = r.markings.filter(m => m.status === 'present');
    if (visMarks.length) {
      lines.push('', `【${t.m9Title}】`);
      visMarks.forEach(m => lines.push(`- ${L(m.name)}${m.id === 'square' ? ` [${t.resilienceTag}]` : ''} (${L(m.loc)}): ${L(m.desc)} | ${t.cautionLabel}${L(m.watch)}`));
    }

    const visMinor = r.minor.filter(mn => mn.status === 'clear');
    if (visMinor.length) {
      lines.push('', `【${t.m3Title}】`);
      visMinor.forEach(mn => lines.push(`- ${L(mn.name)}${mn.isTransient ? ` [${t.transientTag}]` : ''}: ${L(mn.trad)} | ${L(mn.mod)}`));
    } else {
      lines.push('', t.healthAbsentNote);
    }

    const visSp = r.special.filter(sp => sp.status === 'present');
    if (visSp.length) {
      lines.push('', `【${t.m5Title}】`);
      visSp.forEach(sp => lines.push(`- ${L(sp.name)}: ${L(sp.desc)}`));
    }

    lines.push('', t.homeBookRef, t.privacyBanner);
    return lines.join('\n');
  }

  function copyTextFallback(text) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast(T().toastCopied); }
    catch (err) { showToast(T().toastCopyFail); }
    document.body.removeChild(ta);
  }

  return {
    updatePerspectiveFields,
    renderAnnotatedOverlay,
    renderMarkingDetail,
    renderReport,
    applyTabFilter,
    buildCopyText,
    copyTextFallback
  };
}
