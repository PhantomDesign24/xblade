<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>특수 무기 Lv.31-40</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      background: linear-gradient(180deg, #0a0a0f 0%, #111118 50%, #0a0a0f 100%);
      padding: 40px 20px;
      font-family: 'Segoe UI', sans-serif;
    }
    h1 {
      text-align: center;
      color: #f472b6;
      margin-bottom: 10px;
      text-shadow: 0 0 30px rgba(244, 114, 182, 0.6);
      font-size: 2.2em;
    }
    .subtitle { text-align: center; color: #64748b; margin-bottom: 40px; }
    .weapons-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 30px;
      max-width: 1800px;
      margin: 0 auto;
    }
    .weapon-card {
      background: rgba(0,0,0,0.7);
      border-radius: 20px;
      padding: 25px;
      text-align: center;
      border: 2px solid #333;
      transition: all 0.3s;
      min-height: 380px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .weapon-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 50px rgba(0,0,0,0.7);
    }
    .weapon-card.epic { border-color: #a855f7; }
    .weapon-card.legendary { border-color: #f59e0b; box-shadow: 0 0 30px rgba(245, 158, 11, 0.2); }
    
    .level-badge {
      padding: 5px 14px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: bold;
      margin-bottom: 15px;
    }
    .epic .level-badge { background: linear-gradient(135deg, #a855f7, #ec4899); color: white; }
    .legendary .level-badge { background: linear-gradient(135deg, #f59e0b, #fbbf24); color: #1a1a2e; }
    
    .weapon-name { color: #e2e8f0; font-size: 15px; margin-top: auto; font-weight: 600; }
    .weapon-desc { color: #64748b; font-size: 12px; margin-top: 5px; }
    
    /* 애니메이션 */
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
    @keyframes pulse { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }
    @keyframes glow { 0%, 100% { filter: drop-shadow(0 0 5px currentColor); } 50% { filter: drop-shadow(0 0 15px currentColor); } }
    @keyframes flicker { 0%, 100% { opacity: 0.8; } 50% { opacity: 1; } }
    @keyframes rotate { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    @keyframes lightning { 0%, 88%, 100% { opacity: 0; } 90%, 94% { opacity: 1; } }
    @keyframes iceShimmer { 0%, 100% { fill: #67e8f9; } 50% { fill: #ffffff; } }
    @keyframes fireRise { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-30px); opacity: 0; } }
    @keyframes bloodDrip { 0% { transform: translateY(0); } 100% { transform: translateY(20px); opacity: 0; } }
    @keyframes ghostFloat { 0%, 100% { opacity: 0.4; transform: translateY(0); } 50% { opacity: 0.8; transform: translateY(-5px); } }
    @keyframes veinPulse { 0%, 100% { stroke: #7f1d1d; } 50% { stroke: #ef4444; } }
    @keyframes crystalShine { 0%, 100% { opacity: 0.3; } 50% { opacity: 0.9; } }
    @keyframes eyeBlink { 0%, 45%, 55%, 100% { transform: scaleY(1); } 50% { transform: scaleY(0.1); } }
    @keyframes tentacleWave { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
    
    .float { animation: float 3s ease-in-out infinite; }
    .pulse { animation: pulse 1.5s ease-in-out infinite; }
    .flicker { animation: flicker 0.3s ease-in-out infinite; }
    .lightning { animation: lightning 2s ease-in-out infinite; }
    .ice-shimmer { animation: iceShimmer 2s ease-in-out infinite; }
    .fire-rise { animation: fireRise 1s ease-out infinite; }
    .blood-drip { animation: bloodDrip 2s ease-in infinite; }
    .ghost-float { animation: ghostFloat 2s ease-in-out infinite; }
    .vein-pulse { animation: veinPulse 1s ease-in-out infinite; }
    .crystal-shine { animation: crystalShine 1.5s ease-in-out infinite; }
    .eye-blink { animation: eyeBlink 4s ease-in-out infinite; transform-origin: center; }
    .tentacle-wave { animation: tentacleWave 2s ease-in-out infinite; transform-origin: bottom; }
  </style>
</head>
<body>
  <h1>⚔️ 특수 무기 Lv.31-40</h1>
  <p class="subtitle">각각 완전히 다른 컨셉의 유니크 무기들</p>
  
  <div class="weapons-container">
    
    <!-- Lv.31 뼈 대검 (Bone Greatsword) -->
    <div class="weapon-card epic">
      <div class="level-badge">Lv.31</div>
      <svg class="float" width="100" height="300" viewBox="0 0 100 300">
        <defs>
          <linearGradient id="bone31" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#d6d3d1"/>
            <stop offset="50%" style="stop-color:#f5f5f4"/>
            <stop offset="100%" style="stop-color:#a8a29e"/>
          </linearGradient>
        </defs>
        <!-- 뼈 검날 - 척추 형태 -->
        <ellipse cx="50" cy="20" rx="12" ry="15" fill="url(#bone31)" stroke="#78716c" stroke-width="1"/>
        <ellipse cx="50" cy="45" rx="14" ry="12" fill="url(#bone31)" stroke="#78716c" stroke-width="1"/>
        <ellipse cx="50" cy="68" rx="13" ry="11" fill="url(#bone31)" stroke="#78716c" stroke-width="1"/>
        <ellipse cx="50" cy="90" rx="12" ry="10" fill="url(#bone31)" stroke="#78716c" stroke-width="1"/>
        <ellipse cx="50" cy="110" rx="11" ry="9" fill="url(#bone31)" stroke="#78716c" stroke-width="1"/>
        <ellipse cx="50" cy="128" rx="10" ry="8" fill="url(#bone31)" stroke="#78716c" stroke-width="1"/>
        <!-- 갈비뼈 튀어나옴 -->
        <path d="M36,45 Q25,40 20,50 Q28,48 36,50" fill="url(#bone31)" stroke="#78716c" stroke-width="1"/>
        <path d="M64,45 Q75,40 80,50 Q72,48 64,50" fill="url(#bone31)" stroke="#78716c" stroke-width="1"/>
        <path d="M37,90 Q28,85 25,95 Q32,92 37,94" fill="url(#bone31)" stroke="#78716c" stroke-width="1"/>
        <path d="M63,90 Q72,85 75,95 Q68,92 63,94" fill="url(#bone31)" stroke="#78716c" stroke-width="1"/>
        <!-- 해골 가드 -->
        <ellipse cx="50" cy="155" rx="25" ry="22" fill="url(#bone31)" stroke="#78716c" stroke-width="1"/>
        <ellipse cx="40" cy="152" rx="6" ry="8" fill="#1f2937"/>
        <ellipse cx="60" cy="152" rx="6" ry="8" fill="#1f2937"/>
        <path d="M45,165 L50,172 L55,165" fill="#1f2937"/>
        <!-- 눈빛 -->
        <circle cx="40" cy="152" r="2" fill="#ef4444" class="pulse"/>
        <circle cx="60" cy="152" r="2" fill="#ef4444" class="pulse"/>
        <!-- 뼈 손잡이 -->
        <rect x="44" y="178" width="12" height="8" rx="3" fill="url(#bone31)"/>
        <rect x="42" y="188" width="16" height="10" rx="4" fill="url(#bone31)"/>
        <rect x="44" y="200" width="12" height="8" rx="3" fill="url(#bone31)"/>
        <rect x="42" y="210" width="16" height="10" rx="4" fill="url(#bone31)"/>
        <rect x="44" y="222" width="12" height="8" rx="3" fill="url(#bone31)"/>
        <!-- 폼멜 - 작은 해골 -->
        <circle cx="50" cy="245" r="15" fill="url(#bone31)" stroke="#78716c" stroke-width="1"/>
        <circle cx="45" cy="242" r="3" fill="#1f2937"/>
        <circle cx="55" cy="242" r="3" fill="#1f2937"/>
        <ellipse cx="50" cy="252" rx="4" ry="2" fill="#1f2937"/>
      </svg>
      <div class="weapon-name">척추뼈 대검</div>
      <div class="weapon-desc">거인의 척추로 만든 검</div>
    </div>
    
    <!-- Lv.32 살아있는 검 (Living Blade) -->
    <div class="weapon-card epic">
      <div class="level-badge">Lv.32</div>
      <svg class="float" width="100" height="300" viewBox="0 0 100 300">
        <defs>
          <linearGradient id="flesh32" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#fda4af"/>
            <stop offset="50%" style="stop-color:#fb7185"/>
            <stop offset="100%" style="stop-color:#e11d48"/>
          </linearGradient>
          <linearGradient id="meat32" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#be123c"/>
            <stop offset="100%" style="stop-color:#881337"/>
          </linearGradient>
        </defs>
        <!-- 살덩이 검날 -->
        <path d="M50,10 Q65,30 60,80 Q65,120 55,160 L50,165 L45,160 Q35,120 40,80 Q35,30 50,10" fill="url(#flesh32)" stroke="#be123c" stroke-width="2"/>
        <!-- 핏줄 -->
        <path d="M45,30 Q40,60 48,100 Q42,130 48,155" stroke="#881337" stroke-width="2" fill="none" class="vein-pulse"/>
        <path d="M55,25 Q60,50 52,90 Q58,125 52,150" stroke="#9f1239" stroke-width="1.5" fill="none" class="vein-pulse"/>
        <!-- 눈알들 -->
        <ellipse cx="45" cy="50" rx="8" ry="10" fill="#fefce8" stroke="#a8a29e" stroke-width="1"/>
        <circle cx="45" cy="50" r="4" fill="#1e3a8a" class="eye-blink"/>
        <circle cx="44" cy="49" r="1.5" fill="#ffffff"/>
        
        <ellipse cx="55" cy="100" rx="7" ry="9" fill="#fefce8" stroke="#a8a29e" stroke-width="1"/>
        <circle cx="55" cy="100" r="3.5" fill="#166534" class="eye-blink"/>
        <circle cx="54" cy="99" r="1.5" fill="#ffffff"/>
        
        <ellipse cx="48" cy="140" rx="6" ry="7" fill="#fefce8" stroke="#a8a29e" stroke-width="1"/>
        <circle cx="48" cy="140" r="3" fill="#7f1d1d" class="eye-blink"/>
        <circle cx="47" cy="139" r="1" fill="#ffffff"/>
        <!-- 가드 - 이빨 -->
        <path d="M25,168 L35,178 L30,168 L40,180 L38,168 L50,182 L62,168 L60,180 L70,168 L65,178 L75,168" fill="url(#meat32)" stroke="#881337" stroke-width="1"/>
        <!-- 살 손잡이 -->
        <path d="M42,182 Q38,200 42,220 Q38,240 45,260 L55,260 Q62,240 58,220 Q62,200 58,182 Z" fill="url(#flesh32)" stroke="#be123c" stroke-width="1"/>
        <!-- 손잡이 핏줄 -->
        <path d="M48,190 Q45,210 48,230 Q45,250 50,258" stroke="#881337" stroke-width="2" fill="none" class="vein-pulse"/>
        <!-- 피 뚝뚝 -->
        <ellipse cx="35" cy="175" rx="3" ry="5" fill="#dc2626" class="blood-drip"/>
        <ellipse cx="65" cy="178" rx="2" ry="4" fill="#ef4444" class="blood-drip" style="animation-delay: 0.5s"/>
      </svg>
      <div class="weapon-name">살아있는 검</div>
      <div class="weapon-desc">여전히 살아 숨쉬는 무기</div>
    </div>
    
    <!-- Lv.33 크리스탈 소드 -->
    <div class="weapon-card epic">
      <div class="level-badge">Lv.33</div>
      <svg class="float" width="100" height="300" viewBox="0 0 100 300">
        <defs>
          <linearGradient id="crystal33" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#ecfdf5"/>
            <stop offset="30%" style="stop-color:#6ee7b7"/>
            <stop offset="60%" style="stop-color:#10b981"/>
            <stop offset="100%" style="stop-color:#047857"/>
          </linearGradient>
          <filter id="crystalGlow33">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 크리스탈 검날 - 다각형 -->
        <polygon points="50,5 62,25 65,70 60,130 55,170 50,180 45,170 40,130 35,70 38,25" fill="url(#crystal33)" stroke="#047857" stroke-width="1" filter="url(#crystalGlow33)"/>
        <!-- 내부 결정 라인 -->
        <line x1="50" y1="15" x2="50" y2="170" stroke="#ecfdf5" stroke-width="1" opacity="0.6"/>
        <line x1="45" y1="30" x2="42" y2="150" stroke="#a7f3d0" stroke-width="1" opacity="0.5"/>
        <line x1="55" y1="30" x2="58" y2="150" stroke="#a7f3d0" stroke-width="1" opacity="0.5"/>
        <!-- 반짝임 -->
        <polygon points="50,20 53,28 50,36 47,28" fill="#ffffff" class="crystal-shine"/>
        <polygon points="55,60 58,68 55,76 52,68" fill="#ffffff" class="crystal-shine" style="animation-delay:0.3s"/>
        <polygon points="45,100 48,108 45,116 42,108" fill="#ffffff" class="crystal-shine" style="animation-delay:0.6s"/>
        <polygon points="52,140 55,148 52,156 49,148" fill="#ffffff" class="crystal-shine" style="animation-delay:0.9s"/>
        <!-- 크리스탈 가드 -->
        <polygon points="25,185 40,175 50,185 60,175 75,185 60,195 50,188 40,195" fill="url(#crystal33)" stroke="#047857" stroke-width="1"/>
        <!-- 크리스탈 손잡이 -->
        <polygon points="42,195 50,190 58,195 56,240 50,245 44,240" fill="url(#crystal33)" stroke="#047857" stroke-width="1"/>
        <!-- 손잡이 내부 빛 -->
        <line x1="50" y1="198" x2="50" y2="238" stroke="#ecfdf5" stroke-width="2" opacity="0.5" class="crystal-shine"/>
        <!-- 폼멜 크리스탈 -->
        <polygon points="50,248 60,260 50,280 40,260" fill="url(#crystal33)" stroke="#047857" stroke-width="1"/>
        <polygon points="50,255 55,262 50,272 45,262" fill="#ecfdf5" opacity="0.6" class="crystal-shine"/>
      </svg>
      <div class="weapon-name">에메랄드 소드</div>
      <div class="weapon-desc">순수한 에메랄드 결정체</div>
    </div>
    
    <!-- Lv.34 화염 그레이트소드 -->
    <div class="weapon-card epic">
      <div class="level-badge">Lv.34</div>
      <svg width="110" height="300" viewBox="0 0 110 300">
        <defs>
          <linearGradient id="lava34" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#fef3c7"/>
            <stop offset="30%" style="stop-color:#fbbf24"/>
            <stop offset="60%" style="stop-color:#f97316"/>
            <stop offset="100%" style="stop-color:#dc2626"/>
          </linearGradient>
          <linearGradient id="darkSteel34" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#374151"/>
            <stop offset="50%" style="stop-color:#1f2937"/>
            <stop offset="100%" style="stop-color:#111827"/>
          </linearGradient>
          <filter id="fireGlow34">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 불꽃 파티클들 -->
        <circle cx="55" cy="15" r="5" fill="#fbbf24" class="fire-rise"/>
        <circle cx="48" cy="25" r="4" fill="#f97316" class="fire-rise" style="animation-delay:0.2s"/>
        <circle cx="62" cy="20" r="3" fill="#fef3c7" class="fire-rise" style="animation-delay:0.4s"/>
        <circle cx="50" cy="50" r="4" fill="#ef4444" class="fire-rise" style="animation-delay:0.3s"/>
        <circle cx="60" cy="45" r="3" fill="#fbbf24" class="fire-rise" style="animation-delay:0.5s"/>
        <circle cx="52" cy="80" r="4" fill="#f97316" class="fire-rise" style="animation-delay:0.1s"/>
        <!-- 검은 검날 + 용암 균열 -->
        <path d="M55,10 L72,40 L75,100 L72,150 L55,180 L38,150 L35,100 L38,40 Z" fill="url(#darkSteel34)" stroke="#0f172a" stroke-width="2"/>
        <!-- 용암 균열 -->
        <path d="M55,25 L58,50 L52,80 L58,110 L52,140 L55,170" stroke="url(#lava34)" stroke-width="4" fill="none" filter="url(#fireGlow34)" class="flicker"/>
        <path d="M48,40 L45,70 L50,100" stroke="#fbbf24" stroke-width="2" fill="none" class="flicker"/>
        <path d="M62,40 L65,70 L60,100" stroke="#f97316" stroke-width="2" fill="none" class="flicker"/>
        <!-- 가드 - 용 날개 -->
        <path d="M20,185 Q10,170 25,160 Q20,175 35,180 L55,190 L75,180 Q90,175 85,160 Q100,170 90,185 L55,200 Z" fill="url(#darkSteel34)" stroke="#fbbf24" stroke-width="2"/>
        <!-- 가드 중앙 루비 -->
        <circle cx="55" cy="190" r="8" fill="#ef4444" stroke="#991b1b" stroke-width="1"/>
        <circle cx="53" cy="188" r="3" fill="#fecaca" opacity="0.7"/>
        <!-- 어두운 손잡이 -->
        <rect x="46" y="202" width="18" height="55" rx="3" fill="url(#darkSteel34)" stroke="#fbbf24" stroke-width="1"/>
        <!-- 손잡이 용암 라인 -->
        <line x1="55" y1="210" x2="55" y2="250" stroke="#f97316" stroke-width="2" class="flicker"/>
        <!-- 폼멜 -->
        <circle cx="55" cy="268" r="12" fill="url(#darkSteel34)" stroke="#fbbf24" stroke-width="2"/>
        <circle cx="55" cy="268" r="6" fill="#ef4444" class="pulse"/>
      </svg>
      <div class="weapon-name">용암 그레이트소드</div>
      <div class="weapon-desc">🔥 균열에서 용암이 흐름</div>
    </div>
    
    <!-- Lv.35 빙결 크리스탈 블레이드 -->
    <div class="weapon-card epic">
      <div class="level-badge">Lv.35</div>
      <svg width="100" height="300" viewBox="0 0 100 300">
        <defs>
          <linearGradient id="ice35" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#f0f9ff"/>
            <stop offset="30%" style="stop-color:#bae6fd"/>
            <stop offset="60%" style="stop-color:#38bdf8"/>
            <stop offset="100%" style="stop-color:#0284c7"/>
          </linearGradient>
          <filter id="iceGlow35">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 얼음 파편들 떨어짐 -->
        <polygon points="75,30 78,35 75,40 72,35" fill="#e0f2fe" class="crystal-shine"/>
        <polygon points="25,60 28,65 25,70 22,65" fill="#bae6fd" class="crystal-shine" style="animation-delay:0.4s"/>
        <polygon points="78,100 81,105 78,110 75,105" fill="#ffffff" class="crystal-shine" style="animation-delay:0.7s"/>
        <!-- 복잡한 빙결 검날 -->
        <path d="M50,5 L58,15 L65,50 L70,80 L65,120 L60,150 L55,175 L50,180 L45,175 L40,150 L35,120 L30,80 L35,50 L42,15 Z" fill="url(#ice35)" stroke="#0891b2" stroke-width="1" filter="url(#iceGlow35)"/>
        <!-- 얼음 결정 가지 -->
        <path d="M65,50 L80,40 L85,45 L70,55" fill="url(#ice35)" stroke="#0891b2" stroke-width="1"/>
        <path d="M35,50 L20,40 L15,45 L30,55" fill="url(#ice35)" stroke="#0891b2" stroke-width="1"/>
        <path d="M70,80 L88,75 L90,82 L72,85" fill="url(#ice35)" stroke="#0891b2" stroke-width="1"/>
        <path d="M30,80 L12,75 L10,82 L28,85" fill="url(#ice35)" stroke="#0891b2" stroke-width="1"/>
        <!-- 내부 빛 -->
        <path d="M50,20 L52,60 L48,100 L52,140 L50,170" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.6" class="ice-shimmer"/>
        <!-- 눈꽃 가드 -->
        <g transform="translate(50,190)">
          <line x1="0" y1="-15" x2="0" y2="15" stroke="#bae6fd" stroke-width="3"/>
          <line x1="-15" y1="0" x2="15" y2="0" stroke="#bae6fd" stroke-width="3"/>
          <line x1="-10" y1="-10" x2="10" y2="10" stroke="#bae6fd" stroke-width="2"/>
          <line x1="10" y1="-10" x2="-10" y2="10" stroke="#bae6fd" stroke-width="2"/>
          <circle cx="0" cy="0" r="8" fill="#0ea5e9" stroke="#0284c7" stroke-width="1"/>
          <circle cx="-2" cy="-2" r="3" fill="#e0f2fe" opacity="0.8"/>
        </g>
        <!-- 얼음 손잡이 -->
        <path d="M44,205 L50,200 L56,205 L54,255 L50,260 L46,255 Z" fill="url(#ice35)" stroke="#0891b2" stroke-width="1"/>
        <!-- 고드름 폼멜 -->
        <polygon points="50,262 58,275 50,295 42,275" fill="url(#ice35)" stroke="#0891b2" stroke-width="1"/>
        <line x1="50" y1="268" x2="50" y2="288" stroke="#ffffff" stroke-width="2" opacity="0.5" class="ice-shimmer"/>
      </svg>
      <div class="weapon-name">빙결 크리스탈 블레이드</div>
      <div class="weapon-desc">❄️ 영원히 녹지 않는 얼음</div>
    </div>
    
    <!-- Lv.36 번개 카타르 -->
    <div class="weapon-card epic">
      <div class="level-badge">Lv.36</div>
      <svg width="120" height="300" viewBox="0 0 120 300">
        <defs>
          <linearGradient id="lightning36" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#fefce8"/>
            <stop offset="50%" style="stop-color:#fde047"/>
            <stop offset="100%" style="stop-color:#facc15"/>
          </linearGradient>
          <linearGradient id="purple36" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#c4b5fd"/>
            <stop offset="50%" style="stop-color:#a78bfa"/>
            <stop offset="100%" style="stop-color:#7c3aed"/>
          </linearGradient>
          <filter id="electricGlow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 번개 이펙트 - 진짜 번개처럼 -->
        <path d="M60,5 L55,25 L65,30 L50,60 L60,65 L40,100" stroke="#fde047" stroke-width="4" fill="none" filter="url(#electricGlow)" class="lightning"/>
        <path d="M65,80 L55,110 L70,115 L45,150" stroke="#facc15" stroke-width="3" fill="none" filter="url(#electricGlow)" class="lightning" style="animation-delay:0.3s"/>
        <path d="M70,40 L85,60 L75,65 L95,90" stroke="#fef08a" stroke-width="2" fill="none" filter="url(#electricGlow)" class="lightning" style="animation-delay:0.6s"/>
        <!-- 지직거리는 스파크 -->
        <circle cx="50" cy="30" r="3" fill="#fef08a" class="flicker"/>
        <circle cx="70" cy="50" r="2" fill="#facc15" class="flicker"/>
        <circle cx="45" cy="80" r="3" fill="#fde047" class="flicker"/>
        <circle cx="65" cy="120" r="2" fill="#fef08a" class="flicker"/>
        <!-- 보라색 검날 (번개 에너지) -->
        <path d="M60,15 L75,40 L78,90 L72,140 L60,175 L48,140 L42,90 L45,40 Z" fill="url(#purple36)" stroke="#5b21b6" stroke-width="1"/>
        <!-- 내부 에너지 -->
        <path d="M60,30 Q65,60 58,100 Q65,130 60,165" stroke="#fde047" stroke-width="3" fill="none" class="flicker"/>
        <!-- 가드 - 번개 모양 -->
        <path d="M25,180 L40,170 L45,180 L60,165 L75,180 L80,170 L95,180 L75,190 L60,185 L45,190 Z" fill="url(#purple36)" stroke="#5b21b6" stroke-width="1"/>
        <circle cx="60" cy="180" r="6" fill="#facc15" class="flicker"/>
        <!-- 에너지 코어 손잡이 -->
        <rect x="50" y="192" width="20" height="50" rx="5" fill="#2e1065" stroke="#7c3aed" stroke-width="2"/>
        <!-- 내부 번개 -->
        <path d="M60,200 L55,215 L65,220 L55,240" stroke="#fde047" stroke-width="2" fill="none" class="flicker"/>
        <!-- 폼멜 -->
        <polygon points="60,245 72,255 60,275 48,255" fill="url(#purple36)" stroke="#5b21b6" stroke-width="1"/>
        <circle cx="60" cy="260" r="4" fill="#facc15" class="flicker"/>
      </svg>
      <div class="weapon-name">번개 카타르</div>
      <div class="weapon-desc">⚡ 순수한 전격 에너지</div>
    </div>
    
    <!-- Lv.37 촉수 검 -->
    <div class="weapon-card epic">
      <div class="level-badge">Lv.37</div>
      <svg class="float" width="110" height="300" viewBox="0 0 110 300">
        <defs>
          <linearGradient id="tentacle37" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#6b21a8"/>
            <stop offset="50%" style="stop-color:#7e22ce"/>
            <stop offset="100%" style="stop-color:#581c87"/>
          </linearGradient>
          <linearGradient id="slime37" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#a855f7"/>
            <stop offset="100%" style="stop-color:#7e22ce"/>
          </linearGradient>
        </defs>
        <!-- 메인 촉수 검날 -->
        <path d="M55,10 Q70,40 65,80 Q75,120 60,160 Q70,180 55,200 L50,195 Q60,175 52,158 Q65,120 55,80 Q60,40 50,15 Z" fill="url(#tentacle37)" stroke="#4c1d95" stroke-width="2"/>
        <!-- 빨판들 -->
        <ellipse cx="58" cy="40" rx="5" ry="4" fill="#c084fc"/>
        <ellipse cx="62" cy="70" rx="6" ry="5" fill="#d8b4fe"/>
        <ellipse cx="58" cy="100" rx="5" ry="4" fill="#c084fc"/>
        <ellipse cx="63" cy="130" rx="6" ry="5" fill="#d8b4fe"/>
        <ellipse cx="57" cy="160" rx="5" ry="4" fill="#c084fc"/>
        <!-- 작은 촉수들 튀어나옴 -->
        <path d="M68,50 Q85,45 90,55 Q80,52 72,58" fill="url(#slime37)" stroke="#4c1d95" stroke-width="1" class="tentacle-wave"/>
        <path d="M70,90 Q88,88 92,98 Q82,94 74,100" fill="url(#slime37)" stroke="#4c1d95" stroke-width="1" class="tentacle-wave" style="animation-delay:0.3s"/>
        <path d="M66,140 Q82,138 85,148 Q76,145 68,150" fill="url(#slime37)" stroke="#4c1d95" stroke-width="1" class="tentacle-wave" style="animation-delay:0.6s"/>
        <path d="M42,60 Q25,55 20,65 Q30,62 38,68" fill="url(#slime37)" stroke="#4c1d95" stroke-width="1" class="tentacle-wave" style="animation-delay:0.2s"/>
        <path d="M40,110 Q22,108 18,118 Q28,114 38,120" fill="url(#slime37)" stroke="#4c1d95" stroke-width="1" class="tentacle-wave" style="animation-delay:0.5s"/>
        <!-- 눈 -->
        <ellipse cx="52" cy="55" rx="6" ry="8" fill="#fefce8"/>
        <ellipse cx="52" cy="55" rx="3" ry="5" fill="#4c1d95" class="eye-blink"/>
        <circle cx="51" cy="53" r="1.5" fill="#ffffff"/>
        
        <ellipse cx="55" cy="115" rx="7" ry="9" fill="#fefce8"/>
        <ellipse cx="55" cy="115" rx="4" ry="5" fill="#166534" class="eye-blink" style="animation-delay:1s"/>
        <circle cx="54" cy="113" r="2" fill="#ffffff"/>
        <!-- 가드 - 촉수 덩어리 -->
        <ellipse cx="55" cy="205" rx="28" ry="15" fill="url(#tentacle37)" stroke="#4c1d95" stroke-width="2"/>
        <ellipse cx="45" cy="202" rx="4" ry="3" fill="#d8b4fe"/>
        <ellipse cx="65" cy="202" rx="4" ry="3" fill="#c084fc"/>
        <ellipse cx="55" cy="210" rx="5" ry="3" fill="#d8b4fe"/>
        <!-- 촉수 손잡이 -->
        <path d="M48,218 Q42,240 48,265 Q42,280 52,290 L58,290 Q68,280 62,265 Q68,240 62,218 Z" fill="url(#tentacle37)" stroke="#4c1d95" stroke-width="1"/>
        <!-- 손잡이 빨판 -->
        <ellipse cx="52" cy="235" rx="4" ry="3" fill="#c084fc"/>
        <ellipse cx="58" cy="255" rx="4" ry="3" fill="#d8b4fe"/>
        <ellipse cx="52" cy="275" rx="4" ry="3" fill="#c084fc"/>
      </svg>
      <div class="weapon-name">심연의 촉수검</div>
      <div class="weapon-desc">🐙 살아있는 심해 생물</div>
    </div>
    
    <!-- Lv.38 유령 검 -->
    <div class="weapon-card legendary">
      <div class="level-badge">Lv.38</div>
      <svg width="100" height="300" viewBox="0 0 100 300">
        <defs>
          <linearGradient id="ghost38" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#e0e7ff" stop-opacity="0.8"/>
            <stop offset="50%" style="stop-color:#a5b4fc" stop-opacity="0.6"/>
            <stop offset="100%" style="stop-color:#6366f1" stop-opacity="0.4"/>
          </linearGradient>
          <filter id="ghostGlow38">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 유령 에너지 -->
        <ellipse cx="50" cy="100" rx="35" ry="80" fill="#818cf8" opacity="0.1" class="ghost-float"/>
        <!-- 떠다니는 유령 조각들 -->
        <ellipse cx="75" cy="50" rx="8" ry="12" fill="#a5b4fc" opacity="0.3" class="ghost-float"/>
        <ellipse cx="25" cy="80" rx="10" ry="15" fill="#818cf8" opacity="0.25" class="ghost-float" style="animation-delay:0.5s"/>
        <ellipse cx="78" cy="130" rx="7" ry="10" fill="#c7d2fe" opacity="0.3" class="ghost-float" style="animation-delay:1s"/>
        <!-- 반투명 검날 -->
        <path d="M50,10 L62,30 L65,80 L62,130 L55,170 L50,180 L45,170 L38,130 L35,80 L38,30 Z" fill="url(#ghost38)" stroke="#6366f1" stroke-width="1" filter="url(#ghostGlow38)" opacity="0.8"/>
        <!-- 검날 안의 영혼 얼굴들 -->
        <g opacity="0.5" class="ghost-float">
          <circle cx="50" cy="50" r="10" fill="none" stroke="#e0e7ff" stroke-width="1"/>
          <circle cx="46" cy="48" r="2" fill="#e0e7ff"/>
          <circle cx="54" cy="48" r="2" fill="#e0e7ff"/>
          <path d="M46,55 Q50,58 54,55" stroke="#e0e7ff" stroke-width="1" fill="none"/>
        </g>
        <g opacity="0.4" class="ghost-float" style="animation-delay:0.5s">
          <circle cx="48" cy="110" r="8" fill="none" stroke="#c7d2fe" stroke-width="1"/>
          <circle cx="45" cy="108" r="1.5" fill="#c7d2fe"/>
          <circle cx="51" cy="108" r="1.5" fill="#c7d2fe"/>
          <path d="M45,114 Q48,116 51,114" stroke="#c7d2fe" stroke-width="1" fill="none"/>
        </g>
        <!-- 가드 - 유령 형태 -->
        <path d="M20,185 Q15,175 25,170 Q22,180 35,183 L50,190 L65,183 Q78,180 75,170 Q85,175 80,185 Q75,195 50,200 Q25,195 20,185" fill="url(#ghost38)" stroke="#6366f1" stroke-width="1" opacity="0.7"/>
        <!-- 손잡이 - 반투명 -->
        <rect x="42" y="200" width="16" height="55" rx="5" fill="url(#ghost38)" stroke="#6366f1" stroke-width="1" opacity="0.6"/>
        <!-- 영혼 orb -->
        <circle cx="50" cy="225" r="6" fill="#a5b4fc" opacity="0.7" class="ghost-float"/>
        <!-- 폼멜 -->
        <ellipse cx="50" cy="265" rx="12" ry="10" fill="url(#ghost38)" stroke="#6366f1" stroke-width="1" opacity="0.6"/>
        <circle cx="50" cy="265" r="5" fill="#e0e7ff" opacity="0.5" class="ghost-float"/>
      </svg>
      <div class="weapon-name">영혼 포식자</div>
      <div class="weapon-desc">👻 영혼을 가두는 검</div>
    </div>
    
    <!-- Lv.39 드래곤 클레이모어 -->
    <div class="weapon-card legendary">
      <div class="level-badge">Lv.39</div>
      <svg width="120" height="300" viewBox="0 0 120 300">
        <defs>
          <linearGradient id="dragonBlade39" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#1f2937"/>
            <stop offset="50%" style="stop-color:#374151"/>
            <stop offset="100%" style="stop-color:#111827"/>
          </linearGradient>
          <linearGradient id="dragonFire39" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" style="stop-color:#dc2626"/>
            <stop offset="50%" style="stop-color:#f97316"/>
            <stop offset="100%" style="stop-color:#fbbf24"/>
          </linearGradient>
          <filter id="dragonGlow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 용 숨결 이펙트 -->
        <ellipse cx="60" cy="40" rx="25" ry="30" fill="#f97316" opacity="0.15" class="pulse"/>
        <!-- 불꽃 파티클 -->
        <circle cx="55" cy="20" r="4" fill="#fbbf24" class="fire-rise"/>
        <circle cx="65" cy="30" r="3" fill="#f97316" class="fire-rise" style="animation-delay:0.2s"/>
        <circle cx="50" cy="45" r="5" fill="#ef4444" class="fire-rise" style="animation-delay:0.4s"/>
        <circle cx="70" cy="50" r="3" fill="#fbbf24" class="fire-rise" style="animation-delay:0.3s"/>
        <!-- 용 비늘 검날 -->
        <path d="M60,10 L78,40 L82,100 L78,150 L60,190 L42,150 L38,100 L42,40 Z" fill="url(#dragonBlade39)" stroke="#991b1b" stroke-width="2"/>
        <!-- 비늘 패턴 -->
        <path d="M50,40 Q55,45 60,40 Q65,45 70,40" stroke="#4b5563" stroke-width="1" fill="none"/>
        <path d="M48,60 Q55,65 62,60 Q68,65 72,60" stroke="#4b5563" stroke-width="1" fill="none"/>
        <path d="M46,80 Q55,85 64,80 Q70,85 74,80" stroke="#4b5563" stroke-width="1" fill="none"/>
        <path d="M44,100 Q54,105 66,100 Q72,105 76,100" stroke="#4b5563" stroke-width="1" fill="none"/>
        <path d="M46,120 Q55,125 65,120 Q72,125 75,120" stroke="#4b5563" stroke-width="1" fill="none"/>
        <path d="M48,140 Q56,145 64,140 Q70,145 73,140" stroke="#4b5563" stroke-width="1" fill="none"/>
        <!-- 용 기운 (중앙) -->
        <path d="M60,50 L60,170" stroke="url(#dragonFire39)" stroke-width="4" filter="url(#dragonGlow)" class="flicker"/>
        <!-- 가드 - 용 날개 -->
        <path d="M15,195 Q5,180 20,165 Q15,180 35,188 L60,198 L85,188 Q105,180 100,165 Q115,180 105,195 L60,210 Z" fill="#7f1d1d" stroke="#fbbf24" stroke-width="2"/>
        <!-- 용 머리 중앙 -->
        <ellipse cx="60" cy="200" rx="15" ry="12" fill="#991b1b" stroke="#fbbf24" stroke-width="1"/>
        <circle cx="54" cy="197" r="3" fill="#fbbf24"/>
        <circle cx="66" cy="197" r="3" fill="#fbbf24"/>
        <circle cx="54" cy="197" r="1.5" fill="#1f2937"/>
        <circle cx="66" cy="197" r="1.5" fill="#1f2937"/>
        <path d="M55,205 L60,210 L65,205" fill="#1f2937"/>
        <!-- 손잡이 - 용 가죽 -->
        <rect x="50" y="212" width="20" height="50" rx="3" fill="#7f1d1d" stroke="#fbbf24" stroke-width="1"/>
        <!-- 비늘 텍스처 -->
        <path d="M52,225 Q60,228 68,225" stroke="#991b1b" stroke-width="2" fill="none"/>
        <path d="M52,240 Q60,243 68,240" stroke="#991b1b" stroke-width="2" fill="none"/>
        <path d="M52,255 Q60,258 68,255" stroke="#991b1b" stroke-width="2" fill="none"/>
        <!-- 폼멜 - 드래곤 꼬리 -->
        <path d="M50,262 L60,268 L70,262 L65,280 L60,295 L55,280 Z" fill="#991b1b" stroke="#fbbf24" stroke-width="1"/>
        <circle cx="60" cy="278" r="4" fill="#ef4444" class="pulse"/>
      </svg>
      <div class="weapon-name">드래곤 클레이모어</div>
      <div class="weapon-desc">🐉 드래곤의 뼈와 비늘</div>
    </div>
    
    <!-- Lv.40 성검 엑스칼리버 -->
    <div class="weapon-card legendary">
      <div class="level-badge">Lv.40</div>
      <svg width="120" height="300" viewBox="0 0 120 300">
        <defs>
          <linearGradient id="holy40" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#fefce8"/>
            <stop offset="30%" style="stop-color:#ffffff"/>
            <stop offset="70%" style="stop-color:#fef9c3"/>
            <stop offset="100%" style="stop-color:#fde047"/>
          </linearGradient>
          <linearGradient id="gold40" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#fbbf24"/>
            <stop offset="50%" style="stop-color:#fcd34d"/>
            <stop offset="100%" style="stop-color:#b45309"/>
          </linearGradient>
          <filter id="holyGlow">
            <feGaussianBlur stdDeviation="6" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 신성한 오라 -->
        <ellipse cx="60" cy="100" rx="45" ry="90" fill="#fef08a" opacity="0.1" class="pulse"/>
        <!-- 빛줄기들 -->
        <line x1="60" y1="10" x2="60" y2="-20" stroke="#fef9c3" stroke-width="3" opacity="0.7" class="crystal-shine"/>
        <line x1="80" y1="30" x2="100" y2="10" stroke="#fef08a" stroke-width="2" opacity="0.6" class="crystal-shine" style="animation-delay:0.2s"/>
        <line x1="40" y1="30" x2="20" y2="10" stroke="#fef08a" stroke-width="2" opacity="0.6" class="crystal-shine" style="animation-delay:0.4s"/>
        <line x1="90" y1="80" x2="115" y2="70" stroke="#fef9c3" stroke-width="2" opacity="0.5" class="crystal-shine" style="animation-delay:0.3s"/>
        <line x1="30" y1="80" x2="5" y2="70" stroke="#fef9c3" stroke-width="2" opacity="0.5" class="crystal-shine" style="animation-delay:0.5s"/>
        <!-- 신성 검날 -->
        <path d="M60,5 L78,35 L82,100 L78,155 L60,195 L42,155 L38,100 L42,35 Z" fill="url(#holy40)" stroke="#b45309" stroke-width="1" filter="url(#holyGlow)"/>
        <!-- 검날 하이라이트 -->
        <path d="M52,25 L50,95 L52,160" stroke="#ffffff" stroke-width="4" fill="none" opacity="0.7" class="crystal-shine"/>
        <!-- 신성 문양 -->
        <g transform="translate(60,70)">
          <circle r="15" fill="none" stroke="#fbbf24" stroke-width="1.5" opacity="0.8"/>
          <line x1="0" y1="-12" x2="0" y2="12" stroke="#fbbf24" stroke-width="2"/>
          <line x1="-12" y1="0" x2="12" y2="0" stroke="#fbbf24" stroke-width="2"/>
        </g>
        <g transform="translate(60,130)">
          <polygon points="0,-10 3,-3 10,-3 5,2 7,10 0,5 -7,10 -5,2 -10,-3 -3,-3" fill="#fbbf24" opacity="0.8" class="pulse"/>
        </g>
        <!-- 화려한 가드 - 천사 날개 -->
        <path d="M10,200 Q0,185 15,170 Q10,185 30,192 L60,205 L90,192 Q110,185 105,170 Q120,185 110,200 Q95,215 60,220 Q25,215 10,200" fill="url(#gold40)" stroke="#92400e" stroke-width="2"/>
        <!-- 날개 깃털 디테일 -->
        <path d="M25,190 Q20,185 28,182" stroke="#fcd34d" stroke-width="1" fill="none"/>
        <path d="M95,190 Q100,185 92,182" stroke="#fcd34d" stroke-width="1" fill="none"/>
        <!-- 중앙 큰 다이아몬드 -->
        <polygon points="60,195 72,208 60,225 48,208" fill="#ffffff" stroke="#fbbf24" stroke-width="2"/>
        <polygon points="60,200 66,208 60,218 54,208" fill="#fef9c3" opacity="0.8" class="crystal-shine"/>
        <!-- 좌우 루비 사파이어 -->
        <circle cx="35" cy="202" r="6" fill="#ef4444" stroke="#991b1b" stroke-width="1"/>
        <circle cx="33" cy="200" r="2" fill="#fecaca" opacity="0.7"/>
        <circle cx="85" cy="202" r="6" fill="#3b82f6" stroke="#1e40af" stroke-width="1"/>
        <circle cx="83" cy="200" r="2" fill="#bfdbfe" opacity="0.7"/>
        <!-- 성스러운 손잡이 -->
        <rect x="48" y="225" width="24" height="45" rx="4" fill="url(#gold40)" stroke="#92400e" stroke-width="1"/>
        <!-- 손잡이 십자가 문양 -->
        <line x1="60" y1="232" x2="60" y2="262" stroke="#fefce8" stroke-width="3"/>
        <line x1="52" y1="247" x2="68" y2="247" stroke="#fefce8" stroke-width="3"/>
        <!-- 폼멜 - 성배 -->
        <path d="M48,270 L42,285 L50,295 L60,300 L70,295 L78,285 L72,270 Z" fill="url(#gold40)" stroke="#92400e" stroke-width="1"/>
        <ellipse cx="60" cy="283" rx="8" ry="6" fill="#fefce8" opacity="0.5"/>
        <circle cx="60" cy="288" r="4" fill="#ffffff" class="pulse"/>
      </svg>
      <div class="weapon-name">⭐ 성검 엑스칼리버 ⭐</div>
      <div class="weapon-desc">👑 전설의 성스러운 검</div>
    </div>
    
  </div>
  
  <div class="changes">
    <h3>📋 각 무기별 고유 컨셉</h3>
    <ul>
      <li><span>Lv.31:</span> 🦴 척추뼈 대검 - 거인의 척추와 갈비뼈, 해골 가드</li>
      <li><span>Lv.32:</span> 👁️ 살아있는 검 - 눈알들, 핏줄, 이빨 가드</li>
      <li><span>Lv.33:</span> 💎 에메랄드 소드 - 크리스탈 검날, 다각형 형태</li>
      <li><span>Lv.34:</span> 🌋 용암 그레이트소드 - 검은 검날에 용암 균열</li>
      <li><span>Lv.35:</span> ❄️ 빙결 크리스탈 - 얼음 가지 돋은 검, 눈꽃 가드</li>
      <li><span>Lv.36:</span> ⚡ 번개 카타르 - 진짜 번개 이펙트, 보라 에너지</li>
      <li><span>Lv.37:</span> 🐙 심연의 촉수검 - 촉수, 빨판, 눈알</li>
      <li><span>Lv.38:</span> 👻 영혼 포식자 - 반투명, 영혼 얼굴들 (전설)</li>
      <li><span>Lv.39:</span> 🐉 드래곤 클레이모어 - 비늘 패턴, 용 날개 가드</li>
      <li><span>Lv.40:</span> 👑 성검 엑스칼리버 - 빛줄기, 천사 날개, 성스러운 문양</li>
    </ul>
  </div>
</body>
</html>