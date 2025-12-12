<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>궁극의 무기 Lv.51-60</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      background: linear-gradient(180deg, #030305 0%, #0a0510 50%, #030305 100%);
      padding: 40px 20px;
      font-family: 'Segoe UI', sans-serif;
    }
    h1 {
      text-align: center;
      color: #f472b6;
      margin-bottom: 10px;
      text-shadow: 0 0 50px rgba(244, 114, 182, 0.8), 0 0 100px rgba(244, 114, 182, 0.4);
      font-size: 2.6em;
    }
    .subtitle { text-align: center; color: #64748b; margin-bottom: 40px; font-size: 1.1em; }
    .weapons-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 35px;
      max-width: 2000px;
      margin: 0 auto;
    }
    .weapon-card {
      background: rgba(5,5,10,0.9);
      border-radius: 28px;
      padding: 30px;
      text-align: center;
      border: 3px solid;
      transition: all 0.4s;
      min-height: 420px;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      overflow: hidden;
    }
    .weapon-card::before {
      content: '';
      position: absolute;
      top: -100%;
      left: -100%;
      width: 300%;
      height: 300%;
      background: conic-gradient(from 0deg, transparent, rgba(255,255,255,0.03), transparent 30%);
      animation: cardRotate 8s linear infinite;
    }
    @keyframes cardRotate {
      100% { transform: rotate(360deg); }
    }
    .weapon-card:hover {
      transform: translateY(-12px) scale(1.03);
      box-shadow: 0 30px 80px rgba(0,0,0,0.9);
    }
    .weapon-card.mythic { 
      border-color: #ec4899;
      box-shadow: 0 0 60px rgba(236, 72, 153, 0.3), inset 0 0 30px rgba(236, 72, 153, 0.05);
    }
    .weapon-card.ultimate { 
      border-color: #fbbf24;
      box-shadow: 0 0 80px rgba(251, 191, 36, 0.4), inset 0 0 40px rgba(251, 191, 36, 0.08);
      background: linear-gradient(180deg, rgba(251,191,36,0.1) 0%, rgba(5,5,10,0.95) 100%);
    }
    
    .level-badge {
      padding: 7px 18px;
      border-radius: 25px;
      font-size: 15px;
      font-weight: bold;
      margin-bottom: 18px;
      position: relative;
      z-index: 1;
    }
    .mythic .level-badge { background: linear-gradient(135deg, #ec4899, #f472b6, #ec4899); color: white; }
    .ultimate .level-badge { 
      background: linear-gradient(135deg, #f59e0b, #fbbf24, #f59e0b); 
      color: #1a1a2e;
      box-shadow: 0 0 20px rgba(251,191,36,0.5);
    }
    
    .weapon-name { 
      color: #f1f5f9; 
      font-size: 17px; 
      margin-top: auto; 
      font-weight: 700;
      position: relative;
      z-index: 1;
    }
    .weapon-desc { 
      color: #94a3b8; 
      font-size: 12px; 
      margin-top: 6px;
      position: relative;
      z-index: 1;
    }
    
    /* 애니메이션 */
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
    @keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
    @keyframes rotate { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    @keyframes rotateReverse { 0% { transform: rotate(360deg); } 100% { transform: rotate(0deg); } }
    @keyframes glow { 0%, 100% { filter: drop-shadow(0 0 5px currentColor); } 50% { filter: drop-shadow(0 0 25px currentColor); } }
    @keyframes rainbow { 
      0% { filter: hue-rotate(0deg); } 
      100% { filter: hue-rotate(360deg); } 
    }
    @keyframes portalSpin { 0% { transform: rotate(0deg) scale(1); } 50% { transform: rotate(180deg) scale(1.1); } 100% { transform: rotate(360deg) scale(1); } }
    @keyframes timeWarp { 
      0%, 100% { transform: skewX(0deg); } 
      25% { transform: skewX(3deg); } 
      75% { transform: skewX(-3deg); } 
    }
    @keyframes shatter { 
      0%, 100% { transform: translate(0,0); } 
      25% { transform: translate(2px, -2px); } 
      75% { transform: translate(-2px, 2px); } 
    }
    @keyframes phoenixFlame { 
      0%, 100% { transform: scaleY(1) translateY(0); opacity: 0.8; } 
      50% { transform: scaleY(1.3) translateY(-5px); opacity: 1; } 
    }
    @keyframes scaleWave {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    @keyframes voidPulse {
      0%, 100% { r: 8; opacity: 0.8; }
      50% { r: 12; opacity: 0.4; }
    }
    @keyframes snakeSlither {
      0%, 100% { d: path('M30,50 Q50,30 70,50 Q90,70 70,90 Q50,110 30,90 Q10,70 30,50'); }
      50% { d: path('M30,50 Q50,40 70,50 Q90,60 70,90 Q50,120 30,90 Q10,60 30,50'); }
    }
    @keyframes chaosFlicker {
      0%, 100% { opacity: 1; }
      10% { opacity: 0.3; }
      20% { opacity: 0.8; }
      30% { opacity: 0.2; }
      40% { opacity: 0.9; }
      50% { opacity: 0.4; }
      60% { opacity: 1; }
      70% { opacity: 0.5; }
      80% { opacity: 0.9; }
      90% { opacity: 0.3; }
    }
    @keyframes cosmicPulse {
      0%, 100% { transform: scale(1); filter: brightness(1); }
      50% { transform: scale(1.08); filter: brightness(1.3); }
    }
    @keyframes starBurst {
      0% { transform: scale(0) rotate(0deg); opacity: 1; }
      100% { transform: scale(2) rotate(180deg); opacity: 0; }
    }
    @keyframes infinityFlow {
      0% { stroke-dashoffset: 0; }
      100% { stroke-dashoffset: 100; }
    }
    @keyframes hourglass {
      0%, 100% { transform: rotate(0deg); }
      50% { transform: rotate(180deg); }
    }
    
    .float { animation: float 3s ease-in-out infinite; }
    .pulse { animation: pulse 1.5s ease-in-out infinite; }
    .rotate { animation: rotate 10s linear infinite; }
    .rotate-reverse { animation: rotateReverse 8s linear infinite; }
    .rotate-slow { animation: rotate 20s linear infinite; }
    .rotate-fast { animation: rotate 4s linear infinite; }
    .rainbow { animation: rainbow 5s linear infinite; }
    .portal-spin { animation: portalSpin 6s ease-in-out infinite; }
    .time-warp { animation: timeWarp 2s ease-in-out infinite; }
    .shatter { animation: shatter 0.3s ease-in-out infinite; }
    .phoenix-flame { animation: phoenixFlame 1s ease-in-out infinite; }
    .scale-wave { animation: scaleWave 2s ease-in-out infinite; }
    .void-pulse { animation: voidPulse 2s ease-in-out infinite; }
    .chaos-flicker { animation: chaosFlicker 2s ease-in-out infinite; }
    .cosmic-pulse { animation: cosmicPulse 3s ease-in-out infinite; }
    .hourglass-flip { animation: hourglass 4s ease-in-out infinite; }
  </style>
</head>
<body>
  <h1>⚔️ 궁극의 무기 Lv.51-60 ⚔️</h1>
  <p class="subtitle">신화를 넘어 궁극으로 - 세계의 끝에서 발견한 검들</p>
  
  <div class="weapons-container">
    
    <!-- Lv.51 시간의 검 (Chrono Blade) -->
    <div class="weapon-card mythic">
      <div class="level-badge">Lv.51</div>
      <svg width="130" height="340" viewBox="0 0 130 340">
        <defs>
          <linearGradient id="time51" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#fef3c7"/>
            <stop offset="30%" style="stop-color:#fcd34d"/>
            <stop offset="70%" style="stop-color:#a855f7"/>
            <stop offset="100%" style="stop-color:#6366f1"/>
          </linearGradient>
          <linearGradient id="timeGold51" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#b45309"/>
            <stop offset="50%" style="stop-color:#fbbf24"/>
            <stop offset="100%" style="stop-color:#92400e"/>
          </linearGradient>
          <filter id="timeGlow">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 시간 왜곡 이펙트 -->
        <ellipse cx="65" cy="100" rx="45" ry="85" fill="#a855f7" opacity="0.08" class="pulse"/>
        <!-- 떠다니는 시계 숫자들 -->
        <text x="30" y="50" font-size="12" fill="#a855f7" opacity="0.6" class="float">XII</text>
        <text x="90" y="80" font-size="10" fill="#6366f1" opacity="0.5" class="float" style="animation-delay:0.5s">III</text>
        <text x="25" y="130" font-size="11" fill="#a855f7" opacity="0.5" class="float" style="animation-delay:1s">IX</text>
        <text x="95" y="150" font-size="10" fill="#6366f1" opacity="0.6" class="float" style="animation-delay:1.5s">VI</text>
        <!-- 검날 - 모래시계 형태 -->
        <path d="M65,5 L85,50 L70,100 L85,150 L65,200 L45,150 L60,100 L45,50 Z" fill="url(#time51)" stroke="#7c3aed" stroke-width="1" filter="url(#timeGlow)" class="time-warp"/>
        <!-- 모래 흐름 -->
        <path d="M65,50 L65,150" stroke="#fcd34d" stroke-width="3" stroke-dasharray="5,5" class="pulse">
          <animate attributeName="stroke-dashoffset" values="0;20" dur="1s" repeatCount="indefinite"/>
        </path>
        <!-- 시계 문양 (검날 내부) -->
        <circle cx="65" cy="100" r="20" fill="none" stroke="#fbbf24" stroke-width="2" opacity="0.7"/>
        <!-- 시계 바늘 -->
        <line x1="65" y1="100" x2="65" y2="85" stroke="#fef3c7" stroke-width="2" class="rotate" style="transform-origin:65px 100px"/>
        <line x1="65" y1="100" x2="78" y2="100" stroke="#fbbf24" stroke-width="1.5" class="rotate-slow" style="transform-origin:65px 100px"/>
        <circle cx="65" cy="100" r="3" fill="#fbbf24"/>
        <!-- 가드 - 모래시계 -->
        <g class="hourglass-flip" style="transform-origin: 65px 220px;">
          <path d="M35,205 L50,220 L35,235 L95,235 L80,220 L95,205 Z" fill="url(#timeGold51)" stroke="#92400e" stroke-width="2"/>
          <!-- 모래 -->
          <polygon points="50,212 65,220 80,212 75,215 65,218 55,215" fill="#fcd34d" opacity="0.8"/>
          <polygon points="55,225 65,222 75,225 70,230 65,233 60,230" fill="#fcd34d" opacity="0.6"/>
        </g>
        <!-- 좌우 기어 -->
        <g class="rotate" style="transform-origin: 28px 220px;">
          <circle cx="28" cy="220" r="12" fill="url(#timeGold51)" stroke="#92400e" stroke-width="1"/>
          <circle cx="28" cy="220" r="6" fill="#1f2937"/>
        </g>
        <g class="rotate-reverse" style="transform-origin: 102px 220px;">
          <circle cx="102" cy="220" r="12" fill="url(#timeGold51)" stroke="#92400e" stroke-width="1"/>
          <circle cx="102" cy="220" r="6" fill="#1f2937"/>
        </g>
        <!-- 손잡이 -->
        <rect x="53" y="240" width="24" height="50" rx="5" fill="url(#timeGold51)" stroke="#92400e" stroke-width="1"/>
        <!-- 시계 태엽 패턴 -->
        <path d="M58,250 Q65,255 72,250 Q65,260 58,265 Q65,270 72,265 Q65,275 58,280" stroke="#fef3c7" stroke-width="2" fill="none" opacity="0.7"/>
        <!-- 폼멜 - 진자 -->
        <circle cx="65" cy="305" r="15" fill="url(#timeGold51)" stroke="#92400e" stroke-width="2"/>
        <circle cx="65" cy="305" r="8" fill="#1f2937"/>
        <line x1="65" y1="297" x2="65" y2="313" stroke="#fbbf24" stroke-width="2" class="time-warp"/>
        <circle cx="65" cy="305" r="3" fill="#a855f7" class="pulse"/>
      </svg>
      <div class="weapon-name">시간의 역설</div>
      <div class="weapon-desc">⏳ 시간을 조종하는 검</div>
    </div>
    
    <!-- Lv.52 프리즘 검 (Prism Blade) -->
    <div class="weapon-card mythic">
      <div class="level-badge">Lv.52</div>
      <svg width="120" height="340" viewBox="0 0 120 340">
        <defs>
          <linearGradient id="prism52" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#ef4444"/>
            <stop offset="17%" style="stop-color:#f97316"/>
            <stop offset="33%" style="stop-color:#fbbf24"/>
            <stop offset="50%" style="stop-color:#22c55e"/>
            <stop offset="67%" style="stop-color:#3b82f6"/>
            <stop offset="83%" style="stop-color:#8b5cf6"/>
            <stop offset="100%" style="stop-color:#ec4899"/>
          </linearGradient>
          <linearGradient id="crystal52" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#e0e7ff"/>
            <stop offset="50%" style="stop-color:#ffffff"/>
            <stop offset="100%" style="stop-color:#c7d2fe"/>
          </linearGradient>
          <filter id="prismGlow">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 무지개 빛 산란 -->
        <line x1="60" y1="30" x2="20" y2="10" stroke="#ef4444" stroke-width="2" opacity="0.6" class="pulse"/>
        <line x1="60" y1="30" x2="100" y2="10" stroke="#8b5cf6" stroke-width="2" opacity="0.6" class="pulse" style="animation-delay:0.2s"/>
        <line x1="60" y1="70" x2="15" y2="60" stroke="#fbbf24" stroke-width="2" opacity="0.5" class="pulse" style="animation-delay:0.4s"/>
        <line x1="60" y1="70" x2="105" y2="60" stroke="#3b82f6" stroke-width="2" opacity="0.5" class="pulse" style="animation-delay:0.6s"/>
        <line x1="60" y1="120" x2="10" y2="115" stroke="#22c55e" stroke-width="2" opacity="0.5" class="pulse" style="animation-delay:0.8s"/>
        <line x1="60" y1="120" x2="110" y2="115" stroke="#ec4899" stroke-width="2" opacity="0.5" class="pulse" style="animation-delay:1s"/>
        <!-- 프리즘 검날 - 다이아몬드 컷 -->
        <polygon points="60,5 75,40 80,100 75,160 60,200 45,160 40,100 45,40" fill="url(#crystal52)" stroke="#6366f1" stroke-width="1" filter="url(#prismGlow)" class="rainbow"/>
        <!-- 내부 굴절 라인 -->
        <line x1="60" y1="20" x2="45" y2="100" stroke="url(#prism52)" stroke-width="2" opacity="0.7"/>
        <line x1="60" y1="20" x2="75" y2="100" stroke="url(#prism52)" stroke-width="2" opacity="0.7"/>
        <line x1="45" y1="100" x2="60" y2="180" stroke="url(#prism52)" stroke-width="2" opacity="0.7"/>
        <line x1="75" y1="100" x2="60" y2="180" stroke="url(#prism52)" stroke-width="2" opacity="0.7"/>
        <!-- 중심 빛 -->
        <circle cx="60" cy="100" r="10" fill="#ffffff" opacity="0.8" class="pulse"/>
        <!-- 가드 - 무지개 날개 -->
        <path d="M15,210 Q5,195 20,185 Q15,200 35,205 L60,215 L85,205 Q105,200 100,185 Q115,195 105,210 L60,225 Z" fill="url(#prism52)" stroke="#6366f1" stroke-width="1" filter="url(#prismGlow)"/>
        <!-- 중앙 다이아몬드 -->
        <polygon points="60,205 72,218 60,235 48,218" fill="url(#crystal52)" stroke="#8b5cf6" stroke-width="2"/>
        <polygon points="60,210 66,218 60,228 54,218" fill="#ffffff" opacity="0.9" class="pulse"/>
        <!-- 손잡이 - 크리스탈 -->
        <rect x="50" y="238" width="20" height="50" rx="4" fill="url(#crystal52)" stroke="#8b5cf6" stroke-width="1"/>
        <!-- 무지개 빛 -->
        <line x1="55" y1="245" x2="55" y2="282" stroke="url(#prism52)" stroke-width="3" opacity="0.6"/>
        <line x1="65" y1="248" x2="65" y2="280" stroke="url(#prism52)" stroke-width="2" opacity="0.5"/>
        <!-- 폼멜 - 프리즘 -->
        <polygon points="60,292 75,310 60,330 45,310" fill="url(#crystal52)" stroke="#8b5cf6" stroke-width="2" filter="url(#prismGlow)" class="rainbow"/>
        <polygon points="60,300 68,310 60,322 52,310" fill="#ffffff" opacity="0.7" class="pulse"/>
      </svg>
      <div class="weapon-name">무지개 프리즘</div>
      <div class="weapon-desc">🌈 빛을 굴절시키는 검</div>
    </div>
    
    <!-- Lv.53 음파 검 (Sonic Blade) -->
    <div class="weapon-card mythic">
      <div class="level-badge">Lv.53</div>
      <svg width="130" height="340" viewBox="0 0 130 340">
        <defs>
          <linearGradient id="sonic53" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#06b6d4"/>
            <stop offset="50%" style="stop-color:#22d3ee"/>
            <stop offset="100%" style="stop-color:#0891b2"/>
          </linearGradient>
          <filter id="sonicGlow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 음파 링들 -->
        <ellipse cx="65" cy="60" rx="35" ry="15" fill="none" stroke="#22d3ee" stroke-width="2" opacity="0.3" class="scale-wave"/>
        <ellipse cx="65" cy="60" rx="50" ry="22" fill="none" stroke="#06b6d4" stroke-width="1.5" opacity="0.2" class="scale-wave" style="animation-delay:0.3s"/>
        <ellipse cx="65" cy="100" rx="40" ry="18" fill="none" stroke="#22d3ee" stroke-width="2" opacity="0.25" class="scale-wave" style="animation-delay:0.6s"/>
        <ellipse cx="65" cy="100" rx="55" ry="25" fill="none" stroke="#06b6d4" stroke-width="1.5" opacity="0.15" class="scale-wave" style="animation-delay:0.9s"/>
        <ellipse cx="65" cy="140" rx="35" ry="15" fill="none" stroke="#22d3ee" stroke-width="2" opacity="0.3" class="scale-wave" style="animation-delay:0.2s"/>
        <!-- 음차 형태 검날 -->
        <path d="M55,10 L55,80 L45,80 L45,160 L55,160 L55,200 L75,200 L75,160 L85,160 L85,80 L75,80 L75,10 Z" fill="url(#sonic53)" stroke="#0e7490" stroke-width="2" filter="url(#sonicGlow)"/>
        <!-- 진동선 -->
        <path d="M50,50 Q55,45 60,50 Q65,55 70,50 Q75,45 80,50" stroke="#a5f3fc" stroke-width="2" fill="none" class="scale-wave"/>
        <path d="M50,90 Q55,85 60,90 Q65,95 70,90 Q75,85 80,90" stroke="#cffafe" stroke-width="2" fill="none" class="scale-wave" style="animation-delay:0.5s"/>
        <path d="M50,130 Q55,125 60,130 Q65,135 70,130 Q75,125 80,130" stroke="#a5f3fc" stroke-width="2" fill="none" class="scale-wave" style="animation-delay:1s"/>
        <!-- 음표 파티클 -->
        <text x="25" y="50" font-size="16" fill="#22d3ee" opacity="0.7" class="float">♪</text>
        <text x="95" y="90" font-size="14" fill="#06b6d4" opacity="0.6" class="float" style="animation-delay:0.5s">♫</text>
        <text x="20" y="140" font-size="12" fill="#22d3ee" opacity="0.5" class="float" style="animation-delay:1s">♩</text>
        <text x="100" y="160" font-size="15" fill="#06b6d4" opacity="0.6" class="float" style="animation-delay:1.5s">♬</text>
        <!-- 가드 - 스피커 -->
        <ellipse cx="65" cy="220" rx="35" ry="20" fill="#164e63" stroke="#22d3ee" stroke-width="2"/>
        <ellipse cx="65" cy="220" rx="25" ry="14" fill="#0c4a6e" stroke="#06b6d4" stroke-width="1"/>
        <ellipse cx="65" cy="220" rx="15" ry="8" fill="#083344"/>
        <circle cx="65" cy="220" r="5" fill="#22d3ee" class="pulse"/>
        <!-- 손잡이 -->
        <rect x="52" y="242" width="26" height="48" rx="6" fill="#164e63" stroke="#22d3ee" stroke-width="1"/>
        <!-- 이퀄라이저 패턴 -->
        <rect x="56" y="252" width="4" height="15" fill="#22d3ee" opacity="0.8" class="scale-wave"/>
        <rect x="63" y="248" width="4" height="22" fill="#06b6d4" opacity="0.7" class="scale-wave" style="animation-delay:0.2s"/>
        <rect x="70" y="255" width="4" height="12" fill="#22d3ee" opacity="0.8" class="scale-wave" style="animation-delay:0.4s"/>
        <!-- 폼멜 - 서브우퍼 -->
        <circle cx="65" cy="305" r="16" fill="#0c4a6e" stroke="#22d3ee" stroke-width="2"/>
        <circle cx="65" cy="305" r="10" fill="#083344"/>
        <circle cx="65" cy="305" r="4" fill="#22d3ee" class="scale-wave"/>
      </svg>
      <div class="weapon-name">음파 공명검</div>
      <div class="weapon-desc">🔊 소리로 파괴하는 검</div>
    </div>
    
    <!-- Lv.54 중력 검 (Gravity Blade) -->
    <div class="weapon-card mythic">
      <div class="level-badge">Lv.54</div>
      <svg width="130" height="340" viewBox="0 0 130 340">
        <defs>
          <linearGradient id="gravity54" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#1e1b4b"/>
            <stop offset="50%" style="stop-color:#312e81"/>
            <stop offset="100%" style="stop-color:#0f172a"/>
          </linearGradient>
          <linearGradient id="void54" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#6366f1"/>
            <stop offset="50%" style="stop-color:#818cf8"/>
            <stop offset="100%" style="stop-color:#4f46e5"/>
          </linearGradient>
          <filter id="gravityGlow">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 떠다니는 파편들 -->
        <polygon points="25,40 30,35 35,42 28,48" fill="#6366f1" class="float" opacity="0.7"/>
        <polygon points="100,60 105,55 108,65 102,68" fill="#818cf8" class="float" style="animation-delay:0.3s" opacity="0.6"/>
        <polygon points="20,100 25,95 30,105 22,108" fill="#a5b4fc" class="float" style="animation-delay:0.6s" opacity="0.5"/>
        <polygon points="108,130 113,125 115,138 106,135" fill="#6366f1" class="float" style="animation-delay:0.9s" opacity="0.6"/>
        <polygon points="18,160 23,155 28,168 20,165" fill="#818cf8" class="float" style="animation-delay:1.2s" opacity="0.5"/>
        <polygon points="105,180 110,175 112,188 103,185" fill="#a5b4fc" class="float" style="animation-delay:1.5s" opacity="0.6"/>
        <!-- 중력장 -->
        <ellipse cx="65" cy="110" rx="45" ry="90" fill="#6366f1" opacity="0.1" class="pulse"/>
        <!-- 검날 - 분리된 조각들 -->
        <polygon points="65,5 78,25 75,45 65,48 55,45 52,25" fill="url(#gravity54)" stroke="#6366f1" stroke-width="1" class="float"/>
        <polygon points="65,55 80,70 78,95 65,100 52,95 50,70" fill="url(#gravity54)" stroke="#6366f1" stroke-width="1" class="float" style="animation-delay:0.2s"/>
        <polygon points="65,108 82,125 80,155 65,162 50,155 48,125" fill="url(#gravity54)" stroke="#6366f1" stroke-width="1" class="float" style="animation-delay:0.4s"/>
        <polygon points="65,170 78,182 75,200 65,205 55,200 52,182" fill="url(#gravity54)" stroke="#6366f1" stroke-width="1" class="float" style="animation-delay:0.6s"/>
        <!-- 에너지 연결선 -->
        <line x1="65" y1="48" x2="65" y2="55" stroke="#818cf8" stroke-width="3" opacity="0.8" class="pulse"/>
        <line x1="65" y1="100" x2="65" y2="108" stroke="#818cf8" stroke-width="3" opacity="0.8" class="pulse"/>
        <line x1="65" y1="162" x2="65" y2="170" stroke="#818cf8" stroke-width="3" opacity="0.8" class="pulse"/>
        <!-- 중심 특이점 -->
        <circle cx="65" cy="110" r="15" fill="#0f172a" stroke="#6366f1" stroke-width="2"/>
        <circle cx="65" cy="110" r="8" fill="#1e1b4b" class="void-pulse"/>
        <circle cx="65" cy="110" r="3" fill="#818cf8" class="pulse"/>
        <!-- 가드 - 떠있는 조각들 -->
        <polygon points="25,218 40,210 50,220 40,230" fill="url(#void54)" class="float"/>
        <polygon points="105,218 90,210 80,220 90,230" fill="url(#void54)" class="float" style="animation-delay:0.3s"/>
        <ellipse cx="65" cy="220" rx="20" ry="12" fill="url(#gravity54)" stroke="#6366f1" stroke-width="2"/>
        <circle cx="65" cy="220" r="6" fill="#818cf8" class="pulse"/>
        <!-- 손잡이 - 에너지 코어 -->
        <rect x="52" y="235" width="26" height="55" rx="6" fill="url(#gravity54)" stroke="#6366f1" stroke-width="1"/>
        <!-- 부유 에너지 -->
        <circle cx="58" cy="250" r="3" fill="#818cf8" class="float" opacity="0.8"/>
        <circle cx="72" cy="265" r="2" fill="#a5b4fc" class="float" style="animation-delay:0.5s" opacity="0.7"/>
        <circle cx="60" cy="280" r="2.5" fill="#6366f1" class="float" style="animation-delay:1s" opacity="0.8"/>
        <!-- 폼멜 - 블랙홀 -->
        <circle cx="65" cy="308" r="18" fill="#0f172a" stroke="#6366f1" stroke-width="2" filter="url(#gravityGlow)"/>
        <circle cx="65" cy="308" r="12" fill="none" stroke="#818cf8" stroke-width="1" class="rotate" opacity="0.6"/>
        <circle cx="65" cy="308" r="6" fill="none" stroke="#a5b4fc" stroke-width="1" class="rotate-reverse" opacity="0.8"/>
        <circle cx="65" cy="308" r="2" fill="#ffffff"/>
      </svg>
      <div class="weapon-name">중력 붕괴검</div>
      <div class="weapon-desc">🌀 중력을 왜곡하는 검</div>
    </div>
    
    <!-- Lv.55 불사조 검 (Phoenix Blade) -->
    <div class="weapon-card mythic">
      <div class="level-badge">Lv.55</div>
      <svg width="140" height="340" viewBox="0 0 140 340">
        <defs>
          <linearGradient id="phoenix55" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" style="stop-color:#7f1d1d"/>
            <stop offset="30%" style="stop-color:#dc2626"/>
            <stop offset="60%" style="stop-color:#f97316"/>
            <stop offset="100%" style="stop-color:#fbbf24"/>
          </linearGradient>
          <linearGradient id="feather55" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#fef3c7"/>
            <stop offset="50%" style="stop-color:#f97316"/>
            <stop offset="100%" style="stop-color:#dc2626"/>
          </linearGradient>
          <filter id="phoenixGlow">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 불꽃 파티클 -->
        <circle cx="50" cy="20" r="5" fill="#fbbf24" class="phoenix-flame"/>
        <circle cx="90" cy="30" r="4" fill="#f97316" class="phoenix-flame" style="animation-delay:0.2s"/>
        <circle cx="40" cy="60" r="6" fill="#dc2626" class="phoenix-flame" style="animation-delay:0.4s"/>
        <circle cx="100" cy="70" r="4" fill="#fbbf24" class="phoenix-flame" style="animation-delay:0.6s"/>
        <circle cx="35" cy="110" r="5" fill="#f97316" class="phoenix-flame" style="animation-delay:0.8s"/>
        <circle cx="105" cy="120" r="5" fill="#dc2626" class="phoenix-flame" style="animation-delay:1s"/>
        <!-- 불사조 날개 오라 -->
        <path d="M70,50 Q30,30 10,80 Q35,60 70,100" fill="#f97316" opacity="0.15" class="phoenix-flame"/>
        <path d="M70,50 Q110,30 130,80 Q105,60 70,100" fill="#fbbf24" opacity="0.15" class="phoenix-flame" style="animation-delay:0.3s"/>
        <!-- 검날 - 불사조 깃털 형태 -->
        <path d="M70,0 L85,30 Q95,60 88,100 Q95,140 85,180 L70,210 L55,180 Q45,140 52,100 Q45,60 55,30 Z" fill="url(#phoenix55)" stroke="#b45309" stroke-width="1" filter="url(#phoenixGlow)"/>
        <!-- 깃털 무늬 -->
        <path d="M70,20 Q78,50 70,90 Q78,130 70,180" stroke="#fef3c7" stroke-width="3" fill="none" opacity="0.6"/>
        <path d="M60,40 Q55,70 60,110 Q55,150 62,190" stroke="#fde047" stroke-width="2" fill="none" opacity="0.5"/>
        <path d="M80,40 Q85,70 80,110 Q85,150 78,190" stroke="#fde047" stroke-width="2" fill="none" opacity="0.5"/>
        <!-- 불사조 눈 -->
        <ellipse cx="70" cy="80" rx="12" ry="8" fill="#1f2937" stroke="#fbbf24" stroke-width="2"/>
        <circle cx="70" cy="80" r="4" fill="#fbbf24" class="pulse"/>
        <circle cx="69" cy="79" r="1.5" fill="#ffffff"/>
        <!-- 가드 - 불사조 날개 -->
        <path d="M5,225 Q0,200 20,185 Q15,210 40,215 Q25,225 45,230 Q30,238 50,242 L70,250" fill="url(#feather55)" stroke="#b45309" stroke-width="1"/>
        <path d="M135,225 Q140,200 120,185 Q125,210 100,215 Q115,225 95,230 Q110,238 90,242 L70,250" fill="url(#feather55)" stroke="#b45309" stroke-width="1"/>
        <!-- 깃털 디테일 -->
        <path d="M25,205 Q18,215 28,220" stroke="#fbbf24" stroke-width="1" fill="none"/>
        <path d="M115,205 Q122,215 112,220" stroke="#fbbf24" stroke-width="1" fill="none"/>
        <!-- 중앙 불꽃 보석 -->
        <polygon points="70,235 82,250 70,270 58,250" fill="#fbbf24" stroke="#b45309" stroke-width="2" filter="url(#phoenixGlow)"/>
        <polygon points="70,242 76,250 70,262 64,250" fill="#fef3c7" opacity="0.8" class="pulse"/>
        <!-- 손잡이 - 불꽃 -->
        <rect x="57" y="272" width="26" height="40" rx="5" fill="#7f1d1d" stroke="#dc2626" stroke-width="1"/>
        <!-- 불꽃 문양 -->
        <path d="M63,280 Q70,275 77,280 Q70,290 63,285 Q70,300 63,295 Q70,310 77,300" stroke="#f97316" stroke-width="2" fill="none" class="phoenix-flame"/>
        <!-- 폼멜 - 불사조 알 -->
        <ellipse cx="70" cy="325" rx="14" ry="18" fill="url(#phoenix55)" stroke="#b45309" stroke-width="2" filter="url(#phoenixGlow)"/>
        <ellipse cx="70" cy="320" rx="6" ry="8" fill="#fef3c7" opacity="0.5"/>
        <ellipse cx="68" cy="318" rx="2" ry="3" fill="#ffffff" opacity="0.7"/>
      </svg>
      <div class="weapon-name">불사조의 날개</div>
      <div class="weapon-desc">🔥 재에서 부활하는 검</div>
    </div>
    
    <!-- Lv.56 심판 검 (Judgment Blade) -->
    <div class="weapon-card ultimate">
      <div class="level-badge">Lv.56</div>
      <svg width="130" height="340" viewBox="0 0 130 340">
        <defs>
          <linearGradient id="judgment56" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#fefce8"/>
            <stop offset="50%" style="stop-color:#ffffff"/>
            <stop offset="100%" style="stop-color:#fef9c3"/>
          </linearGradient>
          <linearGradient id="justice56" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#d97706"/>
            <stop offset="50%" style="stop-color:#fbbf24"/>
            <stop offset="100%" style="stop-color:#b45309"/>
          </linearGradient>
          <filter id="judgmentGlow">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 신성한 오라 -->
        <ellipse cx="65" cy="110" rx="50" ry="95" fill="#fbbf24" opacity="0.1" class="pulse"/>
        <!-- 빛줄기 -->
        <line x1="65" y1="0" x2="65" y2="-25" stroke="#fef9c3" stroke-width="4" class="pulse"/>
        <line x1="100" y1="30" x2="120" y2="15" stroke="#fbbf24" stroke-width="3" class="pulse" style="animation-delay:0.2s"/>
        <line x1="30" y1="30" x2="10" y2="15" stroke="#fbbf24" stroke-width="3" class="pulse" style="animation-delay:0.4s"/>
        <!-- 검날 - 대칭 정의 -->
        <path d="M65,5 L85,40 L88,110 L85,170 L65,210 L45,170 L42,110 L45,40 Z" fill="url(#judgment56)" stroke="#b45309" stroke-width="1" filter="url(#judgmentGlow)"/>
        <!-- 저울 문양 -->
        <line x1="45" y1="80" x2="85" y2="80" stroke="#fbbf24" stroke-width="3"/>
        <line x1="65" y1="60" x2="65" y2="100" stroke="#fbbf24" stroke-width="3"/>
        <!-- 저울 접시 -->
        <path d="M45,80 L40,90 L50,90 Z" fill="#fbbf24"/>
        <path d="M85,80 L80,90 L90,90 Z" fill="#fbbf24"/>
        <!-- 균형 심볼 -->
        <circle cx="65" cy="130" r="15" fill="none" stroke="#fbbf24" stroke-width="2"/>
        <polygon points="65,118 70,127 65,142 60,127" fill="#fbbf24" opacity="0.8"/>
        <!-- 가드 - 천칭 -->
        <path d="M20,220 L45,215 L65,225 L85,215 L110,220 L95,230 L65,240 L35,230 Z" fill="url(#justice56)" stroke="#92400e" stroke-width="2"/>
        <!-- 저울 장식 -->
        <circle cx="35" cy="222" r="8" fill="#fef9c3" stroke="#b45309" stroke-width="1"/>
        <circle cx="95" cy="222" r="8" fill="#fef9c3" stroke="#b45309" stroke-width="1"/>
        <text x="33" y="226" font-size="10" fill="#b45309">⚖</text>
        <!-- 중앙 다이아몬드 -->
        <polygon points="65,225 75,237 65,252 55,237" fill="#ffffff" stroke="#fbbf24" stroke-width="2"/>
        <polygon points="65,230 70,237 65,247 60,237" fill="#fef9c3" opacity="0.8" class="pulse"/>
        <!-- 손잡이 -->
        <rect x="53" y="255" width="24" height="45" rx="5" fill="url(#justice56)" stroke="#92400e" stroke-width="1"/>
        <!-- 법전 문양 -->
        <rect x="58" y="262" width="14" height="18" fill="#fefce8" stroke="#b45309" stroke-width="1"/>
        <line x1="60" y1="268" x2="70" y2="268" stroke="#b45309" stroke-width="1"/>
        <line x1="60" y1="273" x2="70" y2="273" stroke="#b45309" stroke-width="1"/>
        <!-- 폼멜 - 왕관 -->
        <path d="M50,302 L55,315 L60,305 L65,320 L70,305 L75,315 L80,302 L75,328 L55,328 Z" fill="url(#justice56)" stroke="#92400e" stroke-width="1"/>
        <circle cx="65" cy="308" r="3" fill="#ffffff" class="pulse"/>
      </svg>
      <div class="weapon-name">심판자의 검</div>
      <div class="weapon-desc">⚖️ 선악을 심판하는 검</div>
    </div>
    
    <!-- Lv.57 차원문 검 (Void Gate Blade) -->
    <div class="weapon-card ultimate">
      <div class="level-badge">Lv.57</div>
      <svg width="130" height="340" viewBox="0 0 130 340">
        <defs>
          <linearGradient id="void57" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#4c1d95"/>
            <stop offset="50%" style="stop-color:#7c3aed"/>
            <stop offset="100%" style="stop-color:#2e1065"/>
          </linearGradient>
          <linearGradient id="portal57" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#ec4899"/>
            <stop offset="50%" style="stop-color:#a855f7"/>
            <stop offset="100%" style="stop-color:#6366f1"/>
          </linearGradient>
          <filter id="voidGlow">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 포탈 이펙트 -->
        <ellipse cx="65" cy="90" rx="35" ry="35" fill="none" stroke="url(#portal57)" stroke-width="4" class="portal-spin" filter="url(#voidGlow)"/>
        <ellipse cx="65" cy="90" rx="25" ry="25" fill="none" stroke="#c084fc" stroke-width="2" class="rotate-reverse"/>
        <ellipse cx="65" cy="90" rx="15" ry="15" fill="#2e1065" class="pulse"/>
        <!-- 차원 균열 -->
        <path d="M30,50 L40,60 L25,75" stroke="#ec4899" stroke-width="2" fill="none" class="chaos-flicker"/>
        <path d="M100,50 L90,60 L105,75" stroke="#a855f7" stroke-width="2" fill="none" class="chaos-flicker" style="animation-delay:0.3s"/>
        <path d="M25,120 L35,110 L20,100" stroke="#6366f1" stroke-width="2" fill="none" class="chaos-flicker" style="animation-delay:0.6s"/>
        <path d="M105,120 L95,110 L110,100" stroke="#ec4899" stroke-width="2" fill="none" class="chaos-flicker" style="animation-delay:0.9s"/>
        <!-- 검날 - 차원문 통과 형태 -->
        <path d="M65,5 L80,30 L78,70" fill="url(#void57)" stroke="#7c3aed" stroke-width="1"/>
        <path d="M65,5 L50,30 L52,70" fill="url(#void57)" stroke="#7c3aed" stroke-width="1"/>
        <!-- 포탈 속 검날 (왜곡) -->
        <ellipse cx="65" cy="90" rx="20" ry="20" fill="#0f0720" stroke="#7c3aed" stroke-width="1"/>
        <!-- 포탈 아래 검날 -->
        <path d="M78,110 L80,160 L65,200 L50,160 L52,110" fill="url(#void57)" stroke="#7c3aed" stroke-width="1"/>
        <!-- 차원 에너지 -->
        <path d="M65,15 L65,70" stroke="url(#portal57)" stroke-width="3" class="pulse"/>
        <path d="M65,110 L65,190" stroke="url(#portal57)" stroke-width="3" class="pulse"/>
        <!-- 가드 - 차원문 프레임 -->
        <ellipse cx="65" cy="220" rx="40" ry="20" fill="none" stroke="url(#void57)" stroke-width="8"/>
        <ellipse cx="65" cy="220" rx="40" ry="20" fill="none" stroke="url(#portal57)" stroke-width="2" class="rotate-slow"/>
        <!-- 중앙 차원 코어 -->
        <circle cx="65" cy="220" r="15" fill="#0f0720" stroke="#c084fc" stroke-width="2"/>
        <circle cx="65" cy="220" r="8" fill="url(#portal57)" class="portal-spin"/>
        <circle cx="65" cy="220" r="3" fill="#ffffff"/>
        <!-- 손잡이 - 차원 에너지 -->
        <rect x="52" y="245" width="26" height="50" rx="6" fill="url(#void57)" stroke="#7c3aed" stroke-width="1"/>
        <!-- 차원 균열 패턴 -->
        <path d="M58,255 L65,260 L72,255 L65,270 L58,265 L72,275 L58,285 L72,290" stroke="url(#portal57)" stroke-width="2" fill="none" class="chaos-flicker"/>
        <!-- 폼멜 - 미니 포탈 -->
        <circle cx="65" cy="310" r="16" fill="#0f0720" stroke="url(#portal57)" stroke-width="3" filter="url(#voidGlow)"/>
        <circle cx="65" cy="310" r="10" fill="none" stroke="#c084fc" stroke-width="1" class="rotate"/>
        <circle cx="65" cy="310" r="5" fill="url(#portal57)" class="pulse"/>
      </svg>
      <div class="weapon-name">차원문의 열쇠</div>
      <div class="weapon-desc">🌀 차원을 가르는 검</div>
    </div>
    
    <!-- Lv.58 세계뱀 검 (World Serpent) -->
    <div class="weapon-card ultimate">
      <div class="level-badge">Lv.58</div>
      <svg width="130" height="340" viewBox="0 0 130 340">
        <defs>
          <linearGradient id="serpent58" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#064e3b"/>
            <stop offset="50%" style="stop-color:#059669"/>
            <stop offset="100%" style="stop-color:#065f46"/>
          </linearGradient>
          <linearGradient id="scale58" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#6ee7b7"/>
            <stop offset="50%" style="stop-color:#10b981"/>
            <stop offset="100%" style="stop-color:#047857"/>
          </linearGradient>
          <linearGradient id="poison58" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#84cc16"/>
            <stop offset="100%" style="stop-color:#22c55e"/>
          </linearGradient>
          <filter id="serpentGlow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 독 안개 -->
        <ellipse cx="65" cy="120" rx="45" ry="80" fill="#84cc16" opacity="0.08" class="pulse"/>
        <!-- 검날 -->
        <path d="M65,10 L82,45 L85,110 L82,170 L65,210 L48,170 L45,110 L48,45 Z" fill="url(#serpent58)" stroke="#047857" stroke-width="2"/>
        <!-- 뱀이 검을 감싸고 있음 -->
        <!-- 뱀 몸통 1 -->
        <path d="M45,180 Q25,160 30,130 Q20,100 35,70 Q25,40 50,30" fill="none" stroke="url(#scale58)" stroke-width="12" stroke-linecap="round"/>
        <path d="M45,180 Q25,160 30,130 Q20,100 35,70 Q25,40 50,30" fill="none" stroke="#a7f3d0" stroke-width="4" stroke-dasharray="3,8" opacity="0.5"/>
        <!-- 뱀 몸통 2 -->
        <path d="M85,180 Q105,160 100,130 Q110,100 95,70 Q105,40 80,30" fill="none" stroke="url(#scale58)" stroke-width="10" stroke-linecap="round"/>
        <path d="M85,180 Q105,160 100,130 Q110,100 95,70 Q105,40 80,30" fill="none" stroke="#a7f3d0" stroke-width="3" stroke-dasharray="3,8" opacity="0.5"/>
        <!-- 뱀 머리 (위쪽) -->
        <ellipse cx="65" cy="15" rx="18" ry="12" fill="url(#serpent58)" stroke="#047857" stroke-width="2"/>
        <ellipse cx="58" cy="12" rx="4" ry="3" fill="#1f2937"/>
        <ellipse cx="72" cy="12" rx="4" ry="3" fill="#1f2937"/>
        <circle cx="58" cy="12" r="2" fill="#fbbf24" class="pulse"/>
        <circle cx="72" cy="12" r="2" fill="#fbbf24" class="pulse"/>
        <!-- 혀 -->
        <path d="M65,22 L65,35 L60,42 M65,35 L70,42" stroke="#ef4444" stroke-width="2" fill="none" class="scale-wave"/>
        <!-- 독 방울 -->
        <circle cx="60" cy="50" r="3" fill="#84cc16" class="float" opacity="0.7"/>
        <circle cx="70" cy="75" r="2" fill="#a3e635" class="float" style="animation-delay:0.5s" opacity="0.6"/>
        <circle cx="58" cy="110" r="3" fill="#84cc16" class="float" style="animation-delay:1s" opacity="0.7"/>
        <!-- 가드 - 뱀 꼬리 엮임 -->
        <path d="M25,220 Q15,210 30,200 Q20,215 45,215 Q35,225 55,225 L65,230 L75,225 Q85,225 95,215 Q110,215 100,200 Q115,210 105,220 L65,240 Z" fill="url(#scale58)" stroke="#047857" stroke-width="2"/>
        <!-- 비늘 패턴 -->
        <path d="M40,215 Q45,210 50,215" stroke="#065f46" stroke-width="1" fill="none"/>
        <path d="M80,215 Q85,210 90,215" stroke="#065f46" stroke-width="1" fill="none"/>
        <!-- 중앙 독 보석 -->
        <polygon points="65,225 75,238 65,255 55,238" fill="url(#poison58)" stroke="#047857" stroke-width="2" filter="url(#serpentGlow)"/>
        <polygon points="65,232 70,238 65,248 60,238" fill="#d9f99d" opacity="0.7" class="pulse"/>
        <!-- 손잡이 - 뱀 가죽 -->
        <rect x="52" y="258" width="26" height="45" rx="5" fill="url(#serpent58)" stroke="#047857" stroke-width="1"/>
        <!-- 비늘 패턴 -->
        <path d="M55,268 Q60,265 65,268 Q70,265 75,268" stroke="#10b981" stroke-width="2" fill="none"/>
        <path d="M55,280 Q60,277 65,280 Q70,277 75,280" stroke="#6ee7b7" stroke-width="2" fill="none"/>
        <path d="M55,292 Q60,289 65,292 Q70,289 75,292" stroke="#10b981" stroke-width="2" fill="none"/>
        <!-- 폼멜 - 뱀 꼬리 끝 -->
        <path d="M55,305 Q65,300 75,305 Q70,320 65,330 Q60,320 55,305" fill="url(#scale58)" stroke="#047857" stroke-width="2"/>
        <path d="M60,310 Q65,315 70,310" stroke="#a7f3d0" stroke-width="1" fill="none"/>
      </svg>
      <div class="weapon-name">세계뱀 요르문간드</div>
      <div class="weapon-desc">🐍 세계를 감싸는 뱀의 검</div>
    </div>
    
    <!-- Lv.59 라그나로크 (Ragnarok) -->
    <div class="weapon-card ultimate">
      <div class="level-badge">Lv.59</div>
      <svg width="140" height="340" viewBox="0 0 140 340">
        <defs>
          <linearGradient id="ragnarok59" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#1f2937"/>
            <stop offset="30%" style="stop-color:#7f1d1d"/>
            <stop offset="70%" style="stop-color:#1e1b4b"/>
            <stop offset="100%" style="stop-color:#0f172a"/>
          </linearGradient>
          <linearGradient id="chaos59" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#ef4444"/>
            <stop offset="25%" style="stop-color:#f97316"/>
            <stop offset="50%" style="stop-color:#a855f7"/>
            <stop offset="75%" style="stop-color:#3b82f6"/>
            <stop offset="100%" style="stop-color:#22c55e"/>
          </linearGradient>
          <filter id="chaosGlow">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 혼돈 오라 -->
        <ellipse cx="70" cy="110" rx="55" ry="100" fill="#ef4444" opacity="0.08" class="chaos-flicker"/>
        <ellipse cx="70" cy="110" rx="45" ry="85" fill="#a855f7" opacity="0.06" class="chaos-flicker" style="animation-delay:0.5s"/>
        <!-- 원소 파티클들 -->
        <circle cx="30" cy="40" r="5" fill="#ef4444" class="chaos-flicker"/>
        <circle cx="110" cy="50" r="4" fill="#3b82f6" class="chaos-flicker" style="animation-delay:0.2s"/>
        <circle cx="25" cy="100" r="4" fill="#fbbf24" class="chaos-flicker" style="animation-delay:0.4s"/>
        <circle cx="115" cy="110" r="5" fill="#22c55e" class="chaos-flicker" style="animation-delay:0.6s"/>
        <circle cx="30" cy="160" r="4" fill="#a855f7" class="chaos-flicker" style="animation-delay:0.8s"/>
        <circle cx="110" cy="170" r="5" fill="#ef4444" class="chaos-flicker" style="animation-delay:1s"/>
        <!-- 균열 이펙트 -->
        <path d="M20,50 L35,65 L25,80 L40,90" stroke="#ef4444" stroke-width="2" fill="none" class="chaos-flicker"/>
        <path d="M120,60 L105,75 L115,88 L100,100" stroke="#3b82f6" stroke-width="2" fill="none" class="chaos-flicker" style="animation-delay:0.3s"/>
        <path d="M15,130 L30,140 L20,155 L35,165" stroke="#a855f7" stroke-width="2" fill="none" class="chaos-flicker" style="animation-delay:0.6s"/>
        <path d="M125,140 L110,150 L120,162 L105,175" stroke="#22c55e" stroke-width="2" fill="none" class="chaos-flicker" style="animation-delay:0.9s"/>
        <!-- 검날 - 부서지고 합쳐진 형태 -->
        <path d="M70,5 L90,45 L95,90 Q100,110 90,130 L92,170 L70,215 L48,170 L50,130 Q40,110 45,90 L50,45 Z" fill="url(#ragnarok59)" stroke="#991b1b" stroke-width="2"/>
        <!-- 균열 라인들 -->
        <path d="M70,20 L75,50 L65,90 L78,130 L70,180" stroke="url(#chaos59)" stroke-width="4" fill="none" filter="url(#chaosGlow)" class="chaos-flicker"/>
        <path d="M55,40 L52,80 L60,120 L50,160" stroke="#ef4444" stroke-width="2" fill="none" opacity="0.7" class="chaos-flicker"/>
        <path d="M85,40 L88,80 L80,120 L90,160" stroke="#3b82f6" stroke-width="2" fill="none" opacity="0.7" class="chaos-flicker"/>
        <!-- 원소 코어들 -->
        <circle cx="70" cy="60" r="8" fill="#0f172a" stroke="#ef4444" stroke-width="2"/>
        <circle cx="70" cy="60" r="3" fill="#ef4444" class="chaos-flicker"/>
        <circle cx="58" cy="110" r="6" fill="#0f172a" stroke="#3b82f6" stroke-width="2"/>
        <circle cx="58" cy="110" r="2" fill="#3b82f6" class="chaos-flicker"/>
        <circle cx="82" cy="110" r="6" fill="#0f172a" stroke="#a855f7" stroke-width="2"/>
        <circle cx="82" cy="110" r="2" fill="#a855f7" class="chaos-flicker"/>
        <circle cx="70" cy="160" r="7" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
        <circle cx="70" cy="160" r="3" fill="#fbbf24" class="chaos-flicker"/>
        <!-- 가드 - 세계의 파편 -->
        <path d="M15,225 Q5,210 20,195 Q15,215 40,218 L70,230 L100,218 Q125,215 120,195 Q135,210 125,225 L70,245 Z" fill="url(#ragnarok59)" stroke="url(#chaos59)" stroke-width="3"/>
        <!-- 파편 눈 -->
        <circle cx="35" cy="215" r="6" fill="#1f2937" stroke="#ef4444" stroke-width="1"/>
        <circle cx="35" cy="215" r="2" fill="#ef4444" class="chaos-flicker"/>
        <circle cx="105" cy="215" r="6" fill="#1f2937" stroke="#3b82f6" stroke-width="1"/>
        <circle cx="105" cy="215" r="2" fill="#3b82f6" class="chaos-flicker"/>
        <!-- 중앙 혼돈 코어 -->
        <polygon points="70,228 85,245 70,268 55,245" fill="#0f172a" stroke="url(#chaos59)" stroke-width="3" filter="url(#chaosGlow)"/>
        <circle cx="70" cy="248" r="6" fill="url(#chaos59)" class="chaos-flicker"/>
        <!-- 손잡이 -->
        <rect x="55" y="272" width="30" height="40" rx="5" fill="url(#ragnarok59)" stroke="url(#chaos59)" stroke-width="2"/>
        <!-- 혼돈 룬 -->
        <path d="M62,280 L70,285 L78,280 L72,295 L78,305 L62,305 L68,295 Z" stroke="url(#chaos59)" stroke-width="2" fill="none" class="chaos-flicker"/>
        <!-- 폼멜 - 종말의 눈 -->
        <ellipse cx="70" cy="325" rx="18" ry="14" fill="#0f172a" stroke="url(#chaos59)" stroke-width="3" filter="url(#chaosGlow)"/>
        <ellipse cx="70" cy="325" rx="10" ry="7" fill="#1f2937"/>
        <ellipse cx="70" cy="325" rx="5" ry="4" fill="url(#chaos59)" class="chaos-flicker"/>
        <ellipse cx="70" cy="325" rx="2" ry="1.5" fill="#ffffff"/>
      </svg>
      <div class="weapon-name">신들의 황혼</div>
      <div class="weapon-desc">💀 세계의 종말을 부르는 검</div>
    </div>
    
    <!-- Lv.60 창조주의 검 (Creator's Blade) - 최종 무기 -->
    <div class="weapon-card ultimate">
      <div class="level-badge">⭐ Lv.60 ⭐</div>
      <svg width="160" height="340" viewBox="0 0 160 340">
        <defs>
          <linearGradient id="creator60" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#fefce8"/>
            <stop offset="25%" style="stop-color:#ffffff"/>
            <stop offset="50%" style="stop-color:#fef9c3"/>
            <stop offset="75%" style="stop-color:#ffffff"/>
            <stop offset="100%" style="stop-color:#fefce8"/>
          </linearGradient>
          <linearGradient id="divinity60" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#f59e0b"/>
            <stop offset="50%" style="stop-color:#fbbf24"/>
            <stop offset="100%" style="stop-color:#d97706"/>
          </linearGradient>
          <linearGradient id="allElements60" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#ef4444"/>
            <stop offset="20%" style="stop-color:#f59e0b"/>
            <stop offset="40%" style="stop-color:#22c55e"/>
            <stop offset="60%" style="stop-color:#3b82f6"/>
            <stop offset="80%" style="stop-color:#8b5cf6"/>
            <stop offset="100%" style="stop-color:#ec4899"/>
          </linearGradient>
          <filter id="creatorGlow">
            <feGaussianBlur stdDeviation="8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="ultimateGlow">
            <feGaussianBlur stdDeviation="10" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 거대한 신성 오라 -->
        <ellipse cx="80" cy="120" rx="70" ry="115" fill="#fbbf24" opacity="0.12" class="cosmic-pulse"/>
        <ellipse cx="80" cy="120" rx="55" ry="95" fill="#fef08a" opacity="0.08" class="cosmic-pulse" style="animation-delay:0.5s"/>
        <!-- 회전하는 무지개 링 -->
        <ellipse cx="80" cy="120" rx="65" ry="30" fill="none" stroke="url(#allElements60)" stroke-width="3" opacity="0.4" class="rotate-slow"/>
        <ellipse cx="80" cy="120" rx="55" ry="25" fill="none" stroke="url(#allElements60)" stroke-width="2" opacity="0.3" class="rotate-reverse"/>
        <!-- 빛줄기들 (모든 방향) -->
        <line x1="80" y1="0" x2="80" y2="-40" stroke="url(#allElements60)" stroke-width="5" class="pulse" filter="url(#ultimateGlow)"/>
        <line x1="130" y1="30" x2="155" y2="5" stroke="#fbbf24" stroke-width="4" class="pulse" style="animation-delay:0.1s"/>
        <line x1="30" y1="30" x2="5" y2="5" stroke="#fbbf24" stroke-width="4" class="pulse" style="animation-delay:0.2s"/>
        <line x1="145" y1="80" x2="165" y2="75" stroke="#ef4444" stroke-width="3" class="pulse" style="animation-delay:0.3s"/>
        <line x1="15" y1="80" x2="-5" y2="75" stroke="#3b82f6" stroke-width="3" class="pulse" style="animation-delay:0.4s"/>
        <line x1="140" y1="140" x2="160" y2="150" stroke="#22c55e" stroke-width="3" class="pulse" style="animation-delay:0.5s"/>
        <line x1="20" y1="140" x2="0" y2="150" stroke="#8b5cf6" stroke-width="3" class="pulse" style="animation-delay:0.6s"/>
        <!-- 원소 orb들 -->
        <circle cx="30" cy="50" r="6" fill="#ef4444" class="float" filter="url(#creatorGlow)"/>
        <circle cx="130" cy="60" r="5" fill="#3b82f6" class="float" style="animation-delay:0.3s" filter="url(#creatorGlow)"/>
        <circle cx="25" cy="120" r="5" fill="#22c55e" class="float" style="animation-delay:0.6s" filter="url(#creatorGlow)"/>
        <circle cx="135" cy="130" r="6" fill="#8b5cf6" class="float" style="animation-delay:0.9s" filter="url(#creatorGlow)"/>
        <circle cx="35" cy="180" r="5" fill="#f59e0b" class="float" style="animation-delay:1.2s" filter="url(#creatorGlow)"/>
        <circle cx="125" cy="190" r="5" fill="#ec4899" class="float" style="animation-delay:1.5s" filter="url(#creatorGlow)"/>
        <!-- 창조의 검날 -->
        <path d="M80,0 L105,50 L110,120 L105,180 L80,230 L55,180 L50,120 L55,50 Z" fill="url(#creator60)" stroke="#d97706" stroke-width="2" filter="url(#creatorGlow)"/>
        <!-- 무한 심볼 -->
        <path d="M60,80 Q50,70 55,60 Q60,50 70,55 Q80,60 90,55 Q100,50 105,60 Q110,70 100,80 Q90,90 80,85 Q70,90 60,80" fill="none" stroke="#fbbf24" stroke-width="3" opacity="0.8"/>
        <!-- 창조의 빛 -->
        <path d="M80,30 L80,200" stroke="url(#allElements60)" stroke-width="5" filter="url(#ultimateGlow)" class="pulse"/>
        <!-- 생명의 나무 문양 -->
        <path d="M80,100 Q70,120 65,140 M80,100 Q90,120 95,140 M80,100 L80,70 Q75,50 80,35 M80,70 Q85,50 80,35" stroke="#fbbf24" stroke-width="2" fill="none" opacity="0.7"/>
        <!-- 가드 - 창조의 날개 + 무지개 원환 -->
        <ellipse cx="80" cy="245" rx="60" ry="18" fill="none" stroke="url(#allElements60)" stroke-width="5" opacity="0.8" filter="url(#creatorGlow)"/>
        <!-- 좌우 대천사 날개 -->
        <path d="M0,250 Q-15,220 15,190 Q5,225 35,230 Q15,240 40,245 Q20,252 45,258 L80,268" fill="url(#creator60)" stroke="#d97706" stroke-width="1"/>
        <path d="M160,250 Q175,220 145,190 Q155,225 125,230 Q145,240 120,245 Q140,252 115,258 L80,268" fill="url(#creator60)" stroke="#d97706" stroke-width="1"/>
        <!-- 깃털 디테일 -->
        <path d="M20,215 Q10,225 22,232" stroke="#fbbf24" stroke-width="1" fill="none"/>
        <path d="M35,235 Q25,242 38,248" stroke="#fbbf24" stroke-width="1" fill="none"/>
        <path d="M140,215 Q150,225 138,232" stroke="#fbbf24" stroke-width="1" fill="none"/>
        <path d="M125,235 Q135,242 122,248" stroke="#fbbf24" stroke-width="1" fill="none"/>
        <!-- 중앙 창조의 보석 -->
        <polygon points="80,242 95,260 80,282 65,260" fill="#ffffff" stroke="url(#allElements60)" stroke-width="3" filter="url(#ultimateGlow)"/>
        <polygon points="80,250 88,260 80,273 72,260" fill="url(#allElements60)" opacity="0.8" class="cosmic-pulse"/>
        <circle cx="80" cy="260" r="5" fill="#ffffff" class="pulse"/>
        <!-- 좌우 원소 보석들 -->
        <circle cx="35" cy="248" r="7" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
        <circle cx="125" cy="248" r="7" fill="#3b82f6" stroke="#1e40af" stroke-width="2"/>
        <circle cx="50" cy="258" r="5" fill="#22c55e" stroke="#166534" stroke-width="1"/>
        <circle cx="110" cy="258" r="5" fill="#8b5cf6" stroke="#5b21b6" stroke-width="1"/>
        <!-- 신성한 손잡이 -->
        <rect x="65" y="285" width="30" height="35" rx="6" fill="url(#divinity60)" stroke="#92400e" stroke-width="2"/>
        <!-- 창조 심볼 -->
        <circle cx="80" cy="300" r="8" fill="#fefce8" stroke="#fbbf24" stroke-width="2"/>
        <polygon points="80,294 83,298 88,298 84,302 86,307 80,304 74,307 76,302 72,298 77,298" fill="#fbbf24"/>
        <!-- 폼멜 - 창조의 구체 -->
        <circle cx="80" cy="335" r="20" fill="url(#divinity60)" stroke="#92400e" stroke-width="3" filter="url(#ultimateGlow)"/>
        <!-- 내부 구체들 -->
        <circle cx="80" cy="335" r="14" fill="#fefce8"/>
        <circle cx="80" cy="335" r="8" fill="url(#allElements60)" class="rotate-slow"/>
        <circle cx="80" cy="335" r="3" fill="#ffffff" class="cosmic-pulse"/>
      </svg>
      <div class="weapon-name">✨ 창조주의 신검 ✨</div>
      <div class="weapon-desc">👑 세계를 창조한 신의 무기</div>
    </div>
    
  </div>
  
  <div class="changes" style="margin-top:60px; background:linear-gradient(180deg, rgba(251,191,36,0.1) 0%, rgba(0,0,0,0.8) 100%); border-radius:24px; padding:35px; max-width:1200px; margin-left:auto; margin-right:auto; border: 2px solid #fbbf24;">
    <h3 style="color:#fbbf24; margin-bottom:25px; font-size:22px; text-shadow: 0 0 20px rgba(251,191,36,0.5);">👑 최종 무기 컬렉션</h3>
    <ul style="color:#94a3b8; padding-left:20px; line-height:2.4;">
      <li><span style="color:#ec4899; font-weight:bold;">Lv.51:</span> ⏳ 시간의 역설 - 시계 바늘 회전, 모래시계 가드, 진자 폼멜</li>
      <li><span style="color:#ec4899; font-weight:bold;">Lv.52:</span> 🌈 무지개 프리즘 - 빛 굴절, 무지개 산란, 다이아몬드 검날</li>
      <li><span style="color:#ec4899; font-weight:bold;">Lv.53:</span> 🔊 음파 공명검 - 음파 링, 음표 파티클, 이퀄라이저</li>
      <li><span style="color:#ec4899; font-weight:bold;">Lv.54:</span> 🌀 중력 붕괴검 - 분리된 검날, 떠다니는 파편, 블랙홀</li>
      <li><span style="color:#ec4899; font-weight:bold;">Lv.55:</span> 🔥 불사조의 날개 - 불꽃 파티클, 불사조 깃털, 불사조 알</li>
      <li><span style="color:#fbbf24; font-weight:bold;">Lv.56:</span> ⚖️ 심판자의 검 - 저울 문양, 천칭 가드, 왕관 폼멜 (궁극)</li>
      <li><span style="color:#fbbf24; font-weight:bold;">Lv.57:</span> 🌀 차원문의 열쇠 - 포탈 통과, 차원 균열, 미니 포탈</li>
      <li><span style="color:#fbbf24; font-weight:bold;">Lv.58:</span> 🐍 세계뱀 요르문간드 - 뱀이 검을 감싼 형태, 독 방울</li>
      <li><span style="color:#fbbf24; font-weight:bold;">Lv.59:</span> 💀 신들의 황혼 - 모든 원소 혼돈, 균열, 종말의 눈</li>
      <li><span style="color:#fbbf24; font-weight:bold; font-size:1.1em;">⭐ Lv.60:</span> 👑 창조주의 신검 - 모든 것의 집합, 무지개 오라, 대천사 날개, 창조의 구체</li>
    </ul>
  </div>
</body>
</html>