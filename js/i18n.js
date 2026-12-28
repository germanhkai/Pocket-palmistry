// =========================================================================
// SINGLE-LANGUAGE UI DICTIONARY (Pure zh-Hant OR Pure EN)
// =========================================================================
export const I18N = {
  zh: {
    docTitle: '傳統中式掌相 AI 分析',
    brandTitle: '傳統中式掌相 AI 分析',
    brandSub: '🔒 本地處理，相片不會上傳',
    disclaimer: '僅供娛樂參考',
    privacyBanner: '相片僅在裝置本地處理，不會上傳',
    step1Eye: '步驟一',
    step1Title: '選擇分析手掌',
    step1Sub: '先決定要觀測先天潛質或後天現況。',
    handLeftMain: '非慣用手／左手', handLeftSub: '先天潛質',
    handRightMain: '慣用手／右手', handRightSub: '後天現況',
    handHint: '左撇子可對調；傳統亦有男左女右說法。',
    guideLeft: '左手先天 · 對準掌心', guideRight: '右手後天 · 對準掌心',
    tip1: '☀ 光線柔和', tip2: '✋ 掌心平展', tip3: '◻ 背景純淨',
    btnCamera: '開啟鏡頭拍照', btnUpload: '從相簿上載',
    demoDivider: '或選擇示範手型即時體驗', btnDemo: '用示範手掌試玩',
    demos: {
      metal: { badge: '金', title: '金型手', sub: '條理型' },
      wood: { badge: '木', title: '木型手', sub: '文雅型' },
      water: { badge: '水', title: '水型手', sub: '柔韌型' },
      fire: { badge: '火', title: '火型手', sub: '行動型' },
      earth: { badge: '土', title: '土型手', sub: '穩健型' }
    },
    scanEye: '本地演算', scanTitle: '正在掃描手掌…',
    scanSourcePhoto: '已讀取本地相片 · 即時分析中',
    scanSourceDemo: (t) => `示範手型：${t}`,
    step1: '偵測手型比例與光影氣色…',
    step2: '判讀方庭、三角庭與八丘偏倚…',
    step3: '彙整進階輔紋與九大記號…',
    metrics: { bright: '亮度', contrast: '對比', sat: '飽和', ratio: '比例', edge: '紋理' },
    rptLeftMain: '左手・先天潛質', rptRightMain: '右手・後天現況',
    rptPillLeft: '左手 · 先天潛質', rptPillRight: '右手 · 後天現況',
    srcPhoto: '本地相片分析', srcDemo: '示範手掌',
    overlayEye: '互動標註', overlayTitle: '互動掌紋標註圖',
    layerMajor: '主線', layerMounts: '掌丘', layerQuad: '方庭', layerSpecial: '記號',
    calloutDefault: '點按上方掌丘、方庭區域或線條查看說明',
    tabs: [
      { id: 'all', label: '全部' },
      { id: 'mod-syn', label: '綜合' },
      { id: 'mod-tone', label: '氣色' },
      { id: 'mod-qt', label: '方庭三角' },
      { id: 'mod-1', label: '五行' },
      { id: 'mod-2', label: '主線' },
      { id: 'mod-time', label: '流年' },
      { id: 'mod-guide', label: '建議' },
      { id: 'mod-4', label: '八丘' },
      { id: 'mod-sec', label: '輔紋' },
      { id: 'mod-9m', label: '記號' },
      { id: 'mod-3', label: '常見紋' },
      { id: 'mod-5', label: '特殊紋' }
    ],
    synEye: '交叉綜合', synTitle: '交叉綜合解讀',
    synSub: '結合五行手型、三大主線與掌丘飽滿度，並保留溫馨提示。',
    synFormulaLabels: { el: '五行', ln: '主線', mt: '掌丘' },
    tradTag: '傳統脈絡', modTag: '現代白話', tradBookTag: '傳統古籍解讀', actionTag: '行動參考',
    cautionLabel: '溫馨提示：',
    keyWatchTitle: '主要留意與盲點',
    stagePitfallLabel: '常見盲點：',
    onlyVisibleNote: '僅顯示本手相明顯可見之特徵，未見或過淡者已自動略去。',
    toneEye: '光影參考', toneTitle: '氣色與血色提醒',
    toneSub: '依本地畫布亮度與飽和度估算，僅作休息與拍攝光線提醒，絕非醫療判斷。',
    qtEye: '古典結構', qtTitle: '方庭與三角庭格局',
    qtSub: '方庭看中段寬窄（寬敞較開明包容，偏窄較謹慎聚焦）；三角庭作為大局平衡檢查，連結能量、思考與務實行動。',
    m1Eye: '模組一', m1Title: '五行手型',
    m1CtxLeft: '解讀視角：左手／非慣用手代表先天潛質與內在氣質（左撇子可對調；亦參考男左女右傳統）。',
    m1CtxRight: '解讀視角：右手／慣用手反映後天累積、近期狀態與處事方式（左撇子可對調；亦參考男左女右傳統）。',
    elements: [{ k: 'metal', ch: '金' }, { k: 'wood', ch: '木' }, { k: 'water', ch: '水' }, { k: 'fire', ch: '火' }, { k: 'earth', ch: '土' }],
    palmPct: (p) => `掌長 ${p}%`, fingerPct: (p) => `指長 ${p}%`,
    m2Eye: '模組二', m2Title: '主線與事業線微觀拆解',
    m2Sub: '點開每條線查看起點、尾端、分叉、古籍解讀與溫馨提示。',
    meterLen: '長度', meterDepth: '深淺', meterClarity: '清晰',
    anatOpen: '展開微觀拆解', anatClose: '收合微觀拆解',
    anatOrigin: '起點與走向', anatEnding: '尾端形態', anatBranch: '分叉與紋理特徵',
    timeEye: '趣味參考', timeTitle: '三才流年與階段概覽',
    timeSub: '僅供娛樂與文化交流參考，非未來預測或醫療判斷。',
    stCareer: '事業', stRhythm: '節奏', stSocial: '人際',
    guideEye: '深度維度', guideTitle: '優勢盲點與行動建議',
    guideSub: '均衡對照優勢與盲點，提供實用且接地氣的自我覺察方向。',
    sbStrengths: '核心優勢', sbBlindspots: '留意盲點',
    m4Eye: '古典八丘', m4Title: '八丘偏倚與火星之野',
    m4Sub: '觀察相鄰掌丘的氣質偏倚融合，以及掌心「火星之野」的能量節奏。',
    marsPlainTitle: '火星之野（掌心）',
    mountLegendTitle: '點數（1–5）如何解讀？',
    mountLegendItems: [
      '<strong>點數意義：</strong>代表該掌丘的相對飽滿度／突顯指數（1–5 分）。',
      '<strong>高低解讀：</strong>4–5 分較飽滿活躍、3 分適中均衡、1–2 分較內斂低調，並無好壞之分。',
      '<strong>計算來源：</strong>上載相片時依本地畫布（Canvas）之明暗、對比與紋理作輕量估算；示範手型則採預設數值。光線與拍攝角度會影響結果，僅供娛樂參考。'
    ],
    secEye: '進階輔紋', secTitle: '進階輔紋觀測',
    secSub: '僅顯示明顯可見之進階輔紋、環紋與手頸紋（未見或淺淡者已略去）。',
    m9Eye: '古典記號', m9Title: '明顯記號',
    m9Sub: '僅列出清楚可見之記號。四角形代表護衛與韌性徽章；十字／星／島／圓環／格子紋則作輕鬆的專注與節奏溫馨提示。',
    m9Loc: '位置參考：',
    m3Eye: '模組三', m3Title: '其他常見輔助紋',
    m3Sub: '健康紋僅作生活作息趣味參考，絕非醫療診斷。',
    m5Eye: '模組五', m5Title: '特殊掌紋',
    m5Sub: '傳統罕見紋理對照狀態。',
    footerNote: '相片僅在裝置本地處理，不會上傳。<br />書籍參考：《最新圖解手相學》（1937，孫亮甫編譯；已篩選並以現代白話及溫馨提示改寫，僅供娛樂參考）。',
    homeBookRef: '書籍參考：《最新圖解手相學》（1937，孫亮甫編譯；已篩選並以現代白話及溫馨提示改寫，僅供娛樂參考）。',
    transientTag: '最易生滅之紋',
    resilienceTag: '護衛・韌性徽章',
    healthAbsentNote: '節奏觀察：未見明顯健康紋（最易生滅之紋）——在古典概念裡反而常視為日常步調相對平穩之跡象，維持規律作息即可。',
    btnCopy: '複製完整報告', btnAgain: '重新分析',
    toastCopied: '已複製完整報告', toastCopyFail: '複製失敗，請手動選取', toastImgFail: '無法讀取相片，請重試',
    toastHandLeft: '已切換：左手先天潛質', toastHandRight: '已切換：右手後天現況', toastLang: '已切換為繁體中文',
    toastHandMismatch: '溫馨提示：相片偵測似係另一隻手，請確認所選手掌；報告會照你所選繼續。',
    mountLabels: { jupiter: '木', saturn: '土', sun: '日', mercury: '水', venus: '金', moon: '月' },
    mountNames: { jupiter: '木星丘', saturn: '土星丘', sun: '太陽丘', mercury: '水星丘', venus: '金星丘', moon: '月丘' },
    lineTags: {
      life: '生命線', head: '智慧線', heart: '感情線', fate: '事業線',
      quad: '方庭（感情與智慧線之間）', tri: '三角庭（生命、智慧與事業線圍合）',
      simian: '斷掌', triple: '川字掌特徵', phoenix: '鳳眼紋', intuition: '直觀紋・模式辨識與靈感直覺', health: '健康紋（最易生滅）・當下精力與節奏提示', indulgence: '放縱紋・作息與螢幕疲勞敏感紋', fullness: '飽滿度',
      sun: '太陽線（相片實測）', marriage: '婚姻紋（相片實測）',
      cross: '十字紋（相片實測）', star: '星紋（相片實測）', island: '島紋（相片實測）', grille: '格紋（相片實測）', triangle: '三角紋（相片實測）'
    },
    statusMap: { clear: '明顯', mod: '適中', subtle: '淺淡', present: '明顯', none: '未見', subtleSp: '微現' },
    copyPrefix: '白話：',
    measuredTag: '相片實測',
    textureTitle: '掌紋整體紋理',
    measuredGrades: {
      depth: { deep: '深淺：深', moderate: '深淺：適中', shallow: '深淺：淺', faint: '深淺：未偵測' },
      length: { long: '長度：修長', medium: '長度：適中', short: '長度：偏短' },
      direction: { rising: '走向：上揚', falling: '走向：下垂', flat: '走向：平直', 'arc-wide': '弧度：寬廣', 'arc-narrow': '弧度：收窄', 'lean-index': '走向：偏食指側', 'lean-pinky': '走向：偏小指側' },
      completeness: { continuous: '完整：連貫', breaks: '完整：有斷點', forks: '完整：有分叉', 'breaks-forks': '完整：斷點＋分叉', faint: '完整：淺淡' }
    }
  },
  en: {
    docTitle: 'Traditional Chinese Palmistry AI',
    brandTitle: 'Chinese Palmistry AI',
    brandSub: '🔒 Processed locally, never uploaded',
    disclaimer: 'For Entertainment Purposes Only',
    privacyBanner: 'Processed locally, never uploaded',
    step1Eye: 'Step 01', step1Title: 'Select Your Hand',
    step1Sub: 'Choose whether to view innate potential or your current path.',
    handLeftMain: 'Left / Non-dominant', handLeftSub: 'Innate Potential',
    handRightMain: 'Right / Dominant', handRightSub: 'Acquired Path',
    handHint: 'Swap if left-handed; traditional Male-Left / Female-Right also noted.',
    guideLeft: 'Left (Innate) · Align Palm', guideRight: 'Right (Acquired) · Align Palm',
    tip1: '☀ Even daylight', tip2: '✋ Flat open palm', tip3: '◻ Plain backdrop',
    btnCamera: 'Take Photo', btnUpload: 'Upload Photo',
    demoDivider: 'Or try a demo archetype instantly', btnDemo: 'Try Demo Hand',
    demos: {
      metal: { badge: 'M', title: 'Metal', sub: 'Precise' },
      wood: { badge: 'W', title: 'Wood', sub: 'Refined' },
      water: { badge: 'Wa', title: 'Water', sub: 'Gentle' },
      fire: { badge: 'F', title: 'Fire', sub: 'Dynamic' },
      earth: { badge: 'E', title: 'Earth', sub: 'Grounded' }
    },
    scanEye: 'Local Analysis', scanTitle: 'Scanning Palm…',
    scanSourcePhoto: 'Analyzing local photo via HTML5 Canvas',
    scanSourceDemo: (t) => `Demo hand: ${t}`,
    step1: 'Measuring proportions & palm tone…',
    step2: 'Mapping Quad, Triangle & mount leaning…',
    step3: 'Compiling secondary lines & 9 markings…',
    metrics: { bright: 'Bright', contrast: 'Contrast', sat: 'Sat', ratio: 'Ratio', edge: 'Edges' },
    rptLeftMain: 'Left · Innate', rptRightMain: 'Right · Acquired',
    rptPillLeft: 'Left · Innate Potential', rptPillRight: 'Right · Acquired Path',
    srcPhoto: 'Local Photo', srcDemo: 'Demo Hand',
    overlayEye: 'Interactive Map', overlayTitle: 'Annotated Palm Overlay',
    layerMajor: 'Lines', layerMounts: 'Mounts', layerQuad: 'Quad', layerSpecial: 'Marks',
    calloutDefault: 'Tap any mount, Quadrangle, line, or marker above',
    tabs: [
      { id: 'all', label: 'All' },
      { id: 'mod-syn', label: 'Synergy' },
      { id: 'mod-tone', label: 'Tone' },
      { id: 'mod-qt', label: 'Quad & Tri' },
      { id: 'mod-1', label: 'Element' },
      { id: 'mod-2', label: 'Anatomy' },
      { id: 'mod-time', label: 'Timeline' },
      { id: 'mod-guide', label: 'Guidance' },
      { id: 'mod-4', label: 'Mounts' },
      { id: 'mod-sec', label: 'Secondary' },
      { id: 'mod-9m', label: 'Markings' },
      { id: 'mod-3', label: 'Minor' },
      { id: 'mod-5', label: 'Special' }
    ],
    synEye: 'Synthesis', synTitle: 'Cross-Line Synergy',
    synSub: 'Balanced portrait blending Element, Major Lines, and key Mounts with candid gentle reminders.',
    synFormulaLabels: { el: 'Element', ln: 'Lines', mt: 'Mounts' },
    tradTag: 'Traditional View', modTag: 'Modern Take', tradBookTag: 'Classical Lore', actionTag: 'Actionable Note',
    cautionLabel: 'Gentle Reminder: ',
    keyWatchTitle: 'Key Blind Spots & Gentle Reminders',
    stagePitfallLabel: 'Common Pitfall: ',
    onlyVisibleNote: 'Showing only clearly detected features; unseen or faint items are omitted.',
    toneEye: 'Lighting Cue', toneTitle: 'Palm Tone & Energy Reminder',
    toneSub: 'Derived locally from brightness and saturation—strictly a rest and lighting reminder, never medical.',
    qtEye: 'Classic Structure', qtTitle: 'Quadrangle & Great Triangle',
    qtSub: 'Quadrangle compares wide vs. pinched middle (open-minded vs. cautious/guarded focus); Great Triangle checks balance between energy, thinking, and practical action.',
    m1Eye: 'Module 01', m1Title: 'Five-Element Hand Shape',
    m1CtxLeft: 'Perspective: Left / non-dominant hand reflects innate traits (swap if left-handed; Male-Left / Female-Right also noted).',
    m1CtxRight: 'Perspective: Right / dominant hand reflects current habits and acquired path (swap if left-handed; Male-Left / Female-Right also noted).',
    elements: [{ k: 'metal', ch: 'Me' }, { k: 'wood', ch: 'Wo' }, { k: 'water', ch: 'Wa' }, { k: 'fire', ch: 'Fi' }, { k: 'earth', ch: 'Ea' }],
    palmPct: (p) => `Palm ${p}%`, fingerPct: (p) => `Fingers ${p}%`,
    m2Eye: 'Module 02', m2Title: 'Detailed Line Anatomy',
    m2Sub: 'Expand any line for origin, ending, branches, lore, and a grounded gentle reminder.',
    meterLen: 'Len', meterDepth: 'Depth', meterClarity: 'Clarity',
    anatOpen: 'View micro-anatomy', anatClose: 'Hide micro-anatomy',
    anatOrigin: 'Origin & Trajectory', anatEnding: 'Ending Shape', anatBranch: 'Branches & Clarity',
    timeEye: 'Lighthearted Reference', timeTitle: 'Life-Stage Timeline',
    timeSub: 'Strictly cultural & entertainment reference—never predictive or medical.',
    stCareer: 'Career', stRhythm: 'Rhythm', stSocial: 'Growth',
    guideEye: 'Deep Dimensions', guideTitle: 'Strengths, Blind Spots & Guidance',
    guideSub: 'Balanced look at core strengths alongside realistic friction points.',
    sbStrengths: 'Core Strengths', sbBlindspots: 'Blind Spots',
    m4Eye: 'Classic Mounts', m4Title: 'Mount Leaning & Plain of Mars',
    m4Sub: 'Blended energy between adjacent mounts plus palm-center firmness cue.',
    marsPlainTitle: 'Plain of Mars (Palm Center)',
    mountLegendTitle: 'How to Read the Points (1–5)',
    mountLegendItems: [
      '<strong>What it means:</strong> A relative fullness and prominence index for each mount (1–5 scale).',
      '<strong>Reading the ranges:</strong> 4–5 = prominent & active, 3 = balanced, 1–2 = quieter & understated — not “good vs. bad.”',
      '<strong>How it’s estimated:</strong> On uploaded photos, a lightweight client-side Canvas cue uses local brightness, shading, and contrast (demo archetypes use preset values). Lighting and camera angle affect results — for entertainment reference only.'
    ],
    secEye: 'Secondary Lines', secTitle: 'Classic Secondary Lines',
    secSub: 'Showing only clearly detected secondary lines, rings, and wrist bracelets (unseen or faint ones omitted).',
    m9Eye: 'Classic Symbols', m9Title: 'Detected Markings',
    m9Sub: 'Showing only clearly detected markings. Square marks highlight a protection/resilience badge; Cross/Star/Island/Circle/Grille offer playful focus & transition gentle reminders.',
    m9Loc: 'Placement: ',
    m3Eye: 'Module 03', m3Title: 'Common Supporting Lines',
    m3Sub: 'Health note is strictly lighthearted and non-medical.',
    m5Eye: 'Module 05', m5Title: 'Special Markings',
    m5Sub: 'Traditional match status for rare palm cues.',
    footerNote: 'Processed locally, never uploaded.<br />Book Reference: Latest Illustrated Palmistry (1937, compiled by Sun Liangfu; selectively adapted into modern plain language and gentle reminders for entertainment purposes only).',
    homeBookRef: 'Book Reference: Latest Illustrated Palmistry (1937, compiled by Sun Liangfu; selectively adapted into modern plain language and gentle reminders for entertainment purposes only).',
    transientTag: 'Transient Line',
    resilienceTag: 'Protection & Resilience Badge',
    healthAbsentNote: 'Pacing Note: No clear Health Line (most transient line) is visible — classically read as a calm, steady daily rhythm. Keep up your comfortable routine.',
    btnCopy: 'Copy Full Report', btnAgain: 'Scan Again',
    toastCopied: 'Full report copied', toastCopyFail: 'Copy failed — please select manually', toastImgFail: 'Could not read image',
    toastHandLeft: 'Switched to Left (Innate)', toastHandRight: 'Switched to Right (Acquired)', toastLang: 'Switched to English',
    toastHandMismatch: 'Gentle Reminder: the photo looks like the other hand — please check your selection; the report will continue as selected.',
    mountLabels: { jupiter: 'Ju', saturn: 'Sa', sun: 'Su', mercury: 'Me', venus: 'Ve', moon: 'Mo' },
    mountNames: { jupiter: 'Jupiter Mount', saturn: 'Saturn Mount', sun: 'Sun Mount', mercury: 'Mercury Mount', venus: 'Venus Mount', moon: 'Moon Mount' },
    lineTags: {
      life: 'Life Line', head: 'Head Line', heart: 'Heart Line', fate: 'Fate Line',
      quad: 'Quadrangle (Heart–Head space)', tri: 'Great Triangle (center)',
      simian: 'Simian Line', triple: 'Triple-Line Opening', phoenix: 'Phoenix Eye', intuition: 'Intuition Line · Pattern recognition & gut feel', health: 'Health Line (transient) · Energy & daily pacing cue', indulgence: 'Routine-Sensitivity Line · Late-night & screen fatigue cue', fullness: 'Fullness',
      sun: 'Sun Line (photo-measured)', marriage: 'Marriage Line (photo-measured)',
      cross: 'Cross (photo-measured)', star: 'Star (photo-measured)', island: 'Island (photo-measured)', grille: 'Grille (photo-measured)', triangle: 'Triangle (photo-measured)'
    },
    statusMap: { clear: 'Clear', mod: 'Moderate', subtle: 'Subtle', present: 'Present', none: 'Not Detected', subtleSp: 'Subtle' },
    copyPrefix: 'Modern: ',
    measuredTag: 'Photo-measured',
    textureTitle: 'Overall Palm Texture',
    measuredGrades: {
      depth: { deep: 'Depth: deep', moderate: 'Depth: moderate', shallow: 'Depth: shallow', faint: 'Depth: not detected' },
      length: { long: 'Length: long', medium: 'Length: medium', short: 'Length: short' },
      direction: { rising: 'Direction: rising', falling: 'Direction: drooping', flat: 'Direction: straight', 'arc-wide': 'Arc: wide', 'arc-narrow': 'Arc: narrow', 'lean-index': 'Direction: index-leaning', 'lean-pinky': 'Direction: pinky-leaning' },
      completeness: { continuous: 'Form: continuous', breaks: 'Form: break', forks: 'Form: fork', 'breaks-forks': 'Form: break + fork', faint: 'Form: faint' }
    }
  }
};

// SVG Glyphs for the 9 Classic Markings
export const MARKING_GLYPHS = {
  star: `<svg class="m-glyph" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="14" y1="4" x2="14" y2="24"/><line x1="5" y1="9" x2="23" y2="19"/><line x1="23" y1="9" x2="5" y2="19"/></svg>`,
  island: `<svg class="m-glyph" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="14" x2="7" y2="14"/><ellipse cx="14" cy="14" rx="7" ry="4.5"/><line x1="21" y1="14" x2="25" y2="14"/></svg>`,
  spot: `<svg class="m-glyph" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><circle cx="14" cy="14" r="3.5" fill="currentColor"/><circle cx="14" cy="14" r="8" stroke-dasharray="2 3"/></svg>`,
  cross: `<svg class="m-glyph" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="14" y1="6" x2="14" y2="22"/><line x1="6" y1="14" x2="22" y2="14"/></svg>`,
  triangle: `<svg class="m-glyph" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="14,5 23,21 5,21"/></svg>`,
  grille: `<svg class="m-glyph" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="10" y1="5" x2="10" y2="23"/><line x1="18" y1="5" x2="18" y2="23"/><line x1="5" y1="10" x2="23" y2="10"/><line x1="5" y1="18" x2="23" y2="18"/></svg>`,
  square: `<svg class="m-glyph" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="6" y="6" width="16" height="16" rx="1"/></svg>`,
  circle: `<svg class="m-glyph" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><circle cx="14" cy="14" r="8"/></svg>`,
  trident: `<svg class="m-glyph" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="14" y1="6" x2="14" y2="23"/><path d="M8 9 C8 14 14 14 14 14 C14 14 20 14 20 9"/><polyline points="11,8 14,5 17,8"/></svg>`
};

export const LANG_STORAGE_KEY = 'palmistry_lang';

export function loadSavedLang() {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY) === 'en' ? 'en' : 'zh';
  } catch (e) {
    return 'zh';
  }
}

export function saveLang(lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch (e) {
    // ignore storage errors in private browsing
  }
}

export function getText(lang) {
  return I18N[lang] || I18N.zh;
}

export function pickLang(obj, lang) {
  return obj && typeof obj === 'object' ? (obj[lang] ?? obj.zh ?? '') : obj;
}
