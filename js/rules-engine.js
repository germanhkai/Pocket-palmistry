// =========================================================================
// DEEP CLASSIC + MODERN ARCHETYPES (Balanced Gentle Reminders, Safe Exclusions)
// =========================================================================
export const ARCHETYPES = {
  earth: {
    id: 'earth', elKey: 'earth', color: '#9E7437',
    seal: { zh: '土', en: 'E' },
    title: { zh: '土型手・穩健型', en: 'Earth Hand' },
    subtitle: { zh: '踏實務實・值得信賴的壓艙石', en: 'Grounded, steady, and dependable' },
    palmPct: 57, fingerPct: 43,
    ratioDesc: { zh: '掌面方厚、指節實穩，重實踐與秩序', en: 'Square solid palm with sturdy fingers' },
    metrics: { bright: '148', contrast: '42', sat: '32%', ratio: '0.82', edge: '18%' },
    tone: {
      swatch: '#D8B398',
      label: { zh: '溫潤暖黃・氣色平穩', en: 'Warm Balanced Tone' },
      note: { zh: '亮度與飽和度適中，呈示平穩務實的日常能量基調。', en: 'Even brightness and moderate saturation suggest steady, grounded baseline energy.' },
      caution: { zh: '若長期處於偏低光或熬夜狀態，氣色易顯沉暗；拍照時亦請留意自然光線，平日別忘了補足睡眠與喝水。', en: 'Dull lighting or late nights can flatten palm tone; keep even daylight for photos and prioritize steady rest.' }
    },
    quadTri: {
      quad: {
        title: { zh: '方庭', en: 'Quadrangle' },
        status: 'clear',
        statusLabel: { zh: '中段寬整・開明包容', en: 'Wide Middle · Open-Minded' },
        desc: { zh: '感情線與智慧線中段間距寬整開闊，主思維開放、待人包容有分寸，不容易陷入狹隘成見。', en: 'Wide, even Quadrangle middle reflects open-mindedness, fairness, and generous perspective.' },
        watch: { zh: '過於講求顧全大局時，偶爾容易委屈自己或延後表態真實想法。', en: 'Wanting to keep things fair for everyone can sometimes delay speaking your own needs.' }
      },
      tri: {
        title: { zh: '三角庭', en: 'Great Triangle' },
        status: 'clear',
        statusLabel: { zh: '輪廓端正', en: 'Well-Formed' },
        desc: { zh: '生命、智慧與事業線圍合清晰，是大局平衡良好的指標：能量底子、理性思考與務實行動彼此呼應。', en: 'Crisp Great Triangle acts as a big-picture balance check connecting vitality, clear thinking, and practical follow-through.' },
        watch: { zh: '結構偏重穩守，面臨突發變局時宜刻意給自己練習彈性調整的空間。', en: 'Favors predictable ground—practice loosening the plan slightly when surprises pop up.' }
      }
    },
    synergy: {
      elem: { zh: '土型掌', en: 'Earth Palm' },
      lines: { zh: '平直三線', en: 'Steady Lines' },
      mounts: { zh: '土星・金星豐滿', en: 'Saturn & Venus' },
      badges: { zh: ['土 × 平直智慧線', '方庭寬整', '務實長線派'], en: ['Earth × Straight Head', 'Open Quadrangle', 'Steady Pragmatist'] },
      trad: { zh: '土形厚重配平直智慧線與寬整方庭，古書謂「根基深固、內外相濟」。屬緩發而長久之穩健格局。', en: 'A grounded Earth palm paired with a straight Head Line and open Quadrangle forms a classic foundation-builder pattern.' },
      mod: { zh: '你的核心優勢是「穩」與「真」。別人追短期熱潮時，你會先看清實際價值再搭建可靠系統。', en: 'Your signature edge is calm reliability—building durable systems while others chase fleeting hype.' },
      caution: { zh: '穩重有時會變成過度保守；土星丘若偏突顯，內心容易壓抑情緒或獨自硬撐，遇分歧也易傾向冷處理。', en: 'Caution can slip into rigidity; with a firm Saturn mount, watch out for bottling feelings, carrying loads alone, or shutting down during tension.' },
      keyWatchouts: {
        zh: [
          '過度求穩或固執己見，面對新變局時容易反應慢半拍而錯失時機。',
          '習慣單打獨鬥、不太會開口求助或授權，容易在壓力高峰硬撐到疲憊。',
          '遇到分歧傾向壓抑不說甚至冷戰，讓親近的人覺得難走進你內心。',
          '對「面子與責任」看得很重，有時會為了維持可靠形象勉強自己花錢或接下多餘承諾。'
        ],
        en: [
          'Over-caution and stubborn habits can make you hesitate too long when fast pivots pay off.',
          'Strong self-reliance often blocks delegating or asking for help until fatigue stacks up.',
          'Disagreements may trigger quiet withdrawal or bottled-up feelings instead of open repair.',
          'Pride in looking dependable can push you into over-committing time or spending to keep appearances.'
        ]
      }
    },
    innateNote: { zh: '先天潛質（左手）：天生自帶耐心與秩序感，不急於表現，傾向用紮實底子慢慢站穩腳步。', en: 'Innate view (Left): Naturally predisposed toward patience, structure, and building from solid ground.' },
    acquiredNote: { zh: '後天現況（右手）：近期更重視把事情做完做好，責任感明顯累積，也提醒適時保留彈性與休息。', en: 'Acquired view (Right): Current habits lean strongly into follow-through—leave a little room for flexibility and rest.' },
    m1Trad: { zh: '掌方厚重，色潤如土，主踏實守信、根基穩固。早年蓄勢，中年漸成氣候。', en: 'A broad, grounded palm reflects reliability and enduring foundations that ripen steadily over time.' },
    m1Mod: { zh: '做事講求務實與安全感，比起空談更相信一步步把事情落實。', en: 'You favor practical steps and tangible outcomes over hype.' },
    m1Caution: { zh: '指短掌方時雖果斷務實，但在需要圓融協商或意見分歧的場合，宜多留意語氣分寸。', en: 'Square sturdy hands act decisively—just keep tone warm and measured when opinions clash.' },
    major: [
      {
        key: 'life', color: '#B23A2E', length: 84, depth: 82, clarity: 78,
        name: { zh: '生命線', en: 'Life Line' },
        origin: { zh: '起於虎口中段，與智慧線微連後平穩向掌心外側展開。', en: 'Begins mid-web, briefly touching the Head Line before arching outward.' },
        ending: { zh: '尾端收於手腕上方，弧度寬廣且不偏窄。', en: 'Finishes cleanly above the wrist with a generous curve.' },
        branches: { zh: '連貫少雜紋，中段偶見向上延伸細支。', en: 'Continuous with faint upward shoots hinting at periodic initiative.' },
        trad: { zh: '地紋深長，抱住金星丘，主適應環境力穩。', en: 'Broad arc around Venus mirrors steady adaptability.' },
        mod: { zh: '生活節奏穩定、抗壓韌性不錯。', en: 'Baseline resilience is solid when you keep simple routines.' },
        watch: { zh: '正因耐受力好，容易忽略累積的疲憊，別等電力見底才安排休息。', en: 'High endurance can mask quiet fatigue—schedule rest before running on empty.' }
      },
      {
        key: 'head', color: '#3E6B5B', length: 76, depth: 80, clarity: 85,
        name: { zh: '智慧線', en: 'Head Line' },
        origin: { zh: '起自食指下方略連生命線，代表謹慎而具全局觀。', en: 'Starts below index with a brief joint start, showing thoughtful caution.' },
        ending: { zh: '橫向微傾止於掌心偏右，維持實用與洞察平衡。', en: 'Extends evenly across mid-palm with a gentle tilt.' },
        branches: { zh: '主線清晰，尾端見細小叉口，兼顧靈活應變。', en: 'Crisp line with a tiny terminal fork for pragmatic flexibility.' },
        trad: { zh: '平直微下，主思慮周密、重實證而不隨波逐流。', en: 'Straight with a mild slope—grounded, structured judgment.' },
        mod: { zh: '擅長把複雜問題拆解成可執行步驟。', en: 'You break big problems into calm, workable steps.' },
        watch: { zh: '過度依賴邏輯分析時，偶爾會低估他人的情緒需求或自己的直覺。', en: 'Heavy logic can occasionally overlook subtle emotional cues in others.' }
      },
      {
        key: 'heart', color: '#C29B52', length: 72, depth: 75, clarity: 74,
        name: { zh: '感情線', en: 'Heart Line' },
        origin: { zh: '起於小指側邊掌緣，走勢平緩穩定。', en: 'Originates cleanly on the edge beneath Mercury.' },
        ending: { zh: '止於食指與中指之間，理性與溫情兼備。', en: 'Ends softly between index and middle fingers.' },
        branches: { zh: '少鎖鏈起伏，情緒底盤平穩。', en: 'Minimal chaining points to steady emotional footing.' },
        trad: { zh: '弧度溫潤，主待人誠懇、重長久之誼。', en: 'Denotes sincere loyalty and balanced warmth.' },
        mod: { zh: '細水長流型，習慣用行動默默照顧對方。', en: 'You show care through quiet, dependable actions.' },
        watch: { zh: '不擅長高調表達情緒，可能讓親近的人誤以為你太冷靜或不夠在乎。', en: 'Quiet devotion can sometimes look distant unless paired with warm words.' }
      },
      {
        key: 'fate', color: '#8C6D3F', length: 78, depth: 74, clarity: 80,
        name: { zh: '事業線', en: 'Fate Line' },
        origin: { zh: '自掌底穩穩起勢，早期即重視踏實方向感。', en: 'Rises straight from the wrist area with early direction.' },
        ending: { zh: '筆直向上延伸至土星丘下方。', en: 'Ascends cleanly toward Saturn beneath the middle finger.' },
        branches: { zh: '與智慧線交匯處清晰，以專業穩步累積。', en: 'Clean crossing with the Head Line shows judgment-led growth.' },
        trad: { zh: '玉柱紋端正，宜深耕專業累積口碑。', en: 'Upright line favors steady compounding mastery.' },
        mod: { zh: '最適合走「長期複利」的專業路線。', en: 'You thrive where trust and steady craft compound over time.' },
        watch: { zh: '太習慣按部就班時，面對跨界新機會容易猶豫錯過最佳切入點。', en: 'Routine comfort can breed hesitation when fresh leaps appear.' }
      }
    ],
    timeline: [
      { stage: { zh: '青年期', en: 'Early Years' }, age: '18–30', career: { zh: '扎根學習', en: 'Skill Base' }, rhythm: { zh: '打底蓄力', en: 'Steady' }, social: { zh: '慎選同儕', en: 'Selective' }, desc: { zh: '重心在累積硬實力與安全感，每次實戰都成為往後護城河。', en: 'Building core skills and grounded confidence turns into a lasting moat.' }, pitfall: { zh: '太怕犯錯而不敢跨出舒適圈，容易錯過早年試錯換來的跳躍機會。', en: 'Playing it too safe early on can delay discovering higher-leverage paths.' } },
      { stage: { zh: '壯年期', en: 'Prime Years' }, age: '31–50', career: { zh: '穩健承擔', en: 'Ownership' }, rhythm: { zh: '張弛有序', en: 'Balanced' }, social: { zh: '深厚信任', en: 'Deep Trust' }, desc: { zh: '專業影響力同步提升；忙碌高峰期記得留出放鬆時間。', en: 'Influence deepens—just protect calm recovery windows during peaks.' }, pitfall: { zh: '容易把責任全攬在自己身上，不懂授權導致身心長期超載。', en: 'Taking on too much without delegating risks quiet burnout.' } },
      { stage: { zh: '成熟期', en: 'Later Years' }, age: '51+', career: { zh: '傳承分享', en: 'Mentoring' }, rhythm: { zh: '從容舒緩', en: 'Unhurried' }, social: { zh: '知交常伴', en: 'Close Ties' }, desc: { zh: '享受長期紀律帶來的從容與真誠老友陪伴。', en: 'Rewards discipline with ease, close friends, and mentoring joy.' }, pitfall: { zh: '過於習慣既有經驗，偶爾難以接納年輕一輩的新做法或觀點。', en: 'Relying heavily on past playbooks can make new perspectives harder to welcome.' } }
    ],
    strengths: { zh: ['執行力與可靠度極高', '遇事冷靜，善理清混亂', '重承諾，贏得長期信任'], en: ['Dependable execution', 'Calm under pressure', 'Earns lasting trust'] },
    blindspots: { zh: ['有時過度求穩錯過機會', '不習慣開口求助易硬撐', '對不確定性容易煩躁'], en: ['Hesitates on quick pivots', 'Shoulders loads alone', 'Dislikes ambiguity'] },
    guidance: [
      { title: { zh: '事業協作與適合環境', en: 'Work Style & Collaboration Fit' }, trad: { zh: '土氣喜實地，宜結構明確、重品質之業。', en: 'Thrives in clear structures rewarding craft.' }, mod: { zh: '適合營運、管理、財務、工程或工藝環境，與點子派互補最佳。', en: 'Great in ops, finance, engineering, or craft—paired with big-idea partners.' } },
      { title: { zh: '感情與人際溝通模式', en: 'Love & Communication Style' }, trad: { zh: '重行不重言、細水長流。', en: 'Values quiet consistency over dramatic flair.' }, mod: { zh: '偶爾直接說句感謝，會讓伴侶與朋友更清楚你的心意。', en: 'Adding brief verbal appreciation helps loved ones feel even closer.' } },
      { title: { zh: '五行節奏與生活調適參考', en: 'Lifestyle Balance Tips' }, trad: { zh: '土厚宜疏通，多活動與接觸自然最能平衡。', en: 'Balances stillness with movement and fresh air.' }, mod: { zh: '留白 20% 給散步、園藝或烹飪等雙手可觸的輕鬆愛好。', en: 'Save room for tactile hobbies like cooking, gardening, or park walks.' } }
    ],
    mounts: [
      { key: 'venus', score: 4, lean: { zh: '偏木星', en: '→ Jupiter' }, note: { zh: '溫潤重情，講求生活質感。', en: 'Warm & loyal; values comfort.' }, watch: { zh: '情重時偶爾容易操心太多。', en: 'Can over-worry about loved ones.' } },
      { key: 'jupiter', score: 3, lean: { zh: '偏土星', en: '→ Saturn' }, note: { zh: '有責任感而不張揚。', en: 'Quiet, steady responsibility.' }, watch: { zh: '太內斂有時會被忽略功勞。', en: 'Modesty can hide your contributions.' } },
      { key: 'saturn', score: 4, lean: { zh: '端正偏內', en: 'Centered' }, note: { zh: '審慎專注，耐得住寂寞。', en: 'Prudent, disciplined, patient.' }, watch: { zh: '易鑽牛角尖或過度壓抑情緒。', en: 'Can ruminate or suppress feelings.' } },
      { key: 'sun', score: 3, lean: { zh: '偏水星', en: '→ Mercury' }, note: { zh: '審美低調而實用。', en: 'Understated practical taste.' }, watch: { zh: '表達創意時略偏保守。', en: 'May hold back bold creative flair.' } },
      { key: 'mercury', score: 3, lean: { zh: '偏太陽', en: '→ Sun' }, note: { zh: '溝通重誠信與重點。', en: 'Honest, direct communicator.' }, watch: { zh: '偶爾顯得太務實少點幽默。', en: 'Can sound overly literal at times.' } },
      { key: 'moon', score: 3, lean: { zh: '平穩偏軟', en: 'Balanced' }, note: { zh: '沉靜微豐，靈感偶現。', en: 'Calm with quiet intuitive sparks.' }, watch: { zh: '作息失衡時易感倦怠感。', en: 'Sensitive to disrupted sleep routines.' } }
    ],
    marsPlain: {
      title: { zh: '沉厚平穩型', en: 'Steady & Grounded' },
      desc: { zh: '掌心「火星之野」厚實平整，象徵壓力下能守住節奏、不易輕易慌亂。', en: 'A firm, even Plain of Mars mirrors composure and resilience under everyday pressure.' },
      watch: { zh: '溫馨提示：悶頭扛事雖可靠，但感覺胸口繃緊時不妨出去吹吹風、把節奏放慢半拍。', en: 'Gentle Reminder: Carrying stress quietly works only briefly—pause and exhale before tension stacks up.' }
    },
    secondary: [
      { name: { zh: '火星紋', en: 'Line of Mars' }, status: 'clear', trad: { zh: '生命線內側見護衛副紋，傳統視為穩固元氣與助力之象。', en: 'Inner parallel support line classically linked to stamina and steady backing.' }, watch: { zh: '精力底子好也別熬夜透支，順應節奏最長久。', en: 'Good reserves aren’t infinite—keep regular rest.' } },
      { name: { zh: '金星帶', en: 'Girdle of Venus' }, status: 'subtle', trad: { zh: '紋路微淡，代表審美溫和而不極端。', en: 'Faint arc suggests balanced, calm sensitivity.' }, watch: { zh: '偶爾放開理性、多享受音樂或藝術更有溫度。', en: 'Invite a touch more music and play into routines.' } },
      { name: { zh: '梭羅門環', en: 'Ring of Solomon' }, status: 'subtle', trad: { zh: '食指下微現弧痕，具好奇心與大局視角潛質。', en: 'Subtle ring beneath Jupiter hints at curiosity and big-picture perspective.' }, watch: { zh: '眺望遠景之餘別忘落地處理手邊小事。', en: 'Stay grounded in daily priorities while zooming out.' } },
      { name: { zh: '土星環', en: 'Ring of Saturn' }, status: 'none', trad: { zh: '未明顯見土星環，行事較少陷入過度反芻。', en: 'Not prominent; less prone to heavy over-analysis.' }, watch: { zh: '維持務實節奏即可。', en: 'Keep your steady pragmatic pace.' } },
      { name: { zh: '婚姻紋', en: 'Marriage Line' }, status: 'clear', trad: { zh: '小指下紋理平直清晰，主重視穩定承諾。', en: 'Even horizontal line reflects steady commitment values.' }, watch: { zh: '別因太習慣平淡而忘了偶爾製造小驚喜。', en: 'Small thoughtful surprises keep steady bonds warm.' } },
      { name: { zh: '手頸紋', en: 'Bracelet Lines' }, status: 'clear', trad: { zh: '腕際可見 2–3 條連貫平直橫紋（若帶微弧支線則代表統籌靈活），映照日常平衡與調度能力。', en: '2–3 continuous horizontal wrist bracelets (an upward arch suggests resourcefulness) mirror daily balance and steady organization.' }, watch: { zh: '若紋路偏斷裂或鏈狀，通常是提醒最近節奏偏趕；多伸展肩腕與安排固定休息。', en: 'Broken or chained segments simply nudge you to ease off rushed schedules and stretch during desk hours.' } },
      { name: { zh: '直觀紋', en: 'Intuition Line' }, key: 'intuition', status: 'none', trad: { zh: '未明顯見弧紋，處事偏重證據與經驗。', en: 'Not prominent; favors evidence over pure hunches.' }, watch: { zh: '偶爾也可以給第一直覺一點參考權重。', en: 'Give quiet first impressions an occasional listen.' } },
      { name: { zh: '放縱紋', en: 'Routine-Sensitivity Line' }, key: 'indulgence', status: 'none', trad: { zh: '未明顯見月丘下緣橫紋。', en: 'Not prominent along lower ulnar edge.' }, watch: { zh: '維持目前穩定的作息即可。', en: 'Keep enjoying your balanced routine.' } }
    ],
    markings: [
      { id: 'star', name: { zh: '星形', en: 'Star' }, status: 'none', loc: { zh: '未見顯著位置', en: 'None notable' }, desc: { zh: '未見明顯星紋，氣場偏平穩不急躁。', en: 'No notable star mark—energy reads calm and steady.' }, watch: { zh: '保持踏實步調便是優勢。', en: 'Steady pacing remains your natural ally.' } },
      { id: 'island', name: { zh: '島形', en: 'Island' }, status: 'subtle', loc: { zh: '生命線中段微現', en: 'Mid Life Line' }, desc: { zh: '傳統視為節奏放緩或短暫分心之記號。', en: 'Traditionally hints at brief slowdown or scattered focus.' }, watch: { zh: '壓力偏大時宜減少多工、先顧好睡眠與基本盤。', en: 'Trim multitasking and focus on rest when stretched thin.' } },
      { id: 'spot', name: { zh: '斑點', en: 'Spot' }, status: 'none', loc: { zh: '掌面清淨', en: 'Clear surface' }, desc: { zh: '無顯著斑點記號。', en: 'No prominent spot marking noted.' }, watch: { zh: '維持正常作息即可。', en: 'Keep up simple everyday balance.' } },
      { id: 'cross', name: { zh: '十字形', en: 'Cross' }, status: 'subtle', loc: { zh: '中指下緣微現', en: 'Near Saturn' }, desc: { zh: '較重視獨立與個人空間。', en: 'Reflects strong value for independence and personal space.' }, watch: { zh: '人際上有時容易保持距離或感到孤單，適度主動聯繫老友會更暖心。', en: 'Can feel guarded or lonely at times—reaching out gently helps.' } },
      { id: 'triangle', name: { zh: '三角形', en: 'Triangle' }, status: 'present', loc: { zh: '掌心三角庭', en: 'Great Triangle' }, desc: { zh: '傳統視作條理分明、擅長統籌與守成之吉記。', en: 'Classic emblem of structure, logic, and steady stewardship.' }, watch: { zh: '注意別把規則訂得太死而少了一點靈光彈性。', en: 'Avoid letting neat rules squeeze out fresh spontaneity.' } },
      { id: 'grille', name: { zh: '格子形', en: 'Grille' }, status: 'subtle', loc: { zh: '金星丘邊緣', en: 'Edge of Venus' }, desc: { zh: '情感細膩，心思較為周密。', en: 'Delicate feeling and attentive care for surroundings.' }, watch: { zh: '容易對瑣事反覆掛心，學會「抓大放小」會輕鬆很多。', en: 'Watch out for fussing over tiny details—pick your battles.' } },
      { id: 'square', name: { zh: '四角形', en: 'Square' }, status: 'present', loc: { zh: '方庭中央', en: 'Center Quad' }, desc: { zh: '正向「護衛・韌性徽章」：當計畫臨時轉彎或遇到意外變數時，具備重新整隊、冷靜止損與彈回節奏的能力。', en: 'Positive “protection & resilience badge”: strong ability to regroup, stabilize, and bounce back when plans shift.' }, watch: { zh: '別因過度追求萬無一失而拖慢決定。', en: 'Don’t wait for zero risk before taking smart steps.' } },
      { id: 'circle', name: { zh: '圓環', en: 'Circle' }, status: 'none', loc: { zh: '未見顯著位置', en: 'None notable' }, desc: { zh: '掌面未見明顯獨立圓環。', en: 'No distinct standalone circle noted.' }, watch: { zh: '偶爾為生活設一個新目標能增添驚喜感。', en: 'A fresh playful goal can add spark to steady days.' } },
      { id: 'trident', name: { zh: '鋒形／三叉', en: 'Trident' }, status: 'subtle', loc: { zh: '智慧線尾端', en: 'End of Head Line' }, desc: { zh: '尾端微叉，代表務實之中仍能兼顧多角度思考。', en: 'Light fork blends pragmatic logic with multi-angle perspective.' }, watch: { zh: '選項太多時記得設下截止時間，避免原地猶豫。', en: 'Set gentle deadlines when weighing too many good options.' } }
    ],
    minor: [
      { name: { zh: '財運紋', en: 'Wealth Line' }, status: 'mod', trad: { zh: '小指下細紋穩健，主正財積累。', en: 'Neat lines favor steady earned savings.' }, mod: { zh: '紀律儲蓄與規劃比短線冒險更適合你。', en: 'Disciplined budgeting beats high-risk bets.' } },
      { name: { zh: '人緣紋', en: 'Popularity Line' }, status: 'clear', trad: { zh: '月丘旁見柔順斜紋，易得信任。', en: 'Gentle angled lines reflect dependable rapport.' }, mod: { zh: '真誠度讓人願意長期合作與推薦你。', en: 'Sincerity builds lasting collaboration.' } },
      { name: { zh: '創作紋', en: 'Creativity Line' }, status: 'subtle', trad: { zh: '審美偏向實用簡潔。', en: 'Favors clean, practical craft.' }, mod: { zh: '適合把點子打磨到細節到位。', en: 'Polishing useful ideas feels deeply rewarding.' } },
      { name: { zh: '健康紋', en: 'Health Line' }, key: 'health', isTransient: true, status: 'mod', trad: { zh: '屬於「最易生滅之紋」，反映當下節奏而非固定命運；目前未見強烈起伏，屬相對平穩狀態。', en: 'The most transient line on the palm—reflects current pacing rather than fixed destiny. Currently calm and understated.' }, mod: { zh: '保持規律飲食與適度伸展即可（非醫療判斷）。', en: 'Keep steady meals and gentle stretches (non-medical).' } }
    ],
    special: [
      { key: 'simian', name: { zh: '斷掌', en: 'Simian Line' }, status: 'none', desc: { zh: '三大主線各自獨立清晰，情感與理性容易維持平衡。', en: 'Heart and Head lines remain distinct, balancing logic and feeling.' } },
      { key: 'triple', name: { zh: '川字掌', en: 'Triple-Line Palm' }, status: 'subtleSp', desc: { zh: '起點略開，暗示具備獨立判斷潛力。', en: 'Slight opening hints at independent thinking.' } },
      { key: 'phoenix', name: { zh: '鳳眼紋', en: 'Phoenix Eye' }, status: 'present', desc: { zh: '拇指節見橢圓環紋，傳統寓意心思細膩。', en: 'Oval ring on thumb joint, linked to perceptiveness.' } }
    ]
  },

  wood: {
    id: 'wood', elKey: 'wood', color: '#3E6B5B',
    seal: { zh: '木', en: 'W' },
    title: { zh: '木型手・文雅型', en: 'Wood Hand' },
    subtitle: { zh: '清秀敏思・重視美感與洞察', en: 'Refined, analytical, and imaginative' },
    palmPct: 48, fingerPct: 52,
    ratioDesc: { zh: '掌修指長、骨節分明，富人文與設計氣質', en: 'Slender palm with long, articulate fingers' },
    metrics: { bright: '162', contrast: '46', sat: '29%', ratio: '0.73', edge: '21%' },
    tone: {
      swatch: '#E4C8B4',
      label: { zh: '清透柔和・思緒活躍', en: 'Soft Luminous Tone' },
      note: { zh: '亮度偏高且色調柔和，反映細膩敏銳的感受節奏。', en: 'Bright, gentle tone mirrors a perceptive, calm aesthetic rhythm.' },
      caution: { zh: '偏淺淡的氣色有時代表睡眠不足或拍攝過亮，建議適時放下螢幕閉目養神。', en: 'Very pale tone can signal screen fatigue or bright glare—pause for daylight and proper rest.' }
    },
    quadTri: {
      quad: {
        title: { zh: '方庭', en: 'Quadrangle' },
        status: 'mod',
        statusLabel: { zh: '中段略窄・審慎聚焦', en: 'Pinched Middle · Cautious Focus' },
        desc: { zh: '感情與智慧線中段略窄而清秀，代表思維審慎有防備心、專注力高，對細節與界線特別敏銳。', en: 'Slightly pinched Quadrangle middle reflects cautious, guarded focus with sharp discernment for nuance.' },
        watch: { zh: '對環境與他人的小瑕疵容易敏感，適度放鬆標準與信任夥伴能減少內耗。', en: 'Small flaws can nag at you—loosening perfectionism and letting others in eases tension.' }
      },
      tri: {
        title: { zh: '三角庭', en: 'Great Triangle' },
        status: 'clear',
        statusLabel: { zh: '開闊靈秀', en: 'Refined & Wide' },
        desc: { zh: '主線圍合修長，在能量、思考與務實行動的大局平衡裡偏重「構思與整合」，洞察力出色。', en: 'Sleek Great Triangle leans toward conceptual thinking in the balance between energy, thought, and practical action.' },
        watch: { zh: '想法常跑在執行前面，記得把好點子拆成當天就能完成的一小步。', en: 'Ideas can outpace execution—anchor them with one small action today.' }
      }
    },
    synergy: {
      elem: { zh: '木型掌', en: 'Wood Palm' },
      lines: { zh: '文昌曲弧', en: 'Curved Head' },
      mounts: { zh: '水星・月丘清秀', en: 'Mercury & Moon' },
      badges: { zh: ['木 × 曲弧智慧線', '川字獨立思維', '美學策劃型'], en: ['Wood × Curved Head', 'Original Thinker', 'Aesthetic Planner'] },
      trad: { zh: '木形清秀遇修長曲弧智慧線，再得水星與月丘潤澤，古稱「文思湧泉、秀外慧中」。', en: 'A slender Wood palm with a sweeping Head Line and full Mercury/Moon mounts forms a classic scholar-creator pattern.' },
      mod: { zh: '你的腦袋像內建編輯器，能把雜亂資訊理出邏輯與故事線。', en: 'Your mind works like a crisp editor—turning tangled inputs into lucid stories.' },
      caution: { zh: '智慧線下斜幅度大，雖富想像力，但也容易思慮過多、情緒敏感；壓力大時宜適時抽離休息，別陷入反覆推演。', en: 'A steeply sloping Head Line fuels imagination but invites overthinking—step back early when stress builds.' },
      keyWatchouts: {
        zh: [
          '過度分析與完美主義容易拖延第一步，想法很多卻錯過落地時機。',
          '對他人語氣或環境氛圍過度敏感，易在心裡揣摩太久而自我消耗。',
          '對自己與他人期待過高，失望時容易突然抽離或拉開距離。',
          '注意力容易被多個新靈感分散，常在收尾前就轉去想下一件事。'
        ],
        en: [
          'Analysis paralysis and perfectionism can delay launching good ideas past their window.',
          'High sensitivity to tone and atmosphere makes it easy to over-read casual comments.',
          'Elevated expectations of yourself and others can turn disappointment into sudden withdrawal.',
          'Scattered curiosity pulls focus toward shiny new sparks before finishing current work.'
        ]
      }
    },
    innateNote: { zh: '先天潛質（左手）：天生好奇心強、感受力細膩，對文字、結構與美感有直覺標準。', en: 'Innate view (Left): Naturally curious, observant, and drawn to nuance and aesthetic harmony.' },
    acquiredNote: { zh: '後天現況（右手）：近期更懂得把想法整理輸出並落地溝通，找到理想與現實的平衡。', en: 'Acquired view (Right): Growing stronger at translating abstract thoughts into crisp, workable plans.' },
    m1Trad: { zh: '掌形修長，指如春竹，主好學敏思、重禮儀與精神涵養。', en: 'Long, refined proportions echo bamboo—associated with learning, taste, and expression.' },
    m1Mod: { zh: '對文字、美感與概念層面的東西特別敏銳。', en: 'Naturally picks up nuance, language, and structure.' },
    m1Caution: { zh: '精神投入度高，若環境嘈雜或標準不一，很容易感到疲倦與煩躁。', en: 'High sensitivity means noisy, chaotic settings can drain your battery fast.' },
    major: [
      {
        key: 'life', color: '#B23A2E', length: 78, depth: 70, clarity: 86,
        name: { zh: '生命線', en: 'Life Line' },
        origin: { zh: '與智慧線起點略開，代表獨立成長節奏。', en: 'Begins slightly apart from Head Line, reflecting self-directed pacing.' },
        ending: { zh: '弧度修長柔和，順勢收向掌根。', en: 'Sleek graceful curve settling toward the base.' },
        branches: { zh: '線質細潔，外緣偶見象徵探索的細支。', en: 'Fine clear arc with light outer branches echoing curiosity.' },
        trad: { zh: '線細如絲，主氣質溫雅、重視秩序。', en: 'Fine clear arc reflects refined pacing.' },
        mod: { zh: '屬於「節奏型」體力，環境清爽最能充電。', en: 'Works best at a thoughtful, calm rhythm.' },
        watch: { zh: '思緒過度活躍時易伴隨晚睡淺眠，睡前留半小時遠離螢幕吧。', en: 'Active thoughts can stretch bedtime—unplug softly before sleep.' }
      },
      {
        key: 'head', color: '#3E6B5B', length: 90, depth: 82, clarity: 92,
        name: { zh: '智慧線', en: 'Head Line' },
        origin: { zh: '獨立起自木星丘下方，不喜既定框架。', en: 'Starts independently below Jupiter—original framing.' },
        ending: { zh: '修長微曲伸向月丘，想像力與敘事力俱佳。', en: 'Sweeps toward Moon mount for rich conceptual range.' },
        branches: { zh: '末端見小分叉，兼顧邏輯與故事表現。', en: 'Terminal fork blends rigor with storytelling.' },
        trad: { zh: '文昌入懷，主文思敏捷、富有想像。', en: 'Linked to analytical depth and imagination.' },
        mod: { zh: '擅長寫作、研究、策劃或說清楚抽象想法。', en: 'Writing, strategy, and lucid explanations come naturally.' },
        watch: { zh: '下斜曲度明顯代表容易思慮過多、情緒敏感，壓力大時宜適時抽離休息。', en: 'Steep slope boosts imagination yet invites overthinking—step back early when overwhelmed.' }
      },
      {
        key: 'heart', color: '#C29B52', length: 82, depth: 72, clarity: 84,
        name: { zh: '感情線', en: 'Heart Line' },
        origin: { zh: '起於掌緣清秀明確。', en: 'Begins cleanly along outer edge.' },
        ending: { zh: '延伸至食指與中指之間偏上，重視心靈默契。', en: 'Reaches generously toward Jupiter/Saturn.' },
        branches: { zh: '末端帶數條細柔和紋，善解人意。', en: 'Soft feathery endings mirror empathy.' },
        trad: { zh: '弧線修長細膩，主重精神契合。', en: 'Values intellectual and emotional resonance.' },
        mod: { zh: '非常看重「聊得來」和互相尊重。', en: 'Shared curiosity and understanding matter most.' },
        watch: { zh: '容易因為對方一句無心之話在心裡揣摩太久，直接問清楚會更快釋懷。', en: 'Avoid over-reading casual remarks—a gentle check-in clears fog fast.' }
      },
      {
        key: 'fate', color: '#8C6D3F', length: 70, depth: 66, clarity: 78,
        name: { zh: '事業線', en: 'Fate Line' },
        origin: { zh: '自掌心偏中段生發，透過探索確立志向。', en: 'Emerges mid-palm through self-discovery.' },
        ending: { zh: '清直指向土星丘方向。', en: 'Rises neatly toward Saturn.' },
        branches: { zh: '旁見平行細助紋，興趣與專業互相滋養。', en: 'Parallel strokes hint at creative side projects.' },
        trad: { zh: '憑知識、專業或創意逐步立身。', en: 'Favors intellect, craft, and purpose.' },
        mod: { zh: '工作對你來說也是自我成長的舞台。', en: 'Meaningful craft keeps you energized.' },
        watch: { zh: '同時被太多興趣吸引時，小心精力分散難以深耕。', en: 'Watch out for scattering focus across too many fascinating ideas.' }
      }
    ],
    timeline: [
      { stage: { zh: '青年期', en: 'Early Years' }, age: '18–30', career: { zh: '廣泛探索', en: 'Exploration' }, rhythm: { zh: '思緒豐沛', en: 'Curious' }, social: { zh: '尋覓知音', en: 'Kindred' }, desc: { zh: '熱愛吸收新知與嘗試不同表現方式，早期的廣度成為日後創意養分。', en: 'Early exploration builds a distinct, nuanced creative lens.' }, pitfall: { zh: '選擇太多反而容易猶豫不決，遲遲難以在一個方向累積深度。', en: 'Too many interests can scatter focus before building real depth.' } },
      { stage: { zh: '壯年期', en: 'Prime Years' }, age: '31–50', career: { zh: '風格成形', en: 'Signature' }, rhythm: { zh: '專注留白', en: 'Focused' }, social: { zh: '深度同行', en: 'Deep Peers' }, desc: { zh: '適合聚焦核心主題，建立個人招牌與作品集。', en: 'Focus on signature work alongside peers who value depth.' }, pitfall: { zh: '容易因細節不合預期而內耗，忽略先交付再迭代的速度感。', en: 'Perfectionism over minor details can stall momentum and drain stamina.' } },
      { stage: { zh: '成熟期', en: 'Later Years' }, age: '51+', career: { zh: '著述顧問', en: 'Advisory' }, rhythm: { zh: '靜雅自在', en: 'Serene' }, social: { zh: '志同雅集', en: 'Salon Ties' }, desc: { zh: '享受閱讀、寫作與高品質小聚，洞察化作溫柔力量。', en: 'Enjoys writing, mentoring, and unhurried conversations.' }, pitfall: { zh: '太習慣待在精神舒適圈裡，偶爾容易顯得孤芳自賞或疏遠群體。', en: 'Enjoying solitude too much can gradually shrink warm everyday connections.' } }
    ],
    strengths: { zh: ['概念架構與表達精準', '審美力佳，擅發掘靈感', '獨立思考不隨波逐流'], en: ['Clear structure & nuance', 'Strong aesthetic eye', 'Independent mind'] },
    blindspots: { zh: ['易想太多延後第一步', '易對雜亂細節感到消耗', '壓力大時易躲回內心'], en: ['Overthinks starts', 'Drained by messiness', 'Withdraws under stress'] },
    guidance: [
      { title: { zh: '事業協作與適合環境', en: 'Work Style & Collaboration Fit' }, trad: { zh: '木性喜舒展，宜重創意與自主節奏之境。', en: 'Flourishes in autonomous learning/design roles.' }, mod: { zh: '適合研究、策略、編輯、設計或顧問，與行動派搭檔最佳。', en: 'Thrives in research, strategy, writing, or design alongside brisk executors.' } },
      { title: { zh: '感情與人際溝通模式', en: 'Love & Communication Style' }, trad: { zh: '主精神共鳴，重視「言語有味、相處無壓」。', en: 'Values mental rapport and gentle tone.' }, mod: { zh: '一句直白溫暖的感受表達，能讓親近的人更快接住你。', en: 'Simple, direct emotional sharing keeps bonds effortlessly light.' } },
      { title: { zh: '五行節奏與生活調適參考', en: 'Lifestyle Balance Tips' }, trad: { zh: '木盛宜留風與光，多親近自然草木。', en: 'Pairs active thought with outdoor air and play.' }, mod: { zh: '練習「先完成草稿再打磨」，定期散步讓思緒自然沉澱。', en: 'Practice imperfect first drafts and take screen-free walks among trees.' } }
    ],
    mounts: [
      { key: 'venus', score: 3, lean: { zh: '偏月丘', en: '→ Moon' }, note: { zh: '清雅重品味與舒服距離。', en: 'Balanced; values aesthetic ease.' }, watch: { zh: '有時顯得過於客氣疏離。', en: 'Politeness can occasionally feel distant.' } },
      { key: 'jupiter', score: 4, lean: { zh: '偏土星', en: '→ Saturn' }, note: { zh: '有理想與自我期許。', en: 'Idealistic with high standards.' }, watch: { zh: '自我要求太高易感壓力。', en: 'High self-bars can spark tension.' } },
      { key: 'saturn', score: 4, lean: { zh: '偏木星', en: '→ Jupiter' }, note: { zh: '清挺端正，偏好深度研究。', en: 'Defined; loves deep inquiry.' }, watch: { zh: '容易鑽牛角尖或過度內省。', en: 'Can over-analyze or brood quietly.' } },
      { key: 'sun', score: 4, lean: { zh: '偏水星', en: '→ Mercury' }, note: { zh: '具備文藝與設計天分。', en: 'Bright artistic sensitivity.' }, watch: { zh: '偶因追求完美而遲遲未發表。', en: 'Perfectionism can delay sharing.' } },
      { key: 'mercury', score: 5, lean: { zh: '偏太陽', en: '→ Sun' }, note: { zh: '表達細膩、思維敏捷。', en: 'Articulate and quick-witted.' }, watch: { zh: '腦袋轉太快有時會顯急躁。', en: 'Fast thoughts can impatience others.' } },
      { key: 'moon', score: 4, lean: { zh: '偏火星', en: '→ Mars' }, note: { zh: '想像力與共情力俱佳。', en: 'Rich imagination and empathy.' }, watch: { zh: '情緒易受環境氣氛影響。', en: 'Mood absorbs surrounding vibes.' } }
    ],
    marsPlain: {
      title: { zh: '敏銳內斂型', en: 'Responsive & Reflective' },
      desc: { zh: '掌心「火星之野」柔和有彈性，反應敏銳、擅長以柔克剛。', en: 'A supple Plain of Mars reflects quick adaptability and thoughtful diplomacy.' },
      watch: { zh: '溫馨提示：對外在噪音敏感，連續社交或高壓討論後宜安排安靜留白時間。', en: 'Gentle Reminder: Carve out quiet resets after intense social or brainstorming blocks.' }
    },
    secondary: [
      { name: { zh: '火星紋', en: 'Line of Mars' }, status: 'subtle', trad: { zh: '內側微現護線，偏向精神韌性支持。', en: 'Light inner line reflects quiet mental resilience.' }, watch: { zh: '體力不比熬夜意志，記得準時收工。', en: 'Don’t let willpower outrun genuine rest.' } },
      { name: { zh: '金星帶', en: 'Girdle of Venus' }, status: 'clear', trad: { zh: '上方見優雅弧紋，主情感張力與審美火花鮮明，對氛圍變化特別敏銳。', en: 'Clear arc highlights vivid emotional intensity and aesthetic spark, with keen radar for room atmosphere.' }, watch: { zh: '替自己預留安靜緩衝時段，別不小心把別人的焦慮一併吸收。', en: 'Build quiet buffer time so you don’t absorb everyone else’s stress.' } },
      { name: { zh: '梭羅門環', en: 'Ring of Solomon' }, status: 'clear', trad: { zh: '食指下環紋清晰，代表強烈好奇心、善解人心與大局觀。', en: 'Distinct ring beneath Jupiter reflects curiosity, empathy, and big-picture perspective.' }, watch: { zh: '看清全局之餘，記得落地完成當天最關鍵的小目標。', en: 'Stay grounded in daily priorities while exploring big ideas.' } },
      { name: { zh: '土星環', en: 'Ring of Saturn' }, status: 'clear', trad: { zh: '中指下微拱弧紋，代表擅長深度分析與獨立反思。', en: 'Arc curving beneath Saturn reflects analytical focus and a reflective, thoughtful style.' }, watch: { zh: '當心完美主義或反覆推敲拖慢收尾進度——先完成 80% 再微調更輕鬆。', en: 'Watch perfectionism and overthinking slowing follow-through—ship a clean draft before refining.' } },
      { name: { zh: '婚姻紋', en: 'Marriage Line' }, status: 'mod', trad: { zh: '線質細長，重視精神默契與獨立空間。', en: 'Fine line values mental kinship and breathing room.' }, watch: { zh: '理想過高時，試著多欣賞對方當下的真誠。', en: 'Appreciate real warmth over idealized perfection.' } },
      { name: { zh: '手頸紋', en: 'Bracelet Lines' }, status: 'clear', trad: { zh: '腕際見 2–3 條細緻橫紋，其中一段帶柔和弧度，象徵日常平衡與資源調度巧思。', en: '2–3 refined horizontal wrist lines with a gentle upward curve echo daily balance and resourceful planning.' }, watch: { zh: '若出現鏈狀或間斷，當成節奏提醒：早點放下螢幕、給雙手與眼睛休息。', en: 'Chained or broken segments are a friendly cue to unplug earlier and rest hands and eyes.' } },
      { name: { zh: '直觀紋', en: 'Intuition Line' }, key: 'intuition', status: 'clear', trad: { zh: '沿掌外側從月丘蜿蜒上望水星丘的弧紋，象徵出色的模式辨識與第一直覺。', en: 'Crescent arc curving along the outer palm from Moon toward Mercury—strong pattern recognition and gut feeling.' }, watch: { zh: '靈感再準，做重要決定前也別忘了用具體事實與數據再核對一次。', en: 'Verify big hunches with concrete facts before committing.' } },
      { name: { zh: '放縱紋', en: 'Routine-Sensitivity Line' }, key: 'indulgence', status: 'subtle', trad: { zh: '月丘下方外側略見微短斜紋，代表對熬夜與螢幕疲勞較有感。', en: 'Light short fragments near lower ulnar base hint at sensitivity to late nights.' }, watch: { zh: '連續加班後記得早點收工降噪。', en: 'Protect early wind-down after intense screen days.' } }
    ],
    markings: [
      { id: 'star', name: { zh: '星形', en: 'Star' }, status: 'present', loc: { zh: '月丘上緣', en: 'Upper Moon Mount' }, desc: { zh: '有趣的轉折與靈感記號：象徵創意火花強、感受容易瞬間放大。', en: 'Playful spark & transition mark: vivid imagination where ideas and feelings flare quickly.' }, watch: { zh: '靈感來得快也容易分心或想太多，重要決策或出門前宜先簡化清單、核對細節。', en: 'Sparks can scatter focus—pause to simplify your list and double-check details before big moves.' } },
      { id: 'island', name: { zh: '島形', en: 'Island' }, status: 'subtle', loc: { zh: '智慧線中段', en: 'Mid Head Line' }, desc: { zh: '提醒特定時期思緒較容易打結或疲憊。', en: 'Gentle cue of occasional mental crowding.' }, watch: { zh: '腦袋轉不動時就暫停半小時，散步比硬想更有效。', en: 'Step away for a short walk instead of forcing focus.' } },
      { id: 'spot', name: { zh: '斑點', en: 'Spot' }, status: 'none', loc: { zh: '掌面清淨', en: 'Clear surface' }, desc: { zh: '無顯著斑點記號。', en: 'No notable spot marking.' }, watch: { zh: '維持清爽環境與作息即可。', en: 'Keep surroundings calm and uncluttered.' } },
      { id: 'cross', name: { zh: '十字形', en: 'Cross' }, status: 'present', loc: { zh: '中指下緣', en: 'Near Saturn Mount' }, desc: { zh: '提醒停頓與溝通的小記號：代表需要獨立空間消化想法。', en: 'Playful pause-and-communicate prompt highlighting a strong need for solo reflection.' }, watch: { zh: '意見不同時別悶在心裡猜測，先停下來把話說清楚能避免不必要的緊張。', en: 'Pause to communicate clearly rather than brooding—it prevents unnecessary tension.' } },
      { id: 'triangle', name: { zh: '三角形', en: 'Triangle' }, status: 'present', loc: { zh: '水星丘旁', en: 'Near Mercury' }, desc: { zh: '擅長整理概念與優雅表達。', en: 'Strong knack for structuring ideas and clear expression.' }, watch: { zh: '講理之餘別忘了順手照顧氣氛與感受。', en: 'Pair crisp logic with gentle warmth in talks.' } },
      { id: 'grille', name: { zh: '格子形', en: 'Grille' }, status: 'subtle', loc: { zh: '月丘偏側', en: 'Moon Mount' }, desc: { zh: '想像與思緒線條交織豐富。', en: 'Layered, lively imagination.' }, watch: { zh: '睡前易胡思亂想，試著把想法寫到紙上清空。', en: 'Brain-dump racing thoughts on paper before bed.' } },
      { id: 'square', name: { zh: '四角形', en: 'Square' }, status: 'none', loc: { zh: '未見顯著位置', en: 'None notable' }, desc: { zh: '未見明顯四角形，作風較偏靈動彈性。', en: 'No notable square—prefers fluid flexibility.' }, watch: { zh: '為重要專案加上簡單備案會更安心。', en: 'Keep a simple backup note for key plans.' } },
      { id: 'circle', name: { zh: '圓環', en: 'Circle' }, status: 'subtle', loc: { zh: '太陽丘附近', en: 'Near Sun Mount' }, desc: { zh: '傳統象徵獨特審美焦點。', en: 'Subtle sign of refined creative focus.' }, watch: { zh: '留意別太執著單一細節而忘了整體進度。', en: 'Zoom out periodically so details don’t stall flow.' } },
      { id: 'trident', name: { zh: '鋒形／三叉', en: 'Trident' }, status: 'present', loc: { zh: '智慧線尾端', en: 'Head Line Tip' }, desc: { zh: '俗稱文思分叉，兼顧分析與敘事美感。', en: 'Classic writer’s fork blending analysis and storytelling.' }, watch: { zh: '避免一次開太多寫作或創意草稿。', en: 'Finish one draft before chasing the next spark.' } }
    ],
    minor: [
      { name: { zh: '財運紋', en: 'Wealth Line' }, status: 'mod', trad: { zh: '細紋清晰少雜亂，宜以知識變現。', en: 'Fine markings favor knowledge-based income.' }, mod: { zh: '擅長用專業技能或內容價值創造回報。', en: 'Expertise drives steady wins.' } },
      { name: { zh: '人緣紋', en: 'Popularity Line' }, status: 'clear', trad: { zh: '氣質親切，易結交志同道合之益友。', en: 'Quiet charm attracts kindred spirits.' }, mod: { zh: '在小圈子與深度對話裡特別受歡迎。', en: 'Shines in thoughtful 1:1 chats.' } },
      { name: { zh: '創作紋', en: 'Creativity Line' }, status: 'clear', trad: { zh: '太陽丘與月丘見清秀斜線。', en: 'Clear aesthetic lines.' }, mod: { zh: '排版、寫作、攝影都很有個人講究。', en: 'Distinct eye for curation and harmony.' } },
      { name: { zh: '健康紋', en: 'Health Line' }, key: 'health', isTransient: true, status: 'subtle', trad: { zh: '屬於「最易生滅之紋」，目前極為淺淡，代表日常步調整體尚稱平穩。', en: 'The palm’s most transient line—currently faint, reflecting a generally calm baseline rhythm.' }, mod: { zh: '思考太多時記得散步放空（非醫療建議）。', en: 'Short outdoor walks reset mental pace (non-medical).' } }
    ],
    special: [
      { key: 'simian', name: { zh: '斷掌', en: 'Simian Line' }, status: 'none', desc: { zh: '線條分工分明，兼具理性與感受力。', en: 'Distinct lines balance logic and empathy.' } },
      { key: 'triple', name: { zh: '川字掌', en: 'Triple-Line Palm' }, status: 'present', desc: { zh: '三線起點獨立，富有主見與探索欲。', en: 'Independent starts symbolize originality.' } },
      { key: 'phoenix', name: { zh: '鳳眼紋', en: 'Phoenix Eye' }, status: 'subtleSp', desc: { zh: '指節微合，直覺敏銳善察氣氛。', en: 'Subtle ring suggests keen intuition.' } }
    ]
  },

  fire: {
    id: 'fire', elKey: 'fire', color: '#B23A2E',
    seal: { zh: '火', en: 'F' },
    title: { zh: '火型手・行動型', en: 'Fire Hand' },
    subtitle: { zh: '熱情果敢・天生的破局點火器', en: 'Dynamic, expressive, and bold' },
    palmPct: 55, fingerPct: 45,
    ratioDesc: { zh: '掌面略長、紋路鮮明，富行動與感染力', en: 'Rectangular lively palm with expressive lines' },
    metrics: { bright: '154', contrast: '51', sat: '41%', ratio: '0.78', edge: '24%' },
    tone: {
      swatch: '#D8A38F',
      label: { zh: '紅潤明麗・動能充沛', en: 'Vibrant Warm Tone' },
      note: { zh: '飽和度較鮮明，呼應熱情直率、即時啟動的行動氣質。', en: 'Richer warmth and contrast mirror buoyant, expressive momentum.' },
      caution: { zh: '色彩偏紅或偏深亦可能是環境燈光偏暖所致；衝勁滿格時別忘了留白降溫、規律睡覺。', en: 'Strong warmth can also come from indoor lighting—balance high drive with cool pauses and good sleep.' }
    },
    quadTri: {
      quad: {
        title: { zh: '方庭', en: 'Quadrangle' },
        status: 'subtle',
        statusLabel: { zh: '中段偏窄・聚焦直衝', en: 'Pinched Middle · Guarded Conviction' },
        desc: { zh: '中段收窄且配合斷掌示範，代表專注度極高、目標明確，但面對複雜變數時容易防備或想一口氣定案。', en: 'Pinched Quadrangle middle (echoing Simian focus) shows intense conviction alongside guarded, fast-closing focus.' },
        watch: { zh: '有時容易非黑即白或太快下定論，多聽一種不同觀點能讓判斷更立體。', en: 'Can slip into all-or-nothing calls—inviting one contrasting view adds balance.' }
      },
      tri: {
        title: { zh: '三角庭', en: 'Great Triangle' },
        status: 'clear',
        statusLabel: { zh: '鮮明銳利', en: 'Sharp & Bold' },
        desc: { zh: '大局平衡指標偏向「高動能與快行動」，能量、思考與出手節奏銜接俐落，擅長搶佔先機。', en: 'Great Triangle balance leans heavily toward energetic motion—linking fast thinking with bold practical action.' },
        watch: { zh: '起步快固然佔優，記得也替專案收尾與細節覆核留好檢查點。', en: 'Fast starts are awesome—build quick checkpoints to nail the finish.' }
      }
    },
    synergy: {
      elem: { zh: '火型掌', en: 'Fire Palm' },
      lines: { zh: '斷掌深紋', en: 'Bold Merged' },
      mounts: { zh: '木星・金星極豐', en: 'Jupiter & Venus' },
      badges: { zh: ['火 × 斷掌專注', '領袖氣場', '熱情破局者'], en: ['Fire × Simian Focus', 'Catalyst Energy', 'Bold Initiator'] },
      trad: { zh: '火形明麗配鮮明主紋與飽滿木星、金星丘，古稱「炎上通明」，開創魄力與感染力俱佳。', en: 'A lively Fire palm with deep lines and prominent Jupiter/Venus mounts creates bold catalyst energy.' },
      mod: { zh: '你天生能把點子變成現在進行式，在變化快的場合特別耀眼。', en: 'You turn sparks into motion fast and thrive in lively environments.' },
      caution: { zh: '短方指節配強勢金星丘時，行動果斷但情感直接；衝動或意見不合時宜留意分寸與溝通語氣，避免無心傷人。', en: 'Strong Venus drive is warm yet blunt—pause briefly when tensions flare so candor stays kind.' },
      keyWatchouts: {
        zh: [
          '起步衝勁極強，但新鮮感退去後後勁易散，常留下一半未收尾的坑。',
          '語氣太直接或反應太快，意見不合時容易無心傷到親近的人。',
          '較容易受氣氛帶動，為了面子、熱情或即時滿足而衝動消費。',
          '明明已經疲憊仍靠意志力硬撐，作息失衡後判斷力明顯下降。'
        ],
        en: [
          'Explosive starts can fade once novelty wears off, leaving half-finished projects behind.',
          'Blunt, fast reactions during friction can unintentionally bruise people you care about.',
          'Spontaneous mood shifts can trigger impulse spending for excitement or quick reward.',
          'Running on sheer willpower masks fatigue until sleep loss dulls your sharp judgment.'
        ]
      }
    },
    innateNote: { zh: '先天潛質（左手）：天生精力充沛、真性情且直覺敏銳，對新挑戰抱持強烈熱情。', en: 'Innate view (Left): Naturally energetic, expressive, and drawn to fresh starts.' },
    acquiredNote: { zh: '後天現況（右手）：近期更懂得把衝勁聚焦在最值得的舞台上，學會預留降溫時間。', en: 'Acquired view (Right): Channeling drive sharply while learning the value of deliberate pauses.' },
    m1Trad: { zh: '掌形明麗，古稱「火形敏達」，主熱情果敢、開創力強。', en: 'Lively palm classically associated with initiative and charismatic spark.' },
    m1Mod: { zh: '天生自帶點燃氣氛的能量，想到好點子就想立刻動手試。', en: 'You bring momentum wherever you go and love testing ideas right away.' },
    m1Caution: { zh: '容易同時開啟太多戰線，適度喊停與排優先序能避免半途燒乾電力。', en: 'Juggling too many fires drains energy—prioritize one bold push at a time.' },
    major: [
      {
        key: 'life', color: '#B23A2E', length: 86, depth: 88, clarity: 82,
        name: { zh: '生命線', en: 'Life Line' },
        origin: { zh: '起勢強勁，迅速向外展開大弧度。', en: 'Launches vigorously around a vibrant Venus mount.' },
        ending: { zh: '尾端勁道十足收向手腕。', en: 'Carries confident strength down toward the wrist.' },
        branches: { zh: '中段見銳利向上枝紋，主動破局感強。', en: 'Upward branches echo bold bursts of initiative.' },
        trad: { zh: '主陽氣充足、行動積極。', en: 'Buoyant energy and bold enthusiasm.' },
        mod: { zh: '熱愛的事能爆發出驚人投入度。', en: 'Contagious momentum when you care deeply.' },
        watch: { zh: '容易硬撐到過勞還覺得自己「沒事」，別忽視身體給的小訊號。', en: 'Watch out for pushing past fatigue before giving yourself proper downtime.' }
      },
      {
        key: 'head', color: '#3E6B5B', length: 72, depth: 78, clarity: 80,
        name: { zh: '智慧線', en: 'Head Line' },
        origin: { zh: '乾脆利落橫切掌面。', en: 'Runs crisply across with decisive momentum.' },
        ending: { zh: '直抵外側（斷掌合流示範），重視效率。', en: 'Reaches firmly across (Simian-style focus).' },
        branches: { zh: '紋深有力，專注力與拍板速度極快。', en: 'Bold stroke highlights fast pattern recognition.' },
        trad: { zh: '反應迅捷、善抓重點。', en: 'Quick instincts and crisp decision-making.' },
        mod: { zh: '不愛拖泥帶水，能迅速推動前進。', en: 'Spots core points fast and keeps things moving.' },
        watch: { zh: '決策太快時偶爾漏看風險細節，大決定不妨給自己 24 小時冷靜期。', en: 'Speed can skip subtle risks—give big calls a 24-hour check-in.' }
      },
      {
        key: 'heart', color: '#C29B52', length: 88, depth: 86, clarity: 80,
        name: { zh: '感情線', en: 'Heart Line' },
        origin: { zh: '起勢高揚明確，情感直接強烈。', en: 'High presence blending warmth with conviction.' },
        ending: { zh: '趨勢指向木星丘，坦率不藏。', en: 'Angles toward Jupiter—open-hearted honesty.' },
        branches: { zh: '線色鮮活，感染力極強。', en: 'Vivid definition draws people in.' },
        trad: { zh: '主熱情直率、愛憎分明。', en: 'Warm passion and lively affection.' },
        mod: { zh: '喜歡直接表達欣賞，相處有趣不悶。', en: 'Expressive warmth makes others feel energized.' },
        watch: { zh: '情緒上來時話容易說得太直，先深呼吸三秒能守住彼此的溫度。', en: 'Spontaneous bluntness can sting—pause three seconds before reacting.' }
      },
      {
        key: 'fate', color: '#8C6D3F', length: 82, depth: 80, clarity: 79,
        name: { zh: '事業線', en: 'Fate Line' },
        origin: { zh: '自掌底偏外側勁起，帶自我開創勢。', en: 'Starts slightly outward—self-made drive.' },
        ending: { zh: '直上掌心高處，與太陽丘呼應。', en: 'Rises high toward the center.' },
        branches: { zh: '見斜向推進支線，在變動中脫穎而出。', en: 'Dynamic offshoots mirror rapid breakthroughs.' },
        trad: { zh: '宜掌握主導權或舞台感強之領域。', en: 'Thrives with initiative and visibility.' },
        mod: { zh: '當領頭羊或推動新局最有成就感。', en: 'Excels leading fresh launches.' },
        watch: { zh: '與慢節奏團隊合作時宜多一點耐心對齊共識。', en: 'Leave extra patience when pacing slower teammates.' }
      }
    ],
    timeline: [
      { stage: { zh: '青年期', en: 'Early Years' }, age: '18–30', career: { zh: '勇於試錯', en: 'Bold Trials' }, rhythm: { zh: '電力滿格', en: 'High Energy' }, social: { zh: '廣結善緣', en: 'Wide Circle' }, desc: { zh: '衝勁最旺，適合勇於上台與嘗試新跑道。', en: 'Full throttle curiosity quickly clarifies where you shine.' }, pitfall: { zh: '衝太快缺乏耐心打底，容易因一時情緒而放棄原本不錯的機會。', en: 'Impatience can cut promising opportunities short before roots catch.' } },
      { stage: { zh: '壯年期', en: 'Prime Years' }, age: '31–50', career: { zh: '開創領航', en: 'Leadership' }, rhythm: { zh: '收放自如', en: 'Pacing' }, social: { zh: '號召凝力', en: 'Rallying' }, desc: { zh: '適合帶隊衝刺或主導轉型專案；控制火候更穩。', en: 'Prime ground for leading launches with smart pacing.' }, pitfall: { zh: '同時點燃太多專案戰線，忽略休息與現金流緩衝。', en: 'Spreading ambition across too many fronts strains energy and reserves.' } },
      { stage: { zh: '成熟期', en: 'Later Years' }, age: '51+', career: { zh: '點石成金', en: 'Catalyst' }, rhythm: { zh: '溫熱從容', en: 'Warm Ease' }, social: { zh: '人氣長青', en: 'Magnetic' }, desc: { zh: '銳氣化為從容魅力，依然鼓舞身邊人。', en: 'Drive matures into magnetic warmth and storytelling.' }, pitfall: { zh: '容易因心態年輕而低估體力負荷，或忍不住插手替後輩做決定。', en: 'High spirit can overshoot pacing—resist stepping in to steer everything.' } }
    ],
    strengths: { zh: ['行動果決點燃氣氛', '直覺敏銳擅應變', '真誠有感染力'], en: ['Decisive momentum', 'Quick instincts', 'Charismatic warmth'] },
    blindspots: { zh: ['衝太快易漏細節', '話太直易擦槍走火', '易開太多戰線'], en: ['Rushes fine details', 'Blunt in the moment', 'Too many fires at once'] },
    guidance: [
      { title: { zh: '事業協作與適合環境', en: 'Work Style & Collaboration Fit' }, trad: { zh: '火性宜明朗開闊，忌一成不變。', en: 'Sparks brightest in lively autonomy.' }, mod: { zh: '適合品牌、業務、創業或活動策劃，配細心夥伴最佳。', en: 'Great in brand, sales, founding, or events with detail-minded partners.' } },
      { title: { zh: '感情與人際溝通模式', en: 'Love & Communication Style' }, trad: { zh: '熱情直率，重即時回應。', en: 'Values vivid honesty and enthusiasm.' }, mod: { zh: '意見不合先停三秒，讓善意先被聽見。', en: 'A brief pause lets your genuine warmth land first.' } },
      { title: { zh: '五行節奏與生活調適參考', en: 'Lifestyle Balance Tips' }, trad: { zh: '火旺宜水濟與留白降溫。', en: 'Balances bright drive with calm pauses.' }, mod: { zh: '每週排一段無手機慢時光，大決定先放 24 小時。', en: 'Schedule weekly screen-free cooldowns and 24h checks on big leaps.' } }
    ],
    mounts: [
      { key: 'venus', score: 5, lean: { zh: '偏木星', en: '→ Jupiter' }, note: { zh: '熱情洋溢、重情重義。', en: 'Vibrant warmth and generosity.' }, watch: { zh: '情感直接，衝動時宜留分寸。', en: 'Watch bluntness when stirred up.' } },
      { key: 'jupiter', score: 5, lean: { zh: '偏太陽', en: '→ Sun' }, note: { zh: '自信進取、有領袖氣場。', en: 'Confident, ambitious, inspiring.' }, watch: { zh: '小心不自覺主導太強。', en: 'Leave space for quieter voices.' } },
      { key: 'saturn', score: 3, lean: { zh: '偏木星', en: '→ Jupiter' }, note: { zh: '做事不喜過度迂迴。', en: 'Prefers action over hesitation.' }, watch: { zh: '耐心不足時易跳過覆核。', en: 'Don’t skip the final double-check.' } },
      { key: 'sun', score: 4, lean: { zh: '偏木星', en: '→ Jupiter' }, note: { zh: '表現慾與舞台感出色。', en: 'Natural flair and presence.' }, watch: { zh: '太在意掌聲時易感波動。', en: 'Stay grounded beyond quick praise.' } },
      { key: 'mercury', score: 4, lean: { zh: '偏太陽', en: '→ Sun' }, note: { zh: '反應快且富說服力。', en: 'Quick, persuasive speaker.' }, watch: { zh: '說話太快容易略過傾聽。', en: 'Slow down to listen fully.' } },
      { key: 'moon', score: 3, lean: { zh: '偏火星', en: '→ Mars' }, note: { zh: '靈感常在行動中湧現。', en: 'Sparks arrive while in motion.' }, watch: { zh: '停下來反而容易覺得焦躁。', en: 'Practice enjoying unscheduled quiet.' } }
    ],
    marsPlain: {
      title: { zh: '飽滿強勁型', en: 'Bold & Dynamic' },
      desc: { zh: '掌心「火星之野」緊實有力，具爆發力與面對挑戰的幹勁。', en: 'A taut, energetic Plain of Mars mirrors high drive and quick courage in challenge.' },
      watch: { zh: '溫馨提示：衝勁強時易與人起摩擦，感覺情緒升溫時先降溫再溝通會更順利。', en: 'Gentle Reminder: High voltage can spark friction—cool down briefly before tackling tense talks.' }
    },
    secondary: [
      { name: { zh: '火星紋', en: 'Line of Mars' }, status: 'clear', trad: { zh: '護衛紋鮮明，行動能量與韌性突出。', en: 'Strong inner guard line mirrors vivid stamina.' }, watch: { zh: '精力充沛也要避免連續熬夜透支。', en: 'Protect sleep even when feeling unstoppable.' } },
      { name: { zh: '金星帶', en: 'Girdle of Venus' }, status: 'clear', trad: { zh: '情感張力與審美感染力俱佳，容易帶動現場氣氛。', en: 'Emotional intensity and aesthetic spark radiate effortlessly in lively rooms.' }, watch: { zh: '高強度互動後記得安排安靜緩衝，別把周遭壓力全扛上身。', en: 'Build quiet buffers after busy days so you don’t absorb others’ stress.' } },
      { name: { zh: '梭羅門環', en: 'Ring of Solomon' }, status: 'subtle', trad: { zh: '具好奇心與大局判斷潛力。', en: 'Hints at curiosity and big-picture instinct.' }, watch: { zh: '做決定前多核對眼前日常優先順序。', en: 'Ground big ideas in daily priorities.' } },
      { name: { zh: '土星環', en: 'Ring of Saturn' }, status: 'none', trad: { zh: '未明顯見土星環，風格偏直接行動派。', en: 'Not prominent; favors direct action over prolonged rumination.' }, watch: { zh: '行動快之餘留 10 秒檢查細節。', en: 'Pause ten seconds to check details before launching.' } },
      { name: { zh: '婚姻紋', en: 'Marriage Line' }, status: 'clear', trad: { zh: '線條深明，投入感情時熱情十足。', en: 'Bold line reflects passionate engagement.' }, watch: { zh: '避免一時衝動把話說滿說絕。', en: 'Keep patience and gentleness during disagreements.' } },
      { name: { zh: '手頸紋', en: 'Bracelet Lines' }, status: 'clear', trad: { zh: '腕際見 2–3 條鮮明橫紋（略帶起伏分支），反映活力十足的調度與生活節奏。', en: '2–3 bold wrist bracelets with lively branching reflect active energy management and resourcefulness.' }, watch: { zh: '若部分轉為鏈狀或斷續，提醒最近行程排太滿，記得固定伸展與補水。', en: 'Chained or broken spots gently flag over-scheduling—pause for water and stretches.' } },
      { name: { zh: '直觀紋', en: 'Intuition Line' }, key: 'intuition', status: 'mod', trad: { zh: '臨場嗅覺靈敏，抓機會快。', en: 'Fast situational hunch in lively rooms.' }, watch: { zh: '衝動下注前先冷靜核對現實條件。', en: 'Verify facts before acting on sudden sparks.' } },
      { name: { zh: '放縱紋', en: 'Routine-Sensitivity Line' }, key: 'indulgence', status: 'clear', trad: { zh: '月丘下方掌根外側見數道短橫／斜紋，代表作息節奏對熬夜、排程過滿及螢幕／咖啡因消耗特別敏感。', en: 'Short horizontal/diagonal fragments near the lower ulnar base below Moon mount—reflects sensitivity to late nights, over-scheduling, and screen or caffeine drain.' }, watch: { zh: '非好壞評判，只是身體的小提醒：試著提前放下手機、替行程留出喘息空白。', en: 'No judgment—just a neutral cue to ease back on late scrolling, caffeine spikes, and jam-packed calendars.' } }
    ],
    markings: [
      { id: 'star', name: { zh: '星形', en: 'Star' }, status: 'present', loc: { zh: '木星丘／土星側', en: 'Jupiter / Saturn' }, desc: { zh: '具強烈號召力與爆發亮點。', en: 'Highlights bold spark and standout visibility.' }, watch: { zh: '光環強烈時更要留心細節與外在變化，做決定或外出前宜多核對。', en: 'High energy benefits from double-checking details before big moves or travel.' } },
      { id: 'island', name: { zh: '島形', en: 'Island' }, status: 'subtle', loc: { zh: '事業線交界', en: 'Fate Line shift' }, desc: { zh: '暗示轉彎期的短期猶豫或分心。', en: 'Echoes temporary friction during fast pivots.' }, watch: { zh: '先收斂戰線，一次解決最關鍵的一件事。', en: 'Trim side quests and nail one priority first.' } },
      { id: 'spot', name: { zh: '斑點', en: 'Spot' }, status: 'subtle', loc: { zh: '火星之野旁', en: 'Near Plain of Mars' }, desc: { zh: '提醒留心一時的焦躁或過熱情緒。', en: 'Gentle cue of occasional impatience or heat.' }, watch: { zh: '感覺火氣上來時先離席喝杯水。', en: 'Take a cool water pause when patience thins.' } },
      { id: 'cross', name: { zh: '十字形', en: 'Cross' }, status: 'none', loc: { zh: '未見顯著位置', en: 'None notable' }, desc: { zh: '未見明顯十字記號，人際互動偏開放。', en: 'No notable cross—social posture reads open.' }, watch: { zh: '熱情之餘也留一點個人充電空間。', en: 'Still protect solo recharge time.' } },
      { id: 'triangle', name: { zh: '三角形', en: 'Triangle' }, status: 'present', loc: { zh: '三角庭', en: 'Great Triangle' }, desc: { zh: '展現果敢決斷與抓重點的能力。', en: 'Sharp decisiveness and clear focus.' }, watch: { zh: '果斷同時別忘保留彈性備案。', en: 'Keep a simple Plan B handy.' } },
      { id: 'grille', name: { zh: '格子形', en: 'Grille' }, status: 'present', loc: { zh: '金星丘', en: 'Venus Mount' }, desc: { zh: '熱情交織的注意記號：感受豐富、同時掛心很多事。', en: 'Playful attention mark: layered warmth and many parallel priorities competing for energy.' }, watch: { zh: '精力容易分散或過載，適度簡化待辦、留出放鬆時段會順很多。', en: 'Simplify scattered focus and schedule steady wind-down breaks to avoid unnecessary tension.' } },
      { id: 'square', name: { zh: '四角形', en: 'Square' }, status: 'none', loc: { zh: '未見顯著位置', en: 'None notable' }, desc: { zh: '行事較少拘泥框架。', en: 'Moves freely outside rigid boxes.' }, watch: { zh: '重要事項記得設下提醒與覆核清單。', en: 'Use a quick checklist for crucial launches.' } },
      { id: 'circle', name: { zh: '圓環', en: 'Circle' }, status: 'none', loc: { zh: '未見顯著位置', en: 'None notable' }, desc: { zh: '無顯著圓環記號。', en: 'No distinct standalone circle.' }, watch: { zh: '持續聚焦長線目標更易見效。', en: 'Sustained focus multiplies your spark.' } },
      { id: 'trident', name: { zh: '鋒形／三叉', en: 'Trident' }, status: 'present', loc: { zh: '太陽丘上緣', en: 'Sun Mount' }, desc: { zh: '傳統寓意表現欲與感染力兼備。', en: 'Expressive presence with vivid impact.' }, watch: { zh: '保持謙遜聆聽，口碑能走得更遠。', en: 'Humility and listening extend your reach.' } }
    ],
    minor: [
      { name: { zh: '財運紋', en: 'Wealth Line' }, status: 'clear', trad: { zh: '紋路鮮明，主流動中生財。', en: 'Pronounced opportunity-spotting lines.' }, mod: { zh: '設自動儲蓄能穩住你的爆發力。', en: 'Automatic savings keep momentum safe.' } },
      { name: { zh: '人緣紋', en: 'Popularity Line' }, status: 'clear', trad: { zh: '社交魅力佳。', en: 'Natural charisma.' }, mod: { zh: '容易破冰帶動氣氛。', en: 'Breaks ice effortlessly.' } },
      { name: { zh: '創作紋', en: 'Creativity Line' }, status: 'mod', trad: { zh: '點子大膽鮮明。', en: 'Bold vivid expression.' }, mod: { zh: '擅長即興發揮與說故事。', en: 'Vivid spontaneous storytelling.' } },
      { name: { zh: '健康紋（波折／分段）', en: 'Health Line (Wavy / Segmented)' }, key: 'health', isTransient: true, status: 'clear', trad: { zh: '《最新圖解手相學》視為「最易生滅之紋」，反映當下節奏而非固定命運。目前呈波浪／分段走向，純屬日常能量節奏提醒。', en: 'Classically called the most transient line—reflects current rhythm, not fixed destiny. Wavy/segmented trace serves purely as a daily energy-pacing cue.' }, mod: { zh: '溫馨提示：近期別讓作息與飲食太不規律，留意壓力累積與過度透支，該早睡就早睡（絕非任何器官或醫療診斷）。', en: 'Gentle Reminder: Watch irregular meals and sleep, notice stress buildup, and avoid burnout (strictly non-medical—never an organ or diagnostic claim).' } }
    ],
    special: [
      { key: 'simian', name: { zh: '斷掌', en: 'Simian Line' }, status: 'present', desc: { zh: '智慧與感情線融合，專注果決。', en: 'Merged line linked to intense focus.' } },
      { key: 'triple', name: { zh: '川字掌', en: 'Triple-Line Palm' }, status: 'none', desc: { zh: '起點緊湊集中，能量易凝聚。', en: 'Unified focus toward shared goals.' } },
      { key: 'phoenix', name: { zh: '鳳眼紋', en: 'Phoenix Eye' }, status: 'subtleSp', desc: { zh: '微現眼形紋理，直覺敏銳。', en: 'Subtle ring hints at sharp timing.' } }
    ]
  },

  // Phase E: metal archetype (newly written copy, same field shape as earth/wood/fire)
  metal: {
    id: 'metal', elKey: 'metal', color: '#7D8590',
    seal: { zh: '金', en: 'M' },
    title: { zh: '金型手・條理型', en: 'Metal Hand' },
    subtitle: { zh: '俐落明快・重秩序與分寸', en: 'Precise, orderly, and composed' },
    palmPct: 56, fingerPct: 44,
    ratioDesc: { zh: '掌面方正、手指整齊俐落，做事講求條理與效率', en: 'Square palm with neat, tidy fingers' },
    metrics: { bright: '158', contrast: '44', sat: '27%', ratio: '0.80', edge: '19%' },
    tone: {
      swatch: '#D9BBA3',
      label: { zh: '清潤明淨・氣色俐落', en: 'Clear & Composed Tone' },
      note: { zh: '明暗分佈均勻，呈現清爽利落的日常能量基調。', en: 'Even brightness suggests a clear, composed baseline energy.' },
      caution: { zh: '光線太硬時掌面容易顯得緊繃；拍照宜用柔和自然光，平日也記得讓肩頸放鬆。', en: 'Harsh light can make the palm look tense; prefer soft daylight and remember to relax your shoulders.' }
    },
    quadTri: {
      quad: {
        title: { zh: '方庭', en: 'Quadrangle' },
        status: 'clear',
        statusLabel: { zh: '中段整齊・條理分明', en: 'Neat Middle · Well-Ordered' },
        desc: { zh: '感情線與智慧線中段間距整齊，象徵思路有條理、待人有分寸，喜歡把事情分門別類處理。', en: 'An even Quadrangle middle reflects an orderly mind and a measured, fair way with people.' },
        watch: { zh: '太講求規矩時，容易對自己與別人都太嚴格，偶爾容許一點彈性會更輕鬆。', en: 'High standards can turn strict; a little flexibility lightens the load for everyone.' }
      },
      tri: {
        title: { zh: '三角庭', en: 'Great Triangle' },
        status: 'clear',
        statusLabel: { zh: '輪廓俐落', en: 'Crisp Outline' },
        desc: { zh: '生命、智慧與事業線圍合俐落，是目標清晰、執行有節奏的指標。', en: 'A crisp Great Triangle points to clear goals and a steady execution rhythm.' },
        watch: { zh: '節奏排得太滿時，記得預留緩衝，免得小變數打亂全盤。', en: 'Leave buffer in tight schedules so small surprises do not cascade.' }
      }
    },
    synergy: {
      elem: { zh: '金型掌', en: 'Metal Palm' },
      lines: { zh: '俐落三線', en: 'Crisp Lines' },
      mounts: { zh: '土星・水星明淨', en: 'Saturn & Mercury' },
      badges: { zh: ['金 × 平直智慧線', '方庭整齊', '條理效率派'], en: ['Metal × Straight Head', 'Neat Quadrangle', 'Orderly Achiever'] },
      trad: { zh: '金形方正配俐落主線，傳統視為明辨是非、行事有章法的格局。', en: 'A square Metal palm with crisp lines is classically linked to clarity and principled follow-through.' },
      mod: { zh: '你的核心優勢是「準」與「穩」。混亂的局面交到你手上，往往很快被整理出頭緒。', en: 'Your signature edge is precision—messy situations quickly gain structure in your hands.' },
      caution: { zh: '追求完美有時會變成挑剔，意見不合時語氣容易偏硬，留意先聽完再回應。', en: 'Perfectionism can sound critical; hearing others out first softens disagreements.' },
      keyWatchouts: {
        zh: [
          '標準訂得太高，容易對自己與夥伴都過分嚴苛，累積不必要的壓力。',
          '不喜歡計畫被打亂，突發變化時反應容易偏僵硬。',
          '表達直接俐落，有時會讓人覺得距離感較重。',
          '習慣把情緒收起處理，久了容易獨自承受疲憊。'
        ],
        en: [
          'Very high standards can strain both you and your partners.',
          'Disrupted plans may trigger rigid reactions instead of quick pivots.',
          'Direct, tidy communication can sometimes feel distant to others.',
          'Keeping feelings private can quietly accumulate fatigue.'
        ]
      }
    },
    innateNote: { zh: '先天潛質（左手）：天生重秩序與分寸，對細節與品質有自然的要求。', en: 'Innate view (Left): Naturally orderly, with an instinct for detail and quality.' },
    acquiredNote: { zh: '後天現況（右手）：近期更懂得在效率與人情之間拿捏，節奏愈來愈成熟。', en: 'Acquired view (Right): Balancing efficiency with warmth more gracefully these days.' },
    m1Trad: { zh: '掌方指齊，紋理明淨，傳統視為思慮清明、行事有章。', en: 'A square palm with tidy fingers reflects clear thinking and methodical action.' },
    m1Mod: { zh: '做事講求方法與效率，喜歡先訂規則再推進。', en: 'You like clear methods: set the rules, then move efficiently.' },
    m1Caution: { zh: '規矩訂得太死時，創意與彈性容易被壓住，適時留一點空白。', en: 'Overly rigid rules can squeeze creativity—leave some breathing room.' },
    major: [
      {
        key: 'life', color: '#B23A2E', length: 80, depth: 78, clarity: 84,
        name: { zh: '生命線', en: 'Life Line' },
        origin: { zh: '起於虎口，與智慧線短暫相連後俐落展開。', en: 'Begins at the web with a brief joint start, then arcs cleanly.' },
        ending: { zh: '尾端收於腕上，弧度規整。', en: 'Ends neatly above the wrist with an even curve.' },
        branches: { zh: '主線清晰，少雜紋干擾。', en: 'Clean main line with few stray branches.' },
        trad: { zh: '地紋明淨，主生活有節奏、適應力佳。', en: 'A clean arc mirrors rhythmic living and good adaptability.' },
        mod: { zh: '作息與步調穩定，恢復力不錯。', en: 'Steady routines support solid recovery.' },
        watch: { zh: '太依賴固定節奏時，旅行或加班容易打亂狀態，預先安排調整期。', en: 'Rigid routines can wobble during travel or overtime—plan transitions.' }
      },
      {
        key: 'head', color: '#3E6B5B', length: 78, depth: 84, clarity: 90,
        name: { zh: '智慧線', en: 'Head Line' },
        origin: { zh: '起自食指下方，走勢平直俐落。', en: 'Starts below the index and runs straight and crisp.' },
        ending: { zh: '止於掌心偏右，收尾乾淨。', en: 'Ends cleanly across the mid-palm.' },
        branches: { zh: '少分叉，專注度高。', en: 'Few forks; highly focused.' },
        trad: { zh: '平直分明，主判斷明快、重邏輯與證據。', en: 'Straight and distinct—quick, evidence-based judgment.' },
        mod: { zh: '擅長分析利弊、快速定案。', en: 'You weigh pros and cons and decide efficiently.' },
        watch: { zh: '太快下結論時，偶爾會忽略別人的感受與未說出口的顧慮。', en: 'Fast conclusions can overlook unspoken concerns.' }
      },
      {
        key: 'heart', color: '#C29B52', length: 70, depth: 72, clarity: 80,
        name: { zh: '感情線', en: 'Heart Line' },
        origin: { zh: '起於小指側掌緣，走勢平穩。', en: 'Originates on the ulnar edge with a steady course.' },
        ending: { zh: '止於食指下方，理性而克制。', en: 'Ends beneath the index—rational and measured.' },
        branches: { zh: '紋理整齊，情緒表達有分寸。', en: 'Tidy texture; measured emotional expression.' },
        trad: { zh: '平直清晰，主重承諾、講道理。', en: 'Even and clear—values commitment and reason.' },
        mod: { zh: '感情表達含蓄但可靠，說到做到。', en: 'Reserved yet dependable in affection.' },
        watch: { zh: '太少把心意說出口，親近的人未必感受得到你的在乎。', en: 'Unspoken care may go unnoticed—say it sometimes.' }
      },
      {
        key: 'fate', color: '#8C6D3F', length: 82, depth: 80, clarity: 86,
        name: { zh: '事業線', en: 'Fate Line' },
        origin: { zh: '自掌底筆直上升，方向感明確。', en: 'Rises straight from the wrist with clear direction.' },
        ending: { zh: '延伸至土星丘下方，收尾俐落。', en: 'Ascends cleanly toward Saturn.' },
        branches: { zh: '與智慧線交匯清晰，以專業與紀律累積。', en: 'Clean crossing; growth through craft and discipline.' },
        trad: { zh: '玉柱紋端正，宜以專業與信譽立足。', en: 'Upright line favors reputation built on craft.' },
        mod: { zh: '適合需要精準與責任感的崗位。', en: 'Thrives where precision and accountability matter.' },
        watch: { zh: '太專注單一路線時，跨界機會容易被你先排除。', en: 'Single-track focus can screen out cross-field chances.' }
      }
    ],
    timeline: [
      { stage: { zh: '青年期', en: 'Early Years' }, age: '18–30', career: { zh: '建立專業', en: 'Skill Building' }, rhythm: { zh: '紀律打底', en: 'Disciplined' }, social: { zh: '重質不重量', en: 'Quality Ties' }, desc: { zh: '重心在累積專業與信譽，基礎打得愈穩，往後愈省力。', en: 'Building craft and credibility early pays compound interest later.' }, pitfall: { zh: '太怕出錯而不敢嘗試，容易錯過探索的窗口。', en: 'Fear of mistakes can narrow early exploration.' } },
      { stage: { zh: '壯年期', en: 'Prime Years' }, age: '31–50', career: { zh: '獨當一面', en: 'Ownership' }, rhythm: { zh: '高效有序', en: 'Efficient' }, social: { zh: '受人信賴', en: 'Trusted' }, desc: { zh: '專業影響力提升，成為團隊裡定錨的人；記得適時授權。', en: 'You become the team anchor—remember to delegate.' }, pitfall: { zh: '事事親力親為，容易把自己排到透支。', en: 'Doing everything yourself risks overload.' } },
      { stage: { zh: '成熟期', en: 'Later Years' }, age: '51+', career: { zh: '傳承經驗', en: 'Mentoring' }, rhythm: { zh: '從容有序', en: 'Composed' }, social: { zh: '知交相伴', en: 'Close Ties' }, desc: { zh: '享受紀律帶來的從容，也樂於把經驗分享給後輩。', en: 'Discipline ripens into ease and generous mentoring.' }, pitfall: { zh: '太習慣自己的方法，偶爾難以接納新工具與新觀念。', en: 'Settled methods can resist new tools and ideas.' } }
    ],
    strengths: { zh: ['條理清晰，執行俐落', '判斷明快，重證據', '守信可靠，品質穩定'], en: ['Orderly, crisp execution', 'Clear evidence-based judgment', 'Reliable, consistent quality'] },
    blindspots: { zh: ['標準太高易挑剔', '不喜歡計畫被打亂', '情緒表達偏含蓄'], en: ['Perfectionism can criticize', 'Dislikes disrupted plans', 'Reserved emotional expression'] },
    guidance: [
      { title: { zh: '事業協作與適合環境', en: 'Work Style & Collaboration Fit' }, trad: { zh: '金氣喜明淨，宜制度清晰、重品質之業。', en: 'Thrives in clear systems that reward quality.' }, mod: { zh: '適合財務、法務、工程、品管或管理崗位，與創意派互補最佳。', en: 'Great in finance, legal, engineering, QA, or management—paired with creative partners.' } },
      { title: { zh: '感情與人際溝通模式', en: 'Love & Communication Style' }, trad: { zh: '重承諾、講道理，細水長流。', en: 'Values commitment and reason over drama.' }, mod: { zh: '偶爾主動表達欣賞與感謝，關係會更溫暖。', en: 'Voicing appreciation now and then warms every bond.' } },
      { title: { zh: '五行節奏與生活調適參考', en: 'Lifestyle Balance Tips' }, trad: { zh: '金堅宜柔，適度伸展與親近自然最能平衡。', en: 'Balances firmness with stretching and fresh air.' }, mod: { zh: '為行程留白，安排散步、音樂或手作等放鬆活動。', en: 'Schedule white space: walks, music, or hands-on hobbies.' } }
    ],
    mounts: [
      { key: 'venus', score: 3, lean: { zh: '偏木星', en: '→ Jupiter' }, note: { zh: '重情而有分寸。', en: 'Warm yet measured.' }, watch: { zh: '太克制有時顯得疏離。', en: 'Restraint can read as distance.' } },
      { key: 'jupiter', score: 3, lean: { zh: '偏土星', en: '→ Saturn' }, note: { zh: '有抱負而不張揚。', en: 'Quiet ambition.' }, watch: { zh: '功勞容易被低調掩蓋。', en: 'Modesty can hide contributions.' } },
      { key: 'saturn', score: 4, lean: { zh: '端正明淨', en: 'Centered' }, note: { zh: '專注自律，耐得住打磨。', en: 'Focused, disciplined, patient.' }, watch: { zh: '易鑽牛角尖或自我要求過高。', en: 'Can ruminate or over-demand of self.' } },
      { key: 'sun', score: 3, lean: { zh: '偏水星', en: '→ Mercury' }, note: { zh: '審美簡潔俐落。', en: 'Clean, minimal taste.' }, watch: { zh: '表達創意時略偏保守。', en: 'May hold back bold flair.' } },
      { key: 'mercury', score: 4, lean: { zh: '偏太陽', en: '→ Sun' }, note: { zh: '溝通精準、反應明快。', en: 'Precise, quick communicator.' }, watch: { zh: '語速太快時容易顯得急。', en: 'Fast delivery can feel rushed.' } },
      { key: 'moon', score: 2, lean: { zh: '內斂平穩', en: 'Understated' }, note: { zh: '想像內斂，重實際。', en: 'Quiet imagination, practical bent.' }, watch: { zh: '壓力大時更需要刻意放空。', en: 'Needs deliberate downtime under stress.' } }
    ],
    marsPlain: {
      title: { zh: '明淨俐落型', en: 'Clear & Composed' },
      desc: { zh: '掌心「火星之野」平整明淨，象徵壓力下仍能保持條理與冷靜。', en: 'An even Plain of Mars mirrors order and calm under pressure.' },
      watch: { zh: '溫馨提示：繃緊太久容易累積疲憊，適時鬆一鬆肩頸、深呼吸幾下。', en: 'Gentle Reminder: Staying braced too long accumulates fatigue—drop your shoulders and breathe.' }
    },
    secondary: [
      { name: { zh: '火星紋', en: 'Line of Mars' }, status: 'subtle', trad: { zh: '生命線內側見淡淡副紋，傳統視為穩固助力之象。', en: 'Faint inner support line, classically linked to steady backing.' }, watch: { zh: '底子好也別長期透支，節奏規律最長久。', en: 'Good reserves still need regular rest.' } },
      { name: { zh: '金星帶', en: 'Girdle of Venus' }, status: 'none', trad: { zh: '未明顯見金星帶，感受力偏理性平穩。', en: 'Not prominent; sensitivity reads calm and rational.' }, watch: { zh: '偶爾讓音樂與藝術走進日常會更平衡。', en: 'Invite music and art in occasionally.' } },
      { name: { zh: '梭羅門環', en: 'Ring of Solomon' }, status: 'clear', trad: { zh: '食指下弧痕清晰，具洞察與領導潛質。', en: 'Clear arc beneath Jupiter hints at insight and leadership.' }, watch: { zh: '看得遠之餘，別忘了照顧眼前細節與人心。', en: 'Pair far sight with care for details and feelings.' } },
      { name: { zh: '土星環', en: 'Ring of Saturn' }, status: 'none', trad: { zh: '未明顯見土星環，行事較少陷入反覆思量。', en: 'Not prominent; less prone to heavy over-analysis.' }, watch: { zh: '維持明快節奏即可。', en: 'Keep your crisp pace.' } },
      { name: { zh: '婚姻紋', en: 'Marriage Line' }, status: 'clear', trad: { zh: '小指下紋理平直，主重視承諾與尊重。', en: 'Even line reflects commitment and mutual respect.' }, watch: { zh: '平淡之中記得偶爾製造小驚喜。', en: 'Small surprises keep steady bonds warm.' } },
      { name: { zh: '手頸紋', en: 'Bracelet Lines' }, status: 'clear', trad: { zh: '腕際橫紋連貫平直，映照日常調度有序。', en: 'Continuous wrist bracelets mirror orderly daily management.' }, watch: { zh: '若紋路偏斷裂，多半是提醒最近節奏偏趕，宜放慢半拍。', en: 'Broken segments nudge you to ease a rushed schedule.' } },
      { name: { zh: '直觀紋', en: 'Intuition Line' }, key: 'intuition', status: 'none', trad: { zh: '未明顯見弧紋，處事偏重證據與邏輯。', en: 'Not prominent; favors evidence and logic.' }, watch: { zh: '偶爾也可以給第一直覺一點參考權重。', en: 'Give first impressions an occasional listen.' } },
      { name: { zh: '放縱紋', en: 'Routine-Sensitivity Line' }, key: 'indulgence', status: 'none', trad: { zh: '未明顯見月丘下緣橫紋。', en: 'Not prominent along the lower ulnar edge.' }, watch: { zh: '維持目前規律的作息即可。', en: 'Keep enjoying your regular routine.' } }
    ],
    markings: [
      { id: 'star', name: { zh: '星形', en: 'Star' }, status: 'none', loc: { zh: '未見顯著位置', en: 'None notable' }, desc: { zh: '未見明顯星紋，氣場偏沉穩俐落。', en: 'No notable star mark—energy reads composed.' }, watch: { zh: '保持俐落步調便是優勢。', en: 'Crisp pacing remains your ally.' } },
      { id: 'island', name: { zh: '島形', en: 'Island' }, status: 'none', loc: { zh: '未見顯著位置', en: 'None notable' }, desc: { zh: '未見明顯島紋，思緒較少打結。', en: 'No notable island—thoughts stay untangled.' }, watch: { zh: '忙碌時仍記得安排休息。', en: 'Still schedule rest when busy.' } },
      { id: 'spot', name: { zh: '斑點', en: 'Spot' }, status: 'none', loc: { zh: '掌面清淨', en: 'Clear surface' }, desc: { zh: '無顯著斑點記號。', en: 'No prominent spot marking noted.' }, watch: { zh: '維持正常作息即可。', en: 'Keep up simple everyday balance.' } },
      { id: 'cross', name: { zh: '十字形', en: 'Cross' }, status: 'subtle', loc: { zh: '方庭邊緣微現', en: 'Edge of Quadrangle' }, desc: { zh: '重視獨立思考與個人空間。', en: 'Values independent thinking and personal space.' }, watch: { zh: '意見不同時，先停一停再溝通會更順。', en: 'Pause before debating differing views.' } },
      { id: 'triangle', name: { zh: '三角形', en: 'Triangle' }, status: 'present', loc: { zh: '掌心三角庭', en: 'Great Triangle' }, desc: { zh: '傳統視作條理分明、擅長統籌之記。', en: 'Classic emblem of structure and coordination.' }, watch: { zh: '別把規則訂得太死，留一點彈性。', en: 'Avoid over-tight rules; keep some flex.' } },
      { id: 'grille', name: { zh: '格子形', en: 'Grille' }, status: 'none', loc: { zh: '未見顯著位置', en: 'None notable' }, desc: { zh: '未見明顯格子紋，心思較為專注。', en: 'No notable grille—focus reads concentrated.' }, watch: { zh: '專注之餘記得抬頭放鬆眼睛。', en: 'Look up and rest your eyes sometimes.' } },
      { id: 'square', name: { zh: '四角形', en: 'Square' }, status: 'present', loc: { zh: '方庭中央', en: 'Center Quad' }, desc: { zh: '正向「護衛・韌性徽章」：計畫臨時轉彎時，具備重新整隊、冷靜應變與彈回節奏的能力。', en: 'Positive “protection & resilience badge”: strong ability to regroup and bounce back when plans shift.' }, watch: { zh: '別因追求萬無一失而拖慢決定。', en: 'Don’t wait for zero risk before acting.' } },
      { id: 'circle', name: { zh: '圓環', en: 'Circle' }, status: 'none', loc: { zh: '未見顯著位置', en: 'None notable' }, desc: { zh: '掌面未見明顯獨立圓環。', en: 'No distinct standalone circle noted.' }, watch: { zh: '偶爾為生活設一個新目標能增添動力。', en: 'A fresh goal can add momentum.' } },
      { id: 'trident', name: { zh: '鋒形／三叉', en: 'Trident' }, status: 'subtle', loc: { zh: '智慧線尾端', en: 'End of Head Line' }, desc: { zh: '尾端微叉，代表邏輯之中兼顧多角度思考。', en: 'Light fork blends logic with multi-angle thinking.' }, watch: { zh: '選項太多時設下截止時間，避免猶豫。', en: 'Set gentle deadlines when options multiply.' } }
    ],
    minor: [
      { name: { zh: '財運紋', en: 'Wealth Line' }, status: 'clear', trad: { zh: '小指下細紋整齊，主正財與規劃累積。', en: 'Neat lines favor earned income and planned saving.' }, mod: { zh: '紀律理財與長線規劃最適合你。', en: 'Disciplined, long-horizon planning suits you.' } },
      { name: { zh: '人緣紋', en: 'Popularity Line' }, status: 'mod', trad: { zh: '月丘旁斜紋平順，易得信任與尊重。', en: 'Smooth angled lines reflect trust and respect.' }, mod: { zh: '可靠度讓人願意長期與你合作。', en: 'Reliability builds lasting collaboration.' } },
      { name: { zh: '創作紋', en: 'Creativity Line' }, status: 'subtle', trad: { zh: '審美偏向簡潔精準。', en: 'Favors clean, precise craft.' }, mod: { zh: '適合把作品打磨到細節到位。', en: 'Polishing details feels rewarding.' } },
      { name: { zh: '健康紋', en: 'Health Line' }, key: 'health', isTransient: true, status: 'mod', trad: { zh: '屬於「最易生滅之紋」，反映當下節奏而非固定命運；目前走勢平穩，屬相對均衡狀態。', en: 'The most transient line on the palm—reflects current pacing rather than fixed destiny. Currently even and balanced.' }, mod: { zh: '保持規律作息與適度伸展即可（非醫療判斷）。', en: 'Keep steady routines and gentle stretches (non-medical).' } }
    ],
    special: [
      { key: 'simian', name: { zh: '斷掌', en: 'Simian Line' }, status: 'none', desc: { zh: '三大主線各自獨立，理性與感受容易維持平衡。', en: 'Distinct major lines balance logic and feeling.' } },
      { key: 'triple', name: { zh: '川字掌', en: 'Triple-Line Palm' }, status: 'present', desc: { zh: '三線起點獨立，富有主見與判斷力。', en: 'Independent starts symbolize strong judgment.' } },
      { key: 'phoenix', name: { zh: '鳳眼紋', en: 'Phoenix Eye' }, status: 'subtleSp', desc: { zh: '拇指節微現環紋，心思細膩敏銳。', en: 'Subtle thumb ring hints at perceptiveness.' } }
    ]
  },

  // Phase E: water archetype (newly written copy, same field shape as earth/wood/fire)
  water: {
    id: 'water', elKey: 'water', color: '#2E5F7A',
    seal: { zh: '水', en: 'Wa' },
    title: { zh: '水型手・柔韌型', en: 'Water Hand' },
    subtitle: { zh: '溫潤靈活・善體察與調和', en: 'Gentle, adaptable, and perceptive' },
    palmPct: 54, fingerPct: 46,
    ratioDesc: { zh: '掌面修長柔潤、手指勻稱，富感受力與彈性', en: 'Elongated, supple palm with even fingers' },
    metrics: { bright: '160', contrast: '40', sat: '30%', ratio: '0.74', edge: '17%' },
    tone: {
      swatch: '#DCBFA8',
      label: { zh: '柔潤清和・氣色溫順', en: 'Soft & Serene Tone' },
      note: { zh: '明暗過渡柔和，呈現溫潤平和的日常能量基調。', en: 'Soft tonal transitions suggest a gentle, even baseline energy.' },
      caution: { zh: '光線偏冷時掌面容易顯得蒼白；拍照宜用柔和自然光，平日記得保暖與休息。', en: 'Cool light can wash the palm out; prefer soft daylight and keep warm and rested.' }
    },
    quadTri: {
      quad: {
        title: { zh: '方庭', en: 'Quadrangle' },
        status: 'clear',
        statusLabel: { zh: '中段寬柔・包容體察', en: 'Wide & Soft · Empathetic' },
        desc: { zh: '感情線與智慧線中段間距寬柔，象徵心胸開闊、善於體察他人感受。', en: 'A wide, soft Quadrangle middle reflects openness and sensitivity to others.' },
        watch: { zh: '太在意別人感受時，容易委屈自己，記得先照顧好自己的需要。', en: 'Caring for everyone else first can sideline your own needs.' }
      },
      tri: {
        title: { zh: '三角庭', en: 'Great Triangle' },
        status: 'clear',
        statusLabel: { zh: '輪廓柔和', en: 'Soft Outline' },
        desc: { zh: '生命、智慧與事業線圍合柔和，是感受、思考與行動彼此調和的指標。', en: 'A soft Great Triangle shows feeling, thinking, and action in gentle balance.' },
        watch: { zh: '方向太多時容易隨波逐流，適時為自己定一個優先次序。', en: 'Too many directions can drift—set your own priorities.' }
      }
    },
    synergy: {
      elem: { zh: '水型掌', en: 'Water Palm' },
      lines: { zh: '柔順三線', en: 'Flowing Lines' },
      mounts: { zh: '月丘・金星柔潤', en: 'Moon & Venus' },
      badges: { zh: ['水 × 柔順感情線', '方庭寬柔', '調和體察派'], en: ['Water × Flowing Heart', 'Soft Quadrangle', 'Gentle Harmonizer'] },
      trad: { zh: '水形修長配柔順主線，傳統視為靈活變通、善於調和的格局。', en: 'An elongated Water palm with flowing lines is classically linked to adaptability and harmony.' },
      mod: { zh: '你的核心優勢是「柔」與「察」。你能讀懂氣氛，在僵局裡找到轉圜的空間。', en: 'Your signature edge is attunement—you read the room and find room to manoeuvre.' },
      caution: { zh: '感受力強有時會變成容易受環境影響，情緒起伏時記得先安頓自己。', en: 'Strong sensitivity can absorb surrounding moods; steady yourself first.' },
      keyWatchouts: {
        zh: [
          '太顧及別人感受，容易把自己的需要放到最後。',
          '選項太多時容易猶豫，遲遲未能定案。',
          '情緒容易受環境與他人影響，起伏較明顯。',
          '不喜歡正面衝突，有時會用迴避代替溝通。'
        ],
        en: [
          'Putting others first can leave your own needs last.',
          'Many options can stall decisions.',
          'Moods readily absorb the surrounding atmosphere.',
          'Avoiding conflict can replace honest conversation.'
        ]
      }
    },
    innateNote: { zh: '先天潛質（左手）：天生感受細膩、想像豐富，對氛圍與人心特別敏銳。', en: 'Innate view (Left): Naturally sensitive and imaginative, attuned to atmosphere and people.' },
    acquiredNote: { zh: '後天現況（右手）：近期更懂得在柔軟與界線之間平衡，處事愈來愈從容。', en: 'Acquired view (Right): Balancing softness with healthy boundaries more gracefully.' },
    m1Trad: { zh: '掌長指勻，紋理柔順，傳統視為靈活通達、善於應變。', en: 'An elongated palm with even fingers reflects flexibility and ease of adaptation.' },
    m1Mod: { zh: '做事講求順勢與調和，擅長在變化中找到出路。', en: 'You work with the current and find paths through change.' },
    m1Caution: { zh: '太順應環境時，自己的目標容易被沖淡，記得守住一條主線。', en: 'Over-adapting can dilute your own goals—keep one main thread.' },
    major: [
      {
        key: 'life', color: '#B23A2E', length: 82, depth: 74, clarity: 80,
        name: { zh: '生命線', en: 'Life Line' },
        origin: { zh: '起於虎口，弧度寬柔地展開。', en: 'Begins at the web and arcs out generously.' },
        ending: { zh: '尾端收於腕上，走向柔順。', en: 'Ends softly above the wrist.' },
        branches: { zh: '中段見細小向上支線，象徵階段性嘗試。', en: 'Fine upward shoots hint at periodic new attempts.' },
        trad: { zh: '地紋寬柔，主適應環境力佳、隨遇而安。', en: 'A broad soft arc mirrors adaptability and ease.' },
        mod: { zh: '生活彈性好，轉換環境時恢復得快。', en: 'You adjust quickly when surroundings change.' },
        watch: { zh: '太隨遇而安時，作息容易被打亂，保留幾個固定錨點。', en: 'Too much flexibility can scatter routines—keep a few anchors.' }
      },
      {
        key: 'head', color: '#3E6B5B', length: 80, depth: 72, clarity: 82,
        name: { zh: '智慧線', en: 'Head Line' },
        origin: { zh: '起自食指下方，略帶弧度下行。', en: 'Starts below the index with a gentle downward curve.' },
        ending: { zh: '止於月丘方向，想像力豐富。', en: 'Slopes toward the Moon mount—rich imagination.' },
        branches: { zh: '尾端微叉，兼顧理性與直覺。', en: 'Light terminal fork blends logic and intuition.' },
        trad: { zh: '微彎下行，主思維靈活、富聯想力。', en: 'A gentle slope reflects flexible, associative thinking.' },
        mod: { zh: '擅長換位思考與創意解題。', en: 'Strong at perspective-taking and creative solutions.' },
        watch: { zh: '想法太多時容易分心，先完成一件再開下一件。', en: 'Many ideas can scatter focus—finish one first.' }
      },
      {
        key: 'heart', color: '#C29B52', length: 84, depth: 80, clarity: 82,
        name: { zh: '感情線', en: 'Heart Line' },
        origin: { zh: '起於小指側掌緣，弧度柔潤。', en: 'Originates on the ulnar edge with a soft curve.' },
        ending: { zh: '止於食指與中指之間，溫情與理性兼備。', en: 'Ends between index and middle—warmth with reason.' },
        branches: { zh: '見細小向上支線，情感表達細膩。', en: 'Fine upward branches; delicate expression.' },
        trad: { zh: '弧度柔潤，主重情、善體諒。', en: 'A soft curve denotes warmth and empathy.' },
        mod: { zh: '習慣用體貼與傾聽維繫關係。', en: 'You nurture bonds through listening and care.' },
        watch: { zh: '太投入別人情緒時，記得為自己留一點空間。', en: 'Leave space for yourself amid others’ feelings.' }
      },
      {
        key: 'fate', color: '#8C6D3F', length: 68, depth: 66, clarity: 74,
        name: { zh: '事業線', en: 'Fate Line' },
        origin: { zh: '自掌心下段緩緩起勢，方向隨經歷成形。', en: 'Rises gradually from the lower palm, shaped by experience.' },
        ending: { zh: '向上延伸至土星丘下方，走向柔和。', en: 'Ascends softly toward Saturn.' },
        branches: { zh: '中段見支線匯入，象徵貴人與合作助力。', en: 'Merging branches hint at helpful collaborations.' },
        trad: { zh: '玉柱紋柔順，宜以人緣與專業並進。', en: 'A supple line favors progress through rapport and craft.' },
        mod: { zh: '適合需要溝通、照顧或創意的崗位。', en: 'Thrives in communication, care, or creative roles.' },
        watch: { zh: '方向感偶爾模糊時，為自己訂一個短期目標。', en: 'Set short-term goals when direction feels foggy.' }
      }
    ],
    timeline: [
      { stage: { zh: '青年期', en: 'Early Years' }, age: '18–30', career: { zh: '探索嘗試', en: 'Exploring' }, rhythm: { zh: '靈活多變', en: 'Flexible' }, social: { zh: '廣結善緣', en: 'Wide Circle' }, desc: { zh: '重心在探索與累積經驗，每次嘗試都擴闊視野。', en: 'Exploration broadens your horizon with every attempt.' }, pitfall: { zh: '興趣太多容易樣樣淺嘗，記得選一兩樣深耕。', en: 'Too many interests can stay shallow—deepen one or two.' } },
      { stage: { zh: '壯年期', en: 'Prime Years' }, age: '31–50', career: { zh: '調和承擔', en: 'Harmonizing' }, rhythm: { zh: '張弛有度', en: 'Balanced' }, social: { zh: '深厚信任', en: 'Deep Trust' }, desc: { zh: '成為團隊裡的潤滑劑與橋樑；記得同時照顧自己。', en: 'You bridge people and ease friction—care for yourself too.' }, pitfall: { zh: '習慣先顧別人，容易把自己排到透支。', en: 'Habitually putting others first risks burnout.' } },
      { stage: { zh: '成熟期', en: 'Later Years' }, age: '51+', career: { zh: '分享智慧', en: 'Sharing Wisdom' }, rhythm: { zh: '從容舒緩', en: 'Unhurried' }, social: { zh: '知交常伴', en: 'Close Ties' }, desc: { zh: '享受人情溫暖與從容節奏，樂於分享人生體會。', en: 'Warm company and an unhurried rhythm suit this stage.' }, pitfall: { zh: '太遷就晚輩安排，偶爾忘了自己的喜好。', en: 'Accommodating family plans can sideline your own joys.' } }
    ],
    strengths: { zh: ['感受細膩，善讀氣氛', '靈活變通，適應力強', '溫和體貼，易得信任'], en: ['Reads atmosphere sensitively', 'Flexible and adaptable', 'Gentle, earns trust'] },
    blindspots: { zh: ['太顧別人忽略自己', '選項多時易猶豫', '情緒易受環境影響'], en: ['Neglects own needs', 'Hesitates among options', 'Mood absorbs surroundings'] },
    guidance: [
      { title: { zh: '事業協作與適合環境', en: 'Work Style & Collaboration Fit' }, trad: { zh: '水氣喜流通，宜重溝通與人情之業。', en: 'Thrives where communication and rapport matter.' }, mod: { zh: '適合教育、輔導、設計、服務或協調崗位，與條理派互補最佳。', en: 'Great in education, counselling, design, service, or coordination—paired with orderly partners.' } },
      { title: { zh: '感情與人際溝通模式', en: 'Love & Communication Style' }, trad: { zh: '重情重義、細水長流。', en: 'Values loyalty and gentle consistency.' }, mod: { zh: '把自己的需要也說出口，關係會更對等長久。', en: 'Voicing your own needs keeps bonds equal and lasting.' } },
      { title: { zh: '五行節奏與生活調適參考', en: 'Lifestyle Balance Tips' }, trad: { zh: '水柔宜定，規律作息與親近自然最能平衡。', en: 'Balances fluidity with routine and nature.' }, mod: { zh: '留白給散步、音樂或泡茶等靜心活動，幫情緒沉澱。', en: 'Save room for walks, music, or tea to let feelings settle.' } }
    ],
    mounts: [
      { key: 'venus', score: 4, lean: { zh: '偏月丘', en: '→ Moon' }, note: { zh: '溫潤重情，講求生活感受。', en: 'Warm; values lived feeling.' }, watch: { zh: '情重時容易操心太多。', en: 'Can over-worry for loved ones.' } },
      { key: 'jupiter', score: 3, lean: { zh: '偏土星', en: '→ Saturn' }, note: { zh: '有理想而不強求。', en: 'Idealistic without forcing.' }, watch: { zh: '太隨和有時會被忽略意見。', en: 'Easygoing ways can mute your voice.' } },
      { key: 'saturn', score: 2, lean: { zh: '內斂柔和', en: 'Understated' }, note: { zh: '不喜拘束，重自由節奏。', en: 'Dislikes rigidity; values free rhythm.' }, watch: { zh: '需要紀律時宜借外在結構幫忙。', en: 'Borrow external structure when discipline is needed.' } },
      { key: 'sun', score: 3, lean: { zh: '偏水星', en: '→ Mercury' }, note: { zh: '審美柔和細膩。', en: 'Soft, delicate taste.' }, watch: { zh: '表達創意時略欠自信。', en: 'May undersell creative work.' } },
      { key: 'mercury', score: 3, lean: { zh: '偏太陽', en: '→ Sun' }, note: { zh: '溝通溫和、善傾聽。', en: 'Gentle communicator, good listener.' }, watch: { zh: '太委婉有時意思傳不到位。', en: 'Over-softening can blur the message.' } },
      { key: 'moon', score: 5, lean: { zh: '偏火星', en: '→ Mars' }, note: { zh: '想像與共情力俱佳。', en: 'Rich imagination and empathy.' }, watch: { zh: '情緒易受環境氣氛影響。', en: 'Mood absorbs surrounding vibes.' } }
    ],
    marsPlain: {
      title: { zh: '柔潤調和型', en: 'Soft & Harmonizing' },
      desc: { zh: '掌心「火星之野」柔潤平整，象徵壓力下善於轉圜、不硬碰硬。', en: 'A supple Plain of Mars mirrors grace under pressure—bending rather than breaking.' },
      watch: { zh: '溫馨提示：一直遷就別人也會累，適時說出自己的界線與需要。', en: 'Gentle Reminder: Constant accommodation tires too—voice your boundaries and needs.' }
    },
    secondary: [
      { name: { zh: '火星紋', en: 'Line of Mars' }, status: 'subtle', trad: { zh: '生命線內側見淡淡副紋，傳統視為助力之象。', en: 'Faint inner support line, classically linked to backing.' }, watch: { zh: '有人支持也別忘了照顧自己。', en: 'Support is lovely; still care for yourself.' } },
      { name: { zh: '金星帶', en: 'Girdle of Venus' }, status: 'clear', trad: { zh: '紋路柔順，代表感受力與審美敏銳。', en: 'Smooth arc suggests keen sensitivity and taste.' }, watch: { zh: '感受太滿時，安排獨處時間沉澱。', en: 'Schedule solo time when feelings overflow.' } },
      { name: { zh: '梭羅門環', en: 'Ring of Solomon' }, status: 'subtle', trad: { zh: '食指下微現弧痕，具好奇心與洞察潛質。', en: 'Subtle arc hints at curiosity and insight.' }, watch: { zh: '眺望遠景之餘別忘落地小事。', en: 'Stay grounded in daily details.' } },
      { name: { zh: '土星環', en: 'Ring of Saturn' }, status: 'none', trad: { zh: '未明顯見土星環，行事較少陷入反覆思量。', en: 'Not prominent; less prone to heavy over-analysis.' }, watch: { zh: '維持柔和節奏即可。', en: 'Keep your gentle pace.' } },
      { name: { zh: '婚姻紋', en: 'Marriage Line' }, status: 'clear', trad: { zh: '小指下紋理柔順，主重視感情與承諾。', en: 'Smooth line reflects heartfelt commitment.' }, watch: { zh: '別因太遷就而忘了自己的喜好。', en: 'Keep your own joys in the picture.' } },
      { name: { zh: '手頸紋', en: 'Bracelet Lines' }, status: 'clear', trad: { zh: '腕際橫紋連貫柔順，映照日常調度靈活。', en: 'Continuous wrist bracelets mirror flexible daily management.' }, watch: { zh: '若紋路偏斷裂，多半是提醒最近節奏偏趕，宜放慢半拍。', en: 'Broken segments nudge you to ease a rushed schedule.' } },
      { name: { zh: '直觀紋', en: 'Intuition Line' }, key: 'intuition', status: 'clear', trad: { zh: '沿掌外側弧紋柔順，象徵出色的模式辨識與第一直覺。', en: 'Crescent arc along the outer palm—strong pattern recognition and gut feeling.' }, watch: { zh: '直覺再準，重要決定前也用事實核對一次。', en: 'Verify big hunches with concrete facts.' } },
      { name: { zh: '放縱紋', en: 'Routine-Sensitivity Line' }, key: 'indulgence', status: 'subtle', trad: { zh: '月丘下方略見微短斜紋，代表對熬夜較敏感。', en: 'Light fragments hint at sensitivity to late nights.' }, watch: { zh: '連續忙碌後記得早點休息。', en: 'Rest early after intense stretches.' } }
    ],
    markings: [
      { id: 'star', name: { zh: '星形', en: 'Star' }, status: 'subtle', loc: { zh: '月丘上緣微現', en: 'Upper Moon Mount' }, desc: { zh: '靈感記號：創意火花與感受容易瞬間放大。', en: 'Spark mark: imagination and feelings flare quickly.' }, watch: { zh: '靈感來得快也容易分心，重要事項先核對細節。', en: 'Sparks can scatter focus—double-check details.' } },
      { id: 'island', name: { zh: '島形', en: 'Island' }, status: 'subtle', loc: { zh: '感情線中段微現', en: 'Mid Heart Line' }, desc: { zh: '提醒特定時期情緒較容易起伏。', en: 'Gentle cue of occasional emotional waves.' }, watch: { zh: '情緒起伏時先休息，不必急著做決定。', en: 'Rest first; decisions can wait out the wave.' } },
      { id: 'spot', name: { zh: '斑點', en: 'Spot' }, status: 'none', loc: { zh: '掌面清淨', en: 'Clear surface' }, desc: { zh: '無顯著斑點記號。', en: 'No prominent spot marking noted.' }, watch: { zh: '維持正常作息即可。', en: 'Keep up simple everyday balance.' } },
      { id: 'cross', name: { zh: '十字形', en: 'Cross' }, status: 'none', loc: { zh: '未見顯著位置', en: 'None notable' }, desc: { zh: '未見明顯十字記號，人際互動偏開放。', en: 'No notable cross—social posture reads open.' }, watch: { zh: '熱情之餘也留一點個人充電空間。', en: 'Protect solo recharge time too.' } },
      { id: 'triangle', name: { zh: '三角形', en: 'Triangle' }, status: 'present', loc: { zh: '掌心三角庭', en: 'Great Triangle' }, desc: { zh: '傳統視作調和感受與理性的記號。', en: 'Classic emblem of feeling and reason in balance.' }, watch: { zh: '別讓猶豫拖慢已經想清楚的決定。', en: 'Do not let hesitation stall clear decisions.' } },
      { id: 'grille', name: { zh: '格子形', en: 'Grille' }, status: 'subtle', loc: { zh: '月丘偏側', en: 'Moon Mount' }, desc: { zh: '想像與思緒線條交織豐富。', en: 'Layered, lively imagination.' }, watch: { zh: '睡前易胡思亂想，試著把想法寫下來清空。', en: 'Brain-dump racing thoughts before bed.' } },
      { id: 'square', name: { zh: '四角形', en: 'Square' }, status: 'present', loc: { zh: '方庭中央', en: 'Center Quad' }, desc: { zh: '正向「護衛・韌性徽章」：計畫臨時轉彎時，具備重新整隊、冷靜應變與彈回節奏的能力。', en: 'Positive “protection & resilience badge”: strong ability to regroup and bounce back when plans shift.' }, watch: { zh: '別因怕變數而遲遲不開始。', en: 'Do not let fear of change delay starting.' } },
      { id: 'circle', name: { zh: '圓環', en: 'Circle' }, status: 'subtle', loc: { zh: '太陽丘附近微現', en: 'Near Sun Mount' }, desc: { zh: '傳統象徵獨特審美焦點。', en: 'Subtle sign of refined creative focus.' }, watch: { zh: '留意別太執著單一細節而忘了整體。', en: 'Zoom out so details do not stall flow.' } },
      { id: 'trident', name: { zh: '鋒形／三叉', en: 'Trident' }, status: 'none', loc: { zh: '未見顯著位置', en: 'None notable' }, desc: { zh: '未見明顯三叉記號，作風偏柔和專注。', en: 'No notable trident—style reads gentle and focused.' }, watch: { zh: '保持柔和專注便是優勢。', en: 'Gentle focus remains your ally.' } }
    ],
    minor: [
      { name: { zh: '財運紋', en: 'Wealth Line' }, status: 'mod', trad: { zh: '小指下細紋柔順，主人緣帶財、細水長流。', en: 'Smooth lines favor rapport-based, steady gains.' }, mod: { zh: '自動儲蓄能幫你把流動收入沉澱下來。', en: 'Automatic savings help income settle.' } },
      { name: { zh: '人緣紋', en: 'Popularity Line' }, status: 'clear', trad: { zh: '月丘旁斜紋柔順，易得喜愛與信任。', en: 'Smooth angled lines reflect warmth and trust.' }, mod: { zh: '親和力讓人願意主動靠近與合作。', en: 'Approachability invites collaboration.' } },
      { name: { zh: '創作紋', en: 'Creativity Line' }, status: 'clear', trad: { zh: '審美細膩，富藝術感受。', en: 'Delicate taste with artistic sensitivity.' }, mod: { zh: '適合把感受轉化成作品與故事。', en: 'Turning feelings into work suits you.' } },
      { name: { zh: '健康紋', en: 'Health Line' }, key: 'health', isTransient: true, status: 'subtle', trad: { zh: '屬於「最易生滅之紋」，反映當下節奏而非固定命運；目前較為淺淡，屬相對平穩狀態。', en: 'The most transient line on the palm—reflects current pacing rather than fixed destiny. Currently faint and calm.' }, mod: { zh: '保持規律作息與適度伸展即可（非醫療判斷）。', en: 'Keep steady routines and gentle stretches (non-medical).' } }
    ],
    special: [
      { key: 'simian', name: { zh: '斷掌', en: 'Simian Line' }, status: 'none', desc: { zh: '三大主線各自獨立，感受與理性容易維持平衡。', en: 'Distinct major lines balance feeling and logic.' } },
      { key: 'triple', name: { zh: '川字掌', en: 'Triple-Line Palm' }, status: 'subtleSp', desc: { zh: '起點略開，暗示具備獨立判斷潛力。', en: 'Slight opening hints at independent thinking.' } },
      { key: 'phoenix', name: { zh: '鳳眼紋', en: 'Phoenix Eye' }, status: 'present', desc: { zh: '拇指節見橢圓環紋，傳統寓意心思細膩。', en: 'Oval ring on thumb joint, linked to perceptiveness.' } }
    ]
  }
};


// =========================================================================
// METRICS-TO-REPORT RULE ENGINE & SAFE VISIBILITY FILTERING
// =========================================================================

// Phase E: five-element classification from real palm proportions.
// Landmarks are MediaPipe-normalized (x,y in 0..1 of image w/h), so x is
// scaled by the photo aspect ratio (metrics.ratioNum = w/h) to make
// distances isotropic. Measurements:
//   palmLen   = wrist (0) -> middle-finger MCP (9)
//   palmWid   = index MCP (5) -> pinky MCP (17)
//   fingerLen = middle finger segment sum 9->10->11->12 (segment sum,
//               not straight 9->12, so a slightly bent finger still
//               measures its true length)
// Ratios: widthRatio = palmWid/palmLen, fingerRatio = fingerLen/palmLen.
// Typical adult hands: widthRatio ~0.70-0.88, fingerRatio ~0.80-0.95.
// Cutoffs (engineering judgment, all five types reachable):
//   long palm   widthRatio <= 0.76 | square palm widthRatio > 0.76
//   long fingers fingerRatio >= 0.87 | shorter fingers < 0.87
//   long + long   -> wood, unless very narrow (widthRatio <= 0.70) AND
//                    strongly warm/high-contrast photo (warmthNum >= 70
//                    or contrastNum >= 65) -> fire (secondary tiebreak
//                    only, at much higher thresholds than the old bug)
//   long + shorter -> water (elongated palm, relatively shorter fingers)
//   square + long  -> metal (square palm, fingers on the longer side)
//   square + shorter -> earth if broadest (widthRatio >= 0.85, thick
//                    square palm), else metal (square, short neat fingers)
// Returns { key, widthRatio, fingerRatio } or null when landmarks are
// missing/invalid/implausible (caller then uses the metrics fallback).
export function classifyPalmShape(landmarks, metrics) {
  if (!Array.isArray(landmarks) || landmarks.length !== 21) return null;
  const aspect = metrics && Number.isFinite(metrics.ratioNum) && metrics.ratioNum > 0
    ? metrics.ratioNum : 1;
  const pt = (i) => {
    const p = landmarks[i];
    if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y)) return null;
    return { x: p.x * aspect, y: p.y };
  };
  const idx = [0, 5, 9, 10, 11, 12, 17];
  const pts = {};
  for (const i of idx) { pts[i] = pt(i); if (!pts[i]) return null; }
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const palmLen = dist(pts[0], pts[9]);
  const palmWid = dist(pts[5], pts[17]);
  const fingerLen = dist(pts[9], pts[10]) + dist(pts[10], pts[11]) + dist(pts[11], pts[12]);
  if (!(palmLen > 0.03)) return null; // degenerate / hand too small in frame
  const widthRatio = palmWid / palmLen;
  const fingerRatio = fingerLen / palmLen;
  if (widthRatio < 0.45 || widthRatio > 1.25 || fingerRatio < 0.45 || fingerRatio > 1.35) {
    return null; // implausible geometry (bad detection) -> fallback
  }
  const EPS = 1e-9; // float tolerance so exact-boundary hands classify as documented
  const longPalm = widthRatio <= 0.76 + EPS;
  const longFingers = fingerRatio >= 0.87 - EPS;
  let key;
  if (longPalm && longFingers) {
    const warm = metrics && (metrics.warmthNum >= 70 || metrics.contrastNum >= 65);
    key = (widthRatio <= 0.70 + EPS && warm) ? 'fire' : 'wood';
  } else if (longPalm) {
    key = 'water';
  } else if (longFingers) {
    key = 'metal';
  } else {
    key = widthRatio >= 0.85 - EPS ? 'earth' : 'metal';
  }
  return { key, widthRatio, fingerRatio };
}

// Fallback when no usable landmarks (detection failed / demo metrics):
// old photo-metrics logic with thresholds raised so normal skin no
// longer auto-triggers fire. Phase E changes vs the old bug:
//   wood: ratioNum < 0.78 && edgeNum >= 21  ->  ratioNum < 0.72 && edgeNum >= 26
//   fire: contrastNum >= 50 || warmthNum >= 52 (either; skin close-ups
//         almost always passed) -> warmthNum >= 78 && contrastNum >= 62
//         (both required; a normal skin-tone close-up, warmth ~55-75 /
//         contrast ~45-60, now lands on earth instead of fire)
// Metal/water are only reachable via landmark proportions; without a
// detected hand there is no honest shape signal to separate them.
function fallbackKeyFromMetrics(metrics) {
  if (metrics.ratioNum < 0.72 && metrics.edgeNum >= 26) return 'wood';
  if (metrics.warmthNum >= 78 && metrics.contrastNum >= 62) return 'fire';
  return 'earth';
}

export function deriveReportFromMetrics(metrics, landmarks = null) {
  const shape = classifyPalmShape(landmarks, metrics);
  const baseKey = shape ? shape.key : fallbackKeyFromMetrics(metrics);

  const report = JSON.parse(JSON.stringify(ARCHETYPES[baseKey]));
  report.metrics = { bright: metrics.bright, contrast: metrics.contrast, sat: metrics.sat, ratio: metrics.ratio, edge: metrics.edge };

  // Dynamic Palm Tone / Lighting Reminder
  report.tone.swatch = metrics.avgHex;
  if (metrics.brightNum < 115) {
    report.tone.label = { zh: '偏暗沉・休息與補光提醒', en: 'Lower Brightness · Rest & Light Cue' };
    report.tone.note = { zh: '相片亮度偏低，呈現沉暗感——當下狀態可能偏倦，亦可能只是拍攝光線偏暗。', en: 'Image brightness reads low and muted—your energy may feel tired, or the lighting may simply be dim.' };
    report.tone.caution = { zh: '建議適度放鬆與調整作息，下次可在柔和自然光下重新拍攝以提升判讀清晰度。', en: 'Consider gentle rest and softer routines, and retake in even daylight for clearer cues.' };
  } else if (metrics.satNum >= 40) {
    report.tone.label = { zh: '偏紅潤鮮明・動能較旺', en: 'Higher Warmth · High-Energy Cue' };
    report.tone.note = { zh: '飽和度較高，顯示畫面暖調鮮明，亦可能受室內黃光影響。', en: 'Higher saturation reflects a vivid warm tone—indoor warm bulbs can also amplify this.' };
    report.tone.caution = { zh: '節奏偏快或忙碌時記得補充水分與留白降溫，保持穩定步調。', en: 'If life feels fast-paced right now, hydrate and carve out calm cooldown breaks.' };
  } else {
    report.tone.label = { zh: '清朗柔和・平衡穩定', en: 'Clear & Balanced Tone' };
    report.tone.note = { zh: '亮度與飽和度落在舒適區間，光影均勻清晰。', en: 'Brightness and saturation sit comfortably in a balanced, even range.' };
    report.tone.caution = { zh: '維持規律作息與適度伸展，有助保持輕鬆穩定的日常狀態。', en: 'Keep steady sleep and brief stretches to maintain easy daily energy.' };
  }

  const depthBoost = Math.max(-10, Math.min(12, Math.round((metrics.contrastNum - 42) * 0.6)));
  const clarityBoost = Math.max(-8, Math.min(10, Math.round((metrics.brightNum - 145) * 0.15)));
  const lenBoost = Math.max(-8, Math.min(8, Math.round((metrics.edgeNum - 18) * 0.5)));

  report.major = report.major.map((line, idx) => ({
    ...line,
    length: Math.max(48, Math.min(96, line.length + lenBoost + (idx === 1 ? 2 : -1))),
    depth: Math.max(48, Math.min(96, line.depth + depthBoost)),
    clarity: Math.max(48, Math.min(96, line.clarity + clarityBoost))
  }));

  if (shape) {
    // Real proportions: palm share of palm+middle-finger length.
    report.palmPct = Math.max(42, Math.min(65,
      Math.round(100 / (1 + shape.fingerRatio))));
  } else {
    const palmShift = Math.max(-5, Math.min(5, Math.round((metrics.ratioNum - 0.8) * 14)));
    report.palmPct = Math.max(45, Math.min(62, report.palmPct + palmShift));
  }
  report.fingerPct = 100 - report.palmPct;

  // For softer/lower-contrast photos, strictly omit marginal secondary lines & markings.
  // Phase E audit: old thresholds (edge<18 || contrast<36) fired on ~57% of
  // typical palm photos (72% warm indoor) and the high-texture branch below
  // (edge>=24 && contrast>=48) on only ~6% (1% warm indoor) — effectively
  // near-unreachable. Thresholds rebalanced so all three bands occur.
  if (metrics.edgeNum < 15 || metrics.contrastNum < 33) {
    report.markings = report.markings.map((m, idx) =>
      (m.status === 'present' && idx % 2 === 1) ? { ...m, status: 'subtle' } : m
    );
    report.secondary = report.secondary.map((sec, idx) =>
      (sec.status === 'clear' && idx > 2) ? { ...sec, status: 'subtle' } : sec
    );
    report.minor = report.minor.map(mn => mn.key === 'health' ? { ...mn, status: 'subtle' } : mn);
  } else if (metrics.edgeNum >= 22 && metrics.contrastNum >= 46) {
    // High texture/contrast photo surfaces the transient Health Line pacing cue
    report.minor = report.minor.map(mn => mn.key === 'health' ? {
      ...mn,
      status: 'clear',
      isTransient: true,
      name: { zh: '健康紋（波折／交錯）', en: 'Health Line (Wavy / Crossing)' },
      trad: { zh: '屬於「最易生滅之紋」，反映當下節奏而非固定命運。相片紋理較明顯時，將其轉化為溫和的精力與作息檢視。', en: 'The most transient line on the palm—reflects current rhythm, not fixed destiny. Higher image texture surfaces this gentle pacing cue.' },
      mod: { zh: '溫馨提示：近期留意三餐與睡眠規律、適度為行程留白以防壓力累積或過勞（非醫療判斷）。', en: 'Gentle Reminder: Watch irregular meals/sleep, pace stress buildup, and protect recharge time (strictly non-medical).' }
    } : mn);
  }

  return report;
}

