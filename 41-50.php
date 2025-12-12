<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>특수 무기 Lv.41-50</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      background: linear-gradient(180deg, #050508 0%, #0a0a12 50%, #050508 100%);
      padding: 40px 20px;
      font-family: 'Segoe UI', sans-serif;
    }
    h1 {
      text-align: center;
      color: #fbbf24;
      margin-bottom: 10px;
      text-shadow: 0 0 40px rgba(251, 191, 36, 0.7);
      font-size: 2.4em;
    }
    .subtitle { text-align: center; color: #64748b; margin-bottom: 40px; }
    .weapons-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 30px;
      max-width: 1900px;
      margin: 0 auto;
    }
    .weapon-card {
      background: rgba(0,0,0,0.8);
      border-radius: 24px;
      padding: 28px;
      text-align: center;
      border: 2px solid #333;
      transition: all 0.3s;
      min-height: 400px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .weapon-card:hover {
      transform: translateY(-10px) scale(1.02);
      box-shadow: 0 25px 60px rgba(0,0,0,0.8);
    }
    .weapon-card.legendary { 
      border-color: #f59e0b; 
      box-shadow: 0 0 40px rgba(245, 158, 11, 0.25);
      background: linear-gradient(180deg, rgba(245,158,11,0.05) 0%, rgba(0,0,0,0.8) 100%);
    }
    .weapon-card.mythic { 
      border-color: #ec4899; 
      box-shadow: 0 0 50px rgba(236, 72, 153, 0.3);
      background: linear-gradient(180deg, rgba(236,72,153,0.08) 0%, rgba(0,0,0,0.8) 100%);
    }
    
    .level-badge {
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 14px;
      font-weight: bold;
      margin-bottom: 15px;
    }
    .legendary .level-badge { background: linear-gradient(135deg, #f59e0b, #fbbf24); color: #1a1a2e; }
    .mythic .level-badge { background: linear-gradient(135deg, #ec4899, #f472b6); color: white; }
    
    .weapon-name { color: #e2e8f0; font-size: 16px; margin-top: auto; font-weight: 700; }
    .weapon-desc { color: #64748b; font-size: 12px; margin-top: 6px; }
    
    /* 애니메이션들 */
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
    @keyframes pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
    @keyframes glow { 0%, 100% { filter: drop-shadow(0 0 5px currentColor); } 50% { filter: drop-shadow(0 0 20px currentColor); } }
    @keyframes rotate { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    @keyframes rotateReverse { 0% { transform: rotate(360deg); } 100% { transform: rotate(0deg); } }
    @keyframes twinkle { 0%, 100% { opacity: 0.2; r: 1; } 50% { opacity: 1; r: 2; } }
    @keyframes drip { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(25px); opacity: 0; } }
    @keyframes moonGlow { 0%, 100% { fill: #e0e7ff; } 50% { fill: #ffffff; } }
    @keyframes sunRay { 0%, 100% { opacity: 0.3; transform: scaleY(1); } 50% { opacity: 0.8; transform: scaleY(1.2); } }
    @keyframes leafSway { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
    @keyframes shadowWave { 0%, 100% { d: path('M30,100 Q50,90 70,100 Q50,110 30,100'); } 50% { d: path('M30,100 Q50,110 70,100 Q50,90 30,100'); } }
    @keyframes featherFall { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 100% { transform: translateY(30px) rotate(20deg); opacity: 0; } }
    @keyframes demonPulse { 0%, 100% { fill: #7f1d1d; } 50% { fill: #dc2626; } }
    @keyframes starTwinkle { 0%, 100% { opacity: 0; transform: scale(0); } 50% { opacity: 1; transform: scale(1); } }
    @keyframes cosmicSwirl { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    @keyframes divineLight { 0%, 100% { opacity: 0.3; } 50% { opacity: 0.8; } }
    @keyframes holyPulse { 0%, 100% { transform: scale(1); opacity: 0.5; } 50% { transform: scale(1.1); opacity: 0.8; } }
    
    .float { animation: float 3s ease-in-out infinite; }
    .pulse { animation: pulse 1.5s ease-in-out infinite; }
    .rotate { animation: rotate 10s linear infinite; }
    .rotate-reverse { animation: rotateReverse 8s linear infinite; }
    .twinkle { animation: twinkle 2s ease-in-out infinite; }
    .drip { animation: drip 2s ease-in infinite; }
    .moon-glow { animation: moonGlow 3s ease-in-out infinite; }
    .sun-ray { animation: sunRay 2s ease-in-out infinite; }
    .leaf-sway { animation: leafSway 2s ease-in-out infinite; transform-origin: bottom; }
    .feather-fall { animation: featherFall 3s ease-in infinite; }
    .demon-pulse { animation: demonPulse 1s ease-in-out infinite; }
    .star-twinkle { animation: starTwinkle 2s ease-in-out infinite; }
    .cosmic-swirl { animation: cosmicSwirl 20s linear infinite; }
    .divine-light { animation: divineLight 2s ease-in-out infinite; }
    .holy-pulse { animation: holyPulse 2s ease-in-out infinite; }
  </style>
</head>
<body>
  <h1>⚔️ 특수 무기 Lv.41-50</h1>
  <p class="subtitle">전설을 넘어 신화로</p>
  
  <div class="weapons-container">
    
    <!-- Lv.41 시계 검 (Clockwork Blade) -->
    <div class="weapon-card legendary">
      <div class="level-badge">Lv.41</div>
      <svg class="float" width="120" height="320" viewBox="0 0 120 320">
        <defs>
          <linearGradient id="bronze41" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#92400e"/>
            <stop offset="50%" style="stop-color:#d97706"/>
            <stop offset="100%" style="stop-color:#78350f"/>
          </linearGradient>
          <linearGradient id="copper41" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#ea580c"/>
            <stop offset="50%" style="stop-color:#fb923c"/>
            <stop offset="100%" style="stop-color:#c2410c"/>
          </linearGradient>
        </defs>
        <!-- 검날 - 톱니 형태 -->
        <path d="M60,10 L72,25 L68,35 L75,50 L70,60 L76,80 L70,95 L75,115 L68,130 L72,150 L60,170 L48,150 L52,130 L45,115 L50,95 L44,80 L50,60 L45,50 L52,35 L48,25 Z" fill="url(#bronze41)" stroke="#78350f" stroke-width="2"/>
        <!-- 기어 안의 구멍들 -->
        <circle cx="60" cy="50" r="6" fill="#1f2937"/>
        <circle cx="60" cy="90" r="5" fill="#1f2937"/>
        <circle cx="60" cy="130" r="4" fill="#1f2937"/>
        <!-- 가드 - 큰 기어 -->
        <g class="rotate" style="transform-origin: 60px 195px;">
          <circle cx="60" cy="195" r="30" fill="url(#copper41)" stroke="#78350f" stroke-width="2"/>
          <!-- 기어 이빨 -->
          <rect x="56" y="162" width="8" height="8" fill="url(#bronze41)"/>
          <rect x="56" y="220" width="8" height="8" fill="url(#bronze41)"/>
          <rect x="27" y="191" width="8" height="8" fill="url(#bronze41)"/>
          <rect x="85" y="191" width="8" height="8" fill="url(#bronze41)"/>
          <rect x="35" y="170" width="7" height="7" fill="url(#bronze41)" transform="rotate(45 38 173)"/>
          <rect x="78" y="170" width="7" height="7" fill="url(#bronze41)" transform="rotate(45 81 173)"/>
          <rect x="35" y="213" width="7" height="7" fill="url(#bronze41)" transform="rotate(45 38 216)"/>
          <rect x="78" y="213" width="7" height="7" fill="url(#bronze41)" transform="rotate(45 81 216)"/>
        </g>
        <!-- 중앙 작은 기어 -->
        <g class="rotate-reverse" style="transform-origin: 60px 195px;">
          <circle cx="60" cy="195" r="15" fill="#1f2937" stroke="#d97706" stroke-width="2"/>
          <line x1="60" y1="182" x2="60" y2="208" stroke="#d97706" stroke-width="2"/>
          <line x1="47" y1="195" x2="73" y2="195" stroke="#d97706" stroke-width="2"/>
        </g>
        <circle cx="60" cy="195" r="5" fill="#fbbf24"/>
        <!-- 손잡이 - 파이프 -->
        <rect x="52" y="228" width="16" height="50" fill="url(#bronze41)" stroke="#78350f" stroke-width="1"/>
        <!-- 파이프 링 -->
        <rect x="50" y="235" width="20" height="6" rx="2" fill="url(#copper41)"/>
        <rect x="50" y="255" width="20" height="6" rx="2" fill="url(#copper41)"/>
        <!-- 압력 게이지 폼멜 -->
        <circle cx="60" cy="290" r="14" fill="url(#bronze41)" stroke="#78350f" stroke-width="2"/>
        <circle cx="60" cy="290" r="10" fill="#1f2937"/>
        <line x1="60" y1="290" x2="60" y2="282" stroke="#ef4444" stroke-width="2" class="rotate" style="transform-origin: 60px 290px;"/>
        <circle cx="60" cy="290" r="2" fill="#fbbf24"/>
      </svg>
      <div class="weapon-name">시간의 톱니검</div>
      <div class="weapon-desc">⚙️ 기어가 돌아가는 기계 검</div>
    </div>
    
    <!-- Lv.42 산성 검 (Acid Blade) -->
    <div class="weapon-card legendary">
      <div class="level-badge">Lv.42</div>
      <svg class="float" width="110" height="320" viewBox="0 0 110 320">
        <defs>
          <linearGradient id="acid42" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#bef264"/>
            <stop offset="30%" style="stop-color:#84cc16"/>
            <stop offset="70%" style="stop-color:#65a30d"/>
            <stop offset="100%" style="stop-color:#3f6212"/>
          </linearGradient>
          <linearGradient id="corroded42" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#57534e"/>
            <stop offset="50%" style="stop-color:#78716c"/>
            <stop offset="100%" style="stop-color:#44403c"/>
          </linearGradient>
          <filter id="acidGlow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 녹아내리는 산성 방울들 -->
        <ellipse cx="40" cy="60" rx="4" ry="6" fill="#a3e635" class="drip"/>
        <ellipse cx="70" cy="90" rx="3" ry="5" fill="#84cc16" class="drip" style="animation-delay:0.5s"/>
        <ellipse cx="35" cy="130" rx="4" ry="7" fill="#bef264" class="drip" style="animation-delay:1s"/>
        <ellipse cx="75" cy="150" rx="3" ry="5" fill="#a3e635" class="drip" style="animation-delay:0.3s"/>
        <!-- 부식된 검날 - 불규칙한 가장자리 -->
        <path d="M55,10 Q70,30 65,50 Q72,70 63,90 Q70,110 62,130 Q68,150 60,175 Q52,150 58,130 Q47,110 57,90 Q48,70 55,50 Q40,30 55,10" fill="url(#acid42)" stroke="#3f6212" stroke-width="1" filter="url(#acidGlow)"/>
        <!-- 부식 구멍들 -->
        <ellipse cx="55" cy="45" rx="6" ry="4" fill="#1f2937"/>
        <ellipse cx="58" cy="80" rx="4" ry="5" fill="#1f2937"/>
        <ellipse cx="52" cy="115" rx="5" ry="3" fill="#1f2937"/>
        <ellipse cx="57" cy="145" rx="4" ry="4" fill="#1f2937"/>
        <!-- 산성 흐름 -->
        <path d="M55,25 Q60,50 55,80 Q62,110 55,145 Q58,160 55,175" stroke="#bef264" stroke-width="3" fill="none" opacity="0.7" class="pulse"/>
        <!-- 가드 - 부식된 금속 -->
        <path d="M25,185 Q20,175 30,170 Q25,180 42,182 L55,188 L68,182 Q85,180 80,170 Q90,175 85,185 Q80,195 55,200 Q30,195 25,185" fill="url(#corroded42)" stroke="#44403c" stroke-width="2"/>
        <!-- 녹아내리는 가드 -->
        <ellipse cx="35" cy="195" rx="3" ry="5" fill="#84cc16" class="drip" style="animation-delay:0.7s"/>
        <ellipse cx="75" cy="193" rx="2" ry="4" fill="#a3e635" class="drip" style="animation-delay:1.2s"/>
        <!-- 손잡이 - 부분 부식 -->
        <rect x="47" y="202" width="16" height="55" rx="3" fill="url(#corroded42)" stroke="#44403c" stroke-width="1"/>
        <!-- 부식 얼룩 -->
        <ellipse cx="52" cy="220" rx="5" ry="4" fill="#65a30d" opacity="0.6"/>
        <ellipse cx="58" cy="245" rx="4" ry="5" fill="#84cc16" opacity="0.5"/>
        <!-- 폼멜 - 산성 웅덩이 -->
        <ellipse cx="55" cy="268" rx="14" ry="10" fill="url(#corroded42)" stroke="#44403c" stroke-width="1"/>
        <ellipse cx="55" cy="268" rx="8" ry="5" fill="url(#acid42)" class="pulse"/>
        <!-- 버블 -->
        <circle cx="52" cy="266" r="2" fill="#bef264" class="twinkle"/>
        <circle cx="58" cy="270" r="1.5" fill="#d9f99d" class="twinkle" style="animation-delay:0.5s"/>
      </svg>
      <div class="weapon-name">부식의 검</div>
      <div class="weapon-desc">🧪 모든 것을 녹이는 산성</div>
    </div>
    
    <!-- Lv.43 달빛 검 (Moonlight Blade) -->
    <div class="weapon-card legendary">
      <div class="level-badge">Lv.43</div>
      <svg width="110" height="320" viewBox="0 0 110 320">
        <defs>
          <linearGradient id="moon43" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#f8fafc"/>
            <stop offset="30%" style="stop-color:#e0e7ff"/>
            <stop offset="70%" style="stop-color:#c7d2fe"/>
            <stop offset="100%" style="stop-color:#a5b4fc"/>
          </linearGradient>
          <linearGradient id="silver43" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#94a3b8"/>
            <stop offset="50%" style="stop-color:#e2e8f0"/>
            <stop offset="100%" style="stop-color:#64748b"/>
          </linearGradient>
          <filter id="moonGlow">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 달빛 오라 -->
        <ellipse cx="55" cy="100" rx="40" ry="80" fill="#c7d2fe" opacity="0.1" class="pulse"/>
        <!-- 초승달 형태 검날 -->
        <path d="M55,10 Q85,50 80,100 Q85,150 55,190 Q40,150 45,100 Q40,50 55,10" fill="url(#moon43)" stroke="#818cf8" stroke-width="1" filter="url(#moonGlow)"/>
        <!-- 달 표면 크레이터 -->
        <circle cx="60" cy="50" r="8" fill="#c7d2fe" opacity="0.5"/>
        <circle cx="52" cy="85" r="6" fill="#e0e7ff" opacity="0.4"/>
        <circle cx="62" cy="120" r="7" fill="#c7d2fe" opacity="0.5"/>
        <circle cx="55" cy="155" r="5" fill="#e0e7ff" opacity="0.4"/>
        <!-- 달빛 반짝임 -->
        <circle cx="70" cy="40" r="2" fill="#ffffff" class="moon-glow"/>
        <circle cx="48" cy="70" r="1.5" fill="#ffffff" class="moon-glow" style="animation-delay:0.3s"/>
        <circle cx="72" cy="100" r="2" fill="#ffffff" class="moon-glow" style="animation-delay:0.6s"/>
        <circle cx="50" cy="140" r="1.5" fill="#ffffff" class="moon-glow" style="animation-delay:0.9s"/>
        <!-- 가드 - 달 모양 -->
        <path d="M20,200 Q30,180 55,185 Q80,180 90,200 Q80,210 55,205 Q30,210 20,200" fill="url(#silver43)" stroke="#64748b" stroke-width="2"/>
        <!-- 중앙 문스톤 -->
        <circle cx="55" cy="198" r="10" fill="url(#moon43)" stroke="#818cf8" stroke-width="1" class="moon-glow"/>
        <circle cx="52" cy="195" r="3" fill="#ffffff" opacity="0.7"/>
        <!-- 은색 손잡이 -->
        <rect x="47" y="212" width="16" height="50" rx="4" fill="url(#silver43)" stroke="#64748b" stroke-width="1"/>
        <!-- 달 문양 -->
        <path d="M55,225 Q62,230 55,240 Q48,230 55,225" fill="#c7d2fe" opacity="0.7"/>
        <path d="M55,245 Q62,250 55,260 Q48,250 55,245" fill="#e0e7ff" opacity="0.6"/>
        <!-- 폼멜 - 보름달 -->
        <circle cx="55" cy="275" r="14" fill="url(#moon43)" stroke="#818cf8" stroke-width="1" filter="url(#moonGlow)"/>
        <circle cx="52" cy="272" r="4" fill="#ffffff" opacity="0.5"/>
        <circle cx="58" cy="278" r="3" fill="#e0e7ff" opacity="0.4"/>
      </svg>
      <div class="weapon-name">달빛 초승검</div>
      <div class="weapon-desc">🌙 달의 여신의 축복</div>
    </div>
    
    <!-- Lv.44 태양 검 (Solar Blade) -->
    <div class="weapon-card legendary">
      <div class="level-badge">Lv.44</div>
      <svg width="130" height="320" viewBox="0 0 130 320">
        <defs>
          <linearGradient id="sun44" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#fefce8"/>
            <stop offset="30%" style="stop-color:#fef08a"/>
            <stop offset="70%" style="stop-color:#fbbf24"/>
            <stop offset="100%" style="stop-color:#f59e0b"/>
          </linearGradient>
          <linearGradient id="sunfire44" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" style="stop-color:#f59e0b"/>
            <stop offset="50%" style="stop-color:#fbbf24"/>
            <stop offset="100%" style="stop-color:#fef3c7"/>
          </linearGradient>
          <filter id="sunGlow">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 태양 광선들 -->
        <line x1="65" y1="10" x2="65" y2="-15" stroke="#fef08a" stroke-width="4" class="sun-ray"/>
        <line x1="95" y1="30" x2="115" y2="15" stroke="#fbbf24" stroke-width="3" class="sun-ray" style="animation-delay:0.2s"/>
        <line x1="35" y1="30" x2="15" y2="15" stroke="#fbbf24" stroke-width="3" class="sun-ray" style="animation-delay:0.4s"/>
        <line x1="105" y1="70" x2="125" y2="65" stroke="#fef08a" stroke-width="3" class="sun-ray" style="animation-delay:0.1s"/>
        <line x1="25" y1="70" x2="5" y2="65" stroke="#fef08a" stroke-width="3" class="sun-ray" style="animation-delay:0.3s"/>
        <line x1="100" y1="120" x2="118" y2="125" stroke="#fbbf24" stroke-width="2" class="sun-ray" style="animation-delay:0.5s"/>
        <line x1="30" y1="120" x2="12" y2="125" stroke="#fbbf24" stroke-width="2" class="sun-ray" style="animation-delay:0.6s"/>
        <!-- 태양 오라 -->
        <ellipse cx="65" cy="100" rx="45" ry="85" fill="#fbbf24" opacity="0.12" class="pulse"/>
        <!-- 불꽃 형태 검날 -->
        <path d="M65,8 L80,40 Q90,60 82,90 Q92,120 80,150 Q88,170 65,195 Q42,170 50,150 Q38,120 48,90 Q40,60 50,40 Z" fill="url(#sun44)" stroke="#d97706" stroke-width="1" filter="url(#sunGlow)"/>
        <!-- 내부 불꽃 패턴 -->
        <path d="M65,30 Q72,60 65,95 Q72,130 65,170" stroke="#fefce8" stroke-width="4" fill="none" opacity="0.7"/>
        <!-- 태양 문양 -->
        <circle cx="65" cy="80" r="15" fill="none" stroke="#fef3c7" stroke-width="2" opacity="0.6"/>
        <circle cx="65" cy="80" r="8" fill="#fef3c7" opacity="0.5" class="pulse"/>
        <!-- 가드 - 태양 광환 -->
        <ellipse cx="65" cy="210" rx="35" ry="18" fill="url(#sunfire44)" stroke="#d97706" stroke-width="2"/>
        <!-- 광환 광선 -->
        <line x1="30" y1="210" x2="18" y2="210" stroke="#fef08a" stroke-width="3" class="sun-ray"/>
        <line x1="100" y1="210" x2="112" y2="210" stroke="#fef08a" stroke-width="3" class="sun-ray" style="animation-delay:0.3s"/>
        <!-- 중앙 토파즈 -->
        <circle cx="65" cy="210" r="12" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
        <circle cx="62" cy="207" r="4" fill="#fef3c7" opacity="0.8"/>
        <!-- 황금 손잡이 -->
        <rect x="55" y="230" width="20" height="48" rx="4" fill="url(#sunfire44)" stroke="#b45309" stroke-width="1"/>
        <!-- 태양 각인 -->
        <circle cx="65" cy="248" r="6" fill="none" stroke="#fef3c7" stroke-width="2"/>
        <circle cx="65" cy="248" r="3" fill="#fef3c7"/>
        <!-- 폼멜 - 태양 -->
        <circle cx="65" cy="292" r="16" fill="url(#sun44)" stroke="#d97706" stroke-width="2" filter="url(#sunGlow)"/>
        <!-- 폼멜 광선 -->
        <line x1="65" y1="274" x2="65" y2="268" stroke="#fef08a" stroke-width="2"/>
        <line x1="65" y1="310" x2="65" y2="316" stroke="#fef08a" stroke-width="2"/>
        <line x1="47" y1="292" x2="41" y2="292" stroke="#fef08a" stroke-width="2"/>
        <line x1="83" y1="292" x2="89" y2="292" stroke="#fef08a" stroke-width="2"/>
        <circle cx="65" cy="292" r="6" fill="#fefce8"/>
      </svg>
      <div class="weapon-name">태양신의 검</div>
      <div class="weapon-desc">☀️ 태양의 불꽃을 담은 검</div>
    </div>
    
    <!-- Lv.45 자연/나무 검 (Nature's Blade) -->
    <div class="weapon-card legendary">
      <div class="level-badge">Lv.45</div>
      <svg class="float" width="120" height="320" viewBox="0 0 120 320">
        <defs>
          <linearGradient id="wood45" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#78350f"/>
            <stop offset="50%" style="stop-color:#a16207"/>
            <stop offset="100%" style="stop-color:#713f12"/>
          </linearGradient>
          <linearGradient id="leaf45" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#86efac"/>
            <stop offset="50%" style="stop-color:#22c55e"/>
            <stop offset="100%" style="stop-color:#15803d"/>
          </linearGradient>
        </defs>
        <!-- 떨어지는 잎 -->
        <path d="M85,30 Q90,35 85,40 Q80,35 85,30" fill="#86efac" class="feather-fall"/>
        <path d="M30,80 Q35,85 30,90 Q25,85 30,80" fill="#4ade80" class="feather-fall" style="animation-delay:1s"/>
        <path d="M95,130 Q100,135 95,140 Q90,135 95,130" fill="#22c55e" class="feather-fall" style="animation-delay:0.5s"/>
        <!-- 나무 검날 - 가지 형태 -->
        <path d="M60,10 Q75,40 70,80 Q78,120 68,160 L60,180 L52,160 Q42,120 50,80 Q45,40 60,10" fill="url(#wood45)" stroke="#451a03" stroke-width="2"/>
        <!-- 나무 결 -->
        <path d="M55,30 Q58,60 55,100 Q58,140 55,170" stroke="#451a03" stroke-width="1" fill="none" opacity="0.5"/>
        <path d="M65,25 Q62,55 65,95 Q62,135 65,165" stroke="#a16207" stroke-width="1" fill="none" opacity="0.4"/>
        <!-- 가지들 -->
        <path d="M70,50 Q85,45 95,55 Q85,52 75,58" fill="url(#wood45)" stroke="#451a03" stroke-width="1"/>
        <path d="M50,70 Q35,65 25,75 Q35,72 45,78" fill="url(#wood45)" stroke="#451a03" stroke-width="1"/>
        <path d="M68,110 Q80,108 88,118 Q80,114 72,120" fill="url(#wood45)" stroke="#451a03" stroke-width="1"/>
        <path d="M52,140 Q42,138 35,148 Q42,144 50,150" fill="url(#wood45)" stroke="#451a03" stroke-width="1"/>
        <!-- 잎사귀들 -->
        <ellipse cx="95" cy="50" rx="8" ry="5" fill="url(#leaf45)" class="leaf-sway" transform="rotate(30 95 50)"/>
        <ellipse cx="25" cy="70" rx="10" ry="6" fill="url(#leaf45)" class="leaf-sway" style="animation-delay:0.3s" transform="rotate(-20 25 70)"/>
        <ellipse cx="88" cy="115" rx="7" ry="4" fill="url(#leaf45)" class="leaf-sway" style="animation-delay:0.6s" transform="rotate(40 88 115)"/>
        <ellipse cx="35" cy="145" rx="9" ry="5" fill="url(#leaf45)" class="leaf-sway" style="animation-delay:0.9s" transform="rotate(-30 35 145)"/>
        <!-- 꽃 -->
        <g transform="translate(90,85)">
          <ellipse cx="0" cy="-6" rx="4" ry="6" fill="#fda4af"/>
          <ellipse cx="5" cy="-2" rx="4" ry="6" fill="#fb7185" transform="rotate(72)"/>
          <ellipse cx="3" cy="5" rx="4" ry="6" fill="#fda4af" transform="rotate(144)"/>
          <ellipse cx="-3" cy="5" rx="4" ry="6" fill="#fb7185" transform="rotate(216)"/>
          <ellipse cx="-5" cy="-2" rx="4" ry="6" fill="#fda4af" transform="rotate(288)"/>
          <circle cx="0" cy="0" r="4" fill="#fbbf24"/>
        </g>
        <!-- 가드 - 뿌리 -->
        <path d="M20,195 Q10,185 25,175 Q20,188 40,190 L60,200 L80,190 Q100,188 95,175 Q110,185 100,195 Q85,210 60,215 Q35,210 20,195" fill="url(#wood45)" stroke="#451a03" stroke-width="2"/>
        <!-- 뿌리 디테일 -->
        <path d="M30,200 Q20,210 15,225" stroke="#713f12" stroke-width="3" fill="none"/>
        <path d="M90,200 Q100,210 105,225" stroke="#713f12" stroke-width="3" fill="none"/>
        <!-- 중앙 에메랄드 -->
        <circle cx="60" cy="200" r="10" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
        <circle cx="57" cy="197" r="3" fill="#86efac" opacity="0.7"/>
        <!-- 나무 손잡이 + 덩굴 -->
        <rect x="50" y="218" width="20" height="50" rx="5" fill="url(#wood45)" stroke="#451a03" stroke-width="1"/>
        <!-- 감긴 덩굴 -->
        <path d="M50,225 Q55,230 50,238 Q55,245 50,252 Q55,260 50,268" stroke="#22c55e" stroke-width="3" fill="none"/>
        <path d="M70,228 Q65,235 70,242 Q65,250 70,258 Q65,265 70,272" stroke="#15803d" stroke-width="2" fill="none"/>
        <!-- 폼멜 - 씨앗/열매 -->
        <ellipse cx="60" cy="282" rx="14" ry="18" fill="url(#wood45)" stroke="#451a03" stroke-width="2"/>
        <path d="M60,268 Q65,275 60,285 Q55,275 60,268" fill="#a16207" opacity="0.5"/>
      </svg>
      <div class="weapon-name">세계수의 가지</div>
      <div class="weapon-desc">🌿 대자연의 생명력</div>
    </div>
    
    <!-- Lv.46 암흑 검 (Shadow Blade) -->
    <div class="weapon-card mythic">
      <div class="level-badge">Lv.46</div>
      <svg width="110" height="320" viewBox="0 0 110 320">
        <defs>
          <linearGradient id="shadow46" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#1e1b4b"/>
            <stop offset="50%" style="stop-color:#0f172a"/>
            <stop offset="100%" style="stop-color:#020617"/>
          </linearGradient>
          <linearGradient id="darkPurple46" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#4c1d95"/>
            <stop offset="50%" style="stop-color:#6b21a8"/>
            <stop offset="100%" style="stop-color:#3b0764"/>
          </linearGradient>
          <filter id="shadowBlur">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 어둠 파동 -->
        <ellipse cx="55" cy="100" rx="40" ry="80" fill="#4c1d95" opacity="0.1" class="pulse"/>
        <!-- 그림자 파편 -->
        <path d="M30,40 Q35,50 25,60" stroke="#6b21a8" stroke-width="3" fill="none" opacity="0.4" class="pulse"/>
        <path d="M80,70 Q85,80 75,90" stroke="#4c1d95" stroke-width="3" fill="none" opacity="0.3" class="pulse" style="animation-delay:0.5s"/>
        <path d="M25,120 Q30,130 20,140" stroke="#6b21a8" stroke-width="2" fill="none" opacity="0.4" class="pulse" style="animation-delay:1s"/>
        <!-- 어둠의 검날 - 연기처럼 -->
        <path d="M55,10 Q75,30 68,60 Q80,90 65,120 Q75,150 55,185 Q35,150 45,120 Q30,90 42,60 Q35,30 55,10" fill="url(#shadow46)" stroke="#6b21a8" stroke-width="1" filter="url(#shadowBlur)"/>
        <!-- 내부 어둠 소용돌이 -->
        <path d="M55,30 Q65,50 55,75 Q45,100 55,130 Q65,155 55,175" stroke="#4c1d95" stroke-width="4" fill="none" opacity="0.6"/>
        <path d="M50,40 Q40,60 50,90 Q60,120 50,150" stroke="#6b21a8" stroke-width="2" fill="none" opacity="0.4"/>
        <!-- 붉은 눈 -->
        <ellipse cx="55" cy="70" rx="10" ry="6" fill="#1e1b4b"/>
        <ellipse cx="55" cy="70" rx="6" ry="4" fill="#dc2626" class="pulse"/>
        <ellipse cx="55" cy="70" rx="2" ry="2" fill="#fef2f2"/>
        <!-- 가드 - 악마 뿔 -->
        <path d="M15,195 Q5,180 20,165 Q15,180 35,188 L55,200 L75,188 Q95,180 90,165 Q105,180 95,195 L55,210 Z" fill="url(#darkPurple46)" stroke="#4c1d95" stroke-width="2"/>
        <!-- 뿔 끝 -->
        <circle cx="20" cy="168" r="3" fill="#dc2626" class="pulse"/>
        <circle cx="90" cy="168" r="3" fill="#dc2626" class="pulse"/>
        <!-- 중앙 블랙 다이아 -->
        <polygon points="55,192 65,205 55,220 45,205" fill="#0f172a" stroke="#6b21a8" stroke-width="1"/>
        <polygon points="55,198 60,205 55,214 50,205" fill="#1e1b4b" opacity="0.7"/>
        <!-- 손잡이 - 어둠 덮임 -->
        <rect x="46" y="218" width="18" height="48" rx="4" fill="url(#shadow46)" stroke="#4c1d95" stroke-width="1"/>
        <!-- 그림자 흐름 -->
        <path d="M46,230 Q55,235 46,245 Q55,250 46,260" stroke="#6b21a8" stroke-width="2" fill="none" opacity="0.5"/>
        <!-- 폼멜 - 허공의 구체 -->
        <circle cx="55" cy="280" r="15" fill="url(#shadow46)" stroke="#6b21a8" stroke-width="2" filter="url(#shadowBlur)"/>
        <circle cx="55" cy="280" r="8" fill="#0f172a"/>
        <circle cx="55" cy="280" r="3" fill="#dc2626" class="pulse"/>
      </svg>
      <div class="weapon-name">심연의 칼날</div>
      <div class="weapon-desc">🌑 빛조차 삼키는 어둠</div>
    </div>
    
    <!-- Lv.47 천사 검 (Angelic Blade) -->
    <div class="weapon-card mythic">
      <div class="level-badge">Lv.47</div>
      <svg width="130" height="320" viewBox="0 0 130 320">
        <defs>
          <linearGradient id="holy47" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#fefce8"/>
            <stop offset="50%" style="stop-color:#ffffff"/>
            <stop offset="100%" style="stop-color:#fef9c3"/>
          </linearGradient>
          <linearGradient id="gold47" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#fbbf24"/>
            <stop offset="50%" style="stop-color:#fcd34d"/>
            <stop offset="100%" style="stop-color:#b45309"/>
          </linearGradient>
          <filter id="angelGlow">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 떨어지는 깃털들 -->
        <path d="M30,50 Q35,55 30,65 Q28,55 30,50" fill="#fefce8" class="feather-fall"/>
        <path d="M100,80 Q105,85 100,95 Q98,85 100,80" fill="#ffffff" class="feather-fall" style="animation-delay:0.7s"/>
        <path d="M25,140 Q30,145 25,155 Q23,145 25,140" fill="#fef9c3" class="feather-fall" style="animation-delay:1.4s"/>
        <!-- 신성한 오라 -->
        <ellipse cx="65" cy="100" rx="50" ry="90" fill="#fef08a" opacity="0.08" class="holy-pulse"/>
        <!-- 성스러운 검날 -->
        <path d="M65,5 L82,40 L85,100 L80,150 L65,190 L50,150 L45,100 L48,40 Z" fill="url(#holy47)" stroke="#d97706" stroke-width="1" filter="url(#angelGlow)"/>
        <!-- 십자가 문양 -->
        <line x1="65" y1="30" x2="65" y2="170" stroke="#fbbf24" stroke-width="3" opacity="0.7"/>
        <line x1="50" y1="80" x2="80" y2="80" stroke="#fbbf24" stroke-width="3" opacity="0.7"/>
        <!-- 빛 반짝임 -->
        <circle cx="65" cy="50" r="3" fill="#ffffff" class="divine-light"/>
        <circle cx="65" cy="120" r="2.5" fill="#ffffff" class="divine-light" style="animation-delay:0.5s"/>
        <!-- 가드 - 천사 날개 -->
        <!-- 왼쪽 날개 -->
        <path d="M10,205 Q0,185 15,170 Q10,190 25,195 Q15,200 30,205 Q20,210 35,215 L65,220" fill="url(#holy47)" stroke="#d97706" stroke-width="1"/>
        <!-- 날개 깃털 디테일 -->
        <path d="M18,185 Q12,190 20,195" stroke="#fbbf24" stroke-width="1" fill="none"/>
        <path d="M25,195 Q18,200 28,205" stroke="#fbbf24" stroke-width="1" fill="none"/>
        <!-- 오른쪽 날개 -->
        <path d="M120,205 Q130,185 115,170 Q120,190 105,195 Q115,200 100,205 Q110,210 95,215 L65,220" fill="url(#holy47)" stroke="#d97706" stroke-width="1"/>
        <path d="M112,185 Q118,190 110,195" stroke="#fbbf24" stroke-width="1" fill="none"/>
        <path d="M105,195 Q112,200 102,205" stroke="#fbbf24" stroke-width="1" fill="none"/>
        <!-- 중앙 성스러운 보석 -->
        <circle cx="65" cy="210" r="12" fill="url(#gold47)" stroke="#92400e" stroke-width="2"/>
        <polygon points="65,200 72,210 65,220 58,210" fill="#ffffff" opacity="0.8"/>
        <circle cx="63" cy="207" r="3" fill="#ffffff"/>
        <!-- 황금 손잡이 -->
        <rect x="55" y="232" width="20" height="45" rx="4" fill="url(#gold47)" stroke="#92400e" stroke-width="1"/>
        <!-- 십자가 -->
        <rect x="63" y="240" width="4" height="30" fill="#ffffff" opacity="0.7"/>
        <rect x="57" y="252" width="16" height="4" fill="#ffffff" opacity="0.7"/>
        <!-- 폼멜 - 후광 -->
        <circle cx="65" cy="292" r="16" fill="url(#holy47)" stroke="#d97706" stroke-width="2" filter="url(#angelGlow)"/>
        <!-- 후광 광선 -->
        <line x1="65" y1="273" x2="65" y2="267" stroke="#fbbf24" stroke-width="2" class="divine-light"/>
        <line x1="65" y1="311" x2="65" y2="317" stroke="#fbbf24" stroke-width="2" class="divine-light"/>
        <line x1="46" y1="292" x2="40" y2="292" stroke="#fbbf24" stroke-width="2" class="divine-light"/>
        <line x1="84" y1="292" x2="90" y2="292" stroke="#fbbf24" stroke-width="2" class="divine-light"/>
        <circle cx="65" cy="292" r="6" fill="#ffffff"/>
      </svg>
      <div class="weapon-name">천사의 깃검</div>
      <div class="weapon-desc">👼 천상의 축복을 받은 검</div>
    </div>
    
    <!-- Lv.48 악마 검 (Demonic Blade) -->
    <div class="weapon-card mythic">
      <div class="level-badge">Lv.48</div>
      <svg width="120" height="320" viewBox="0 0 120 320">
        <defs>
          <linearGradient id="demon48" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#450a0a"/>
            <stop offset="50%" style="stop-color:#7f1d1d"/>
            <stop offset="100%" style="stop-color:#450a0a"/>
          </linearGradient>
          <linearGradient id="hellfire48" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" style="stop-color:#7f1d1d"/>
            <stop offset="50%" style="stop-color:#dc2626"/>
            <stop offset="100%" style="stop-color:#fbbf24"/>
          </linearGradient>
          <filter id="demonGlow">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 지옥불 파티클 -->
        <circle cx="50" cy="20" r="4" fill="#dc2626" opacity="0.7" class="pulse"/>
        <circle cx="70" cy="50" r="3" fill="#f97316" opacity="0.6" class="pulse" style="animation-delay:0.3s"/>
        <circle cx="45" cy="90" r="4" fill="#fbbf24" opacity="0.5" class="pulse" style="animation-delay:0.6s"/>
        <!-- 악마 검날 - 뿔/가시 형태 -->
        <path d="M60,5 L75,30 L85,35 L70,50 L80,80 L68,95 L78,130 L65,150 L72,180 L60,200 L48,180 L55,150 L42,130 L52,95 L40,80 L50,50 L35,35 L45,30 Z" fill="url(#demon48)" stroke="#991b1b" stroke-width="2"/>
        <!-- 악마 문양/균열 -->
        <path d="M60,30 L62,60 L58,100 L62,140 L60,180" stroke="url(#hellfire48)" stroke-width="4" fill="none" filter="url(#demonGlow)" class="demon-pulse"/>
        <!-- 악마 눈 -->
        <ellipse cx="60" cy="70" rx="12" ry="8" fill="#0f0f0f" stroke="#dc2626" stroke-width="2"/>
        <ellipse cx="60" cy="70" rx="5" ry="4" fill="#dc2626" class="pulse"/>
        <ellipse cx="60" cy="70" rx="2" ry="2" fill="#fbbf24"/>
        <!-- 가드 - 악마 얼굴 -->
        <path d="M15,210 Q5,195 20,180 Q18,200 40,205 L60,215 L80,205 Q102,200 100,180 Q115,195 105,210 L60,225 Z" fill="url(#demon48)" stroke="#991b1b" stroke-width="2"/>
        <!-- 뿔 -->
        <path d="M25,200 Q15,180 10,160 Q20,175 30,195" fill="url(#demon48)" stroke="#991b1b" stroke-width="1"/>
        <path d="M95,200 Q105,180 110,160 Q100,175 90,195" fill="url(#demon48)" stroke="#991b1b" stroke-width="1"/>
        <!-- 악마 눈 (가드) -->
        <ellipse cx="40" cy="205" rx="6" ry="4" fill="#0f0f0f"/>
        <circle cx="40" cy="205" r="2" fill="#dc2626" class="pulse"/>
        <ellipse cx="80" cy="205" rx="6" ry="4" fill="#0f0f0f"/>
        <circle cx="80" cy="205" r="2" fill="#dc2626" class="pulse"/>
        <!-- 입 -->
        <path d="M50,218 L55,222 L60,218 L65,222 L70,218" stroke="#dc2626" stroke-width="2" fill="none"/>
        <!-- 손잡이 - 척추/뼈 -->
        <rect x="50" y="228" width="20" height="45" rx="2" fill="url(#demon48)" stroke="#991b1b" stroke-width="1"/>
        <!-- 척추 마디 -->
        <ellipse cx="60" cy="238" rx="8" ry="5" fill="#7f1d1d"/>
        <ellipse cx="60" cy="253" rx="8" ry="5" fill="#7f1d1d"/>
        <ellipse cx="60" cy="268" rx="8" ry="5" fill="#7f1d1d"/>
        <!-- 폼멜 - 악마 해골 -->
        <ellipse cx="60" cy="290" rx="16" ry="14" fill="url(#demon48)" stroke="#991b1b" stroke-width="2"/>
        <ellipse cx="53" cy="287" rx="4" ry="5" fill="#0f0f0f"/>
        <ellipse cx="67" cy="287" rx="4" ry="5" fill="#0f0f0f"/>
        <circle cx="53" cy="287" r="2" fill="#dc2626" class="pulse"/>
        <circle cx="67" cy="287" r="2" fill="#dc2626" class="pulse"/>
        <path d="M55,298 L60,302 L65,298" fill="#0f0f0f"/>
      </svg>
      <div class="weapon-name">지옥의 마검</div>
      <div class="weapon-desc">😈 악마의 영혼이 깃든 검</div>
    </div>
    
    <!-- Lv.49 우주 검 (Cosmic Blade) -->
    <div class="weapon-card mythic">
      <div class="level-badge">Lv.49</div>
      <svg width="120" height="320" viewBox="0 0 120 320">
        <defs>
          <linearGradient id="cosmic49" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#0c0a3e"/>
            <stop offset="30%" style="stop-color:#1e1b4b"/>
            <stop offset="70%" style="stop-color:#312e81"/>
            <stop offset="100%" style="stop-color:#1e1b4b"/>
          </linearGradient>
          <linearGradient id="nebula49" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#c084fc"/>
            <stop offset="50%" style="stop-color:#ec4899"/>
            <stop offset="100%" style="stop-color:#6366f1"/>
          </linearGradient>
          <filter id="cosmicGlow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 회전하는 별들 -->
        <g class="cosmic-swirl" style="transform-origin: 60px 100px;">
          <circle cx="35" cy="50" r="1.5" fill="#ffffff" class="star-twinkle"/>
          <circle cx="85" cy="70" r="2" fill="#fef08a" class="star-twinkle" style="animation-delay:0.3s"/>
          <circle cx="30" cy="110" r="1" fill="#ffffff" class="star-twinkle" style="animation-delay:0.6s"/>
          <circle cx="90" cy="130" r="1.5" fill="#c4b5fd" class="star-twinkle" style="animation-delay:0.9s"/>
          <circle cx="40" cy="160" r="2" fill="#fef08a" class="star-twinkle" style="animation-delay:1.2s"/>
          <circle cx="80" cy="40" r="1" fill="#ffffff" class="star-twinkle" style="animation-delay:0.4s"/>
        </g>
        <!-- 우주 검날 -->
        <path d="M60,5 L78,40 L82,100 L78,155 L60,195 L42,155 L38,100 L42,40 Z" fill="url(#cosmic49)" stroke="#6366f1" stroke-width="1" filter="url(#cosmicGlow)"/>
        <!-- 성운 -->
        <ellipse cx="60" cy="70" rx="15" ry="20" fill="url(#nebula49)" opacity="0.3"/>
        <ellipse cx="55" cy="120" rx="12" ry="18" fill="#c084fc" opacity="0.25"/>
        <!-- 별들 (검날 내부) -->
        <circle cx="55" cy="40" r="2" fill="#ffffff" class="star-twinkle"/>
        <circle cx="65" cy="60" r="1.5" fill="#fef08a" class="star-twinkle" style="animation-delay:0.2s"/>
        <circle cx="52" cy="85" r="2.5" fill="#ffffff" class="star-twinkle" style="animation-delay:0.4s"/>
        <circle cx="68" cy="105" r="1.5" fill="#c4b5fd" class="star-twinkle" style="animation-delay:0.6s"/>
        <circle cx="55" cy="130" r="2" fill="#ffffff" class="star-twinkle" style="animation-delay:0.8s"/>
        <circle cx="62" cy="155" r="1.5" fill="#fef08a" class="star-twinkle" style="animation-delay:1s"/>
        <!-- 은하 -->
        <ellipse cx="60" cy="95" rx="18" ry="8" fill="none" stroke="#c4b5fd" stroke-width="1.5" opacity="0.5" transform="rotate(-30 60 95)"/>
        <circle cx="60" cy="95" r="3" fill="#ffffff" class="pulse"/>
        <!-- 가드 - 토성 링 -->
        <ellipse cx="60" cy="210" rx="40" ry="12" fill="none" stroke="url(#nebula49)" stroke-width="3" opacity="0.7"/>
        <ellipse cx="60" cy="210" rx="30" ry="8" fill="none" stroke="#c4b5fd" stroke-width="2" opacity="0.5"/>
        <circle cx="60" cy="210" r="15" fill="url(#cosmic49)" stroke="#6366f1" stroke-width="2"/>
        <circle cx="60" cy="210" r="6" fill="#c084fc" class="pulse"/>
        <!-- 손잡이 - 우주 -->
        <rect x="50" y="228" width="20" height="45" rx="5" fill="url(#cosmic49)" stroke="#6366f1" stroke-width="1"/>
        <!-- 작은 별들 -->
        <circle cx="55" cy="240" r="1" fill="#ffffff" class="star-twinkle"/>
        <circle cx="65" cy="255" r="1.5" fill="#fef08a" class="star-twinkle" style="animation-delay:0.5s"/>
        <circle cx="55" cy="268" r="1" fill="#ffffff" class="star-twinkle" style="animation-delay:1s"/>
        <!-- 폼멜 - 블랙홀 -->
        <circle cx="60" cy="288" r="16" fill="#0c0a3e" stroke="#6366f1" stroke-width="2"/>
        <!-- 사건의 지평선 -->
        <circle cx="60" cy="288" r="12" fill="none" stroke="#c084fc" stroke-width="1" opacity="0.5" class="rotate"/>
        <circle cx="60" cy="288" r="8" fill="none" stroke="#ec4899" stroke-width="1" opacity="0.6" class="rotate-reverse"/>
        <circle cx="60" cy="288" r="4" fill="#1e1b4b"/>
        <circle cx="60" cy="288" r="1" fill="#ffffff"/>
      </svg>
      <div class="weapon-name">우주의 심연</div>
      <div class="weapon-desc">🌌 은하를 품은 검</div>
    </div>
    
    <!-- Lv.50 신의 검 (Divine Blade) -->
    <div class="weapon-card mythic">
      <div class="level-badge">Lv.50</div>
      <svg width="140" height="320" viewBox="0 0 140 320">
        <defs>
          <linearGradient id="divine50" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#fefce8"/>
            <stop offset="25%" style="stop-color:#ffffff"/>
            <stop offset="50%" style="stop-color:#fef9c3"/>
            <stop offset="75%" style="stop-color:#ffffff"/>
            <stop offset="100%" style="stop-color:#fefce8"/>
          </linearGradient>
          <linearGradient id="divineGold50" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#f59e0b"/>
            <stop offset="50%" style="stop-color:#fbbf24"/>
            <stop offset="100%" style="stop-color:#d97706"/>
          </linearGradient>
          <linearGradient id="rainbow50" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#ef4444"/>
            <stop offset="20%" style="stop-color:#f59e0b"/>
            <stop offset="40%" style="stop-color:#22c55e"/>
            <stop offset="60%" style="stop-color:#3b82f6"/>
            <stop offset="80%" style="stop-color:#8b5cf6"/>
            <stop offset="100%" style="stop-color:#ec4899"/>
          </linearGradient>
          <filter id="divineGlow50">
            <feGaussianBlur stdDeviation="6" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 신성한 대오라 -->
        <ellipse cx="70" cy="120" rx="60" ry="110" fill="#fef08a" opacity="0.1" class="holy-pulse"/>
        <ellipse cx="70" cy="120" rx="45" ry="85" fill="#fbbf24" opacity="0.08" class="holy-pulse" style="animation-delay:0.5s"/>
        <!-- 무지개 빛줄기들 -->
        <line x1="70" y1="0" x2="70" y2="-30" stroke="url(#rainbow50)" stroke-width="4" class="divine-light"/>
        <line x1="110" y1="30" x2="135" y2="10" stroke="url(#rainbow50)" stroke-width="3" class="divine-light" style="animation-delay:0.1s"/>
        <line x1="30" y1="30" x2="5" y2="10" stroke="url(#rainbow50)" stroke-width="3" class="divine-light" style="animation-delay:0.2s"/>
        <line x1="125" y1="80" x2="145" y2="75" stroke="url(#rainbow50)" stroke-width="2" class="divine-light" style="animation-delay:0.3s"/>
        <line x1="15" y1="80" x2="-5" y2="75" stroke="url(#rainbow50)" stroke-width="2" class="divine-light" style="animation-delay:0.4s"/>
        <line x1="120" y1="140" x2="140" y2="145" stroke="url(#rainbow50)" stroke-width="2" class="divine-light" style="animation-delay:0.5s"/>
        <line x1="20" y1="140" x2="0" y2="145" stroke="url(#rainbow50)" stroke-width="2" class="divine-light" style="animation-delay:0.6s"/>
        <!-- 신성 검날 -->
        <path d="M70,0 L92,40 L98,110 L92,170 L70,215 L48,170 L42,110 L48,40 Z" fill="url(#divine50)" stroke="#d97706" stroke-width="2" filter="url(#divineGlow50)"/>
        <!-- 신성 문양 -->
        <circle cx="70" cy="60" r="15" fill="none" stroke="#fbbf24" stroke-width="2"/>
        <polygon points="70,48 74,56 83,58 76,65 78,74 70,69 62,74 64,65 57,58 66,56" fill="#fbbf24" opacity="0.8" class="pulse"/>
        <circle cx="70" cy="120" r="20" fill="none" stroke="#fbbf24" stroke-width="2"/>
        <line x1="70" y1="100" x2="70" y2="140" stroke="#fbbf24" stroke-width="3"/>
        <line x1="50" y1="120" x2="90" y2="120" stroke="#fbbf24" stroke-width="3"/>
        <!-- 검끝 빛 -->
        <polygon points="70,0 75,15 70,30 65,15" fill="#ffffff" class="divine-light"/>
        <!-- 가드 - 천상의 날개 + 원환 -->
        <!-- 큰 원환 -->
        <ellipse cx="70" cy="225" rx="50" ry="15" fill="none" stroke="url(#divineGold50)" stroke-width="4" opacity="0.8"/>
        <!-- 왼쪽 큰 날개 -->
        <path d="M0,230 Q-10,200 20,180 Q10,205 30,210 Q15,218 35,222 Q20,228 40,232 L70,240" fill="url(#divine50)" stroke="#d97706" stroke-width="1"/>
        <!-- 오른쪽 큰 날개 -->
        <path d="M140,230 Q150,200 120,180 Q130,205 110,210 Q125,218 105,222 Q120,228 100,232 L70,240" fill="url(#divine50)" stroke="#d97706" stroke-width="1"/>
        <!-- 깃털 디테일 -->
        <path d="M15,200 Q10,210 20,215" stroke="#fbbf24" stroke-width="1" fill="none"/>
        <path d="M25,212 Q18,220 30,225" stroke="#fbbf24" stroke-width="1" fill="none"/>
        <path d="M125,200 Q130,210 120,215" stroke="#fbbf24" stroke-width="1" fill="none"/>
        <path d="M115,212 Q122,220 110,225" stroke="#fbbf24" stroke-width="1" fill="none"/>
        <!-- 중앙 신성 보석 -->
        <polygon points="70,218 85,235 70,255 55,235" fill="#ffffff" stroke="#fbbf24" stroke-width="2" filter="url(#divineGlow50)"/>
        <polygon points="70,225 78,235 70,248 62,235" fill="#fef9c3" opacity="0.8" class="divine-light"/>
        <!-- 좌우 보석 -->
        <circle cx="40" cy="230" r="6" fill="#ef4444" stroke="#991b1b" stroke-width="1"/>
        <circle cx="100" cy="230" r="6" fill="#3b82f6" stroke="#1e40af" stroke-width="1"/>
        <circle cx="25" cy="225" r="4" fill="#22c55e" stroke="#15803d" stroke-width="1"/>
        <circle cx="115" cy="225" r="4" fill="#a855f7" stroke="#6b21a8" stroke-width="1"/>
        <!-- 신성한 손잡이 -->
        <rect x="58" y="258" width="24" height="40" rx="5" fill="url(#divineGold50)" stroke="#92400e" stroke-width="2"/>
        <!-- 손잡이 문양 -->
        <line x1="70" y1="262" x2="70" y2="294" stroke="#fefce8" stroke-width="4"/>
        <line x1="60" y1="278" x2="80" y2="278" stroke="#fefce8" stroke-width="4"/>
        <!-- 폼멜 - 신의 눈 -->
        <ellipse cx="70" cy="312" rx="18" ry="14" fill="url(#divineGold50)" stroke="#92400e" stroke-width="2" filter="url(#divineGlow50)"/>
        <ellipse cx="70" cy="312" rx="10" ry="8" fill="#fefce8"/>
        <ellipse cx="70" cy="312" rx="5" ry="4" fill="#fbbf24" class="pulse"/>
        <ellipse cx="70" cy="312" rx="2" ry="1.5" fill="#ffffff"/>
      </svg>
      <div class="weapon-name">⭐ 창세의 신검 ⭐</div>
      <div class="weapon-desc">👑 세계를 창조한 신의 검</div>
    </div>
    
  </div>
  
  <div class="changes" style="margin-top:50px; background:rgba(0,0,0,0.6); border-radius:20px; padding:30px; max-width:1100px; margin-left:auto; margin-right:auto;">
    <h3 style="color:#fbbf24; margin-bottom:20px; font-size:20px;">📋 각 무기별 고유 컨셉</h3>
    <ul style="color:#94a3b8; padding-left:20px; line-height:2.2;">
      <li><span style="color:#f59e0b; font-weight:bold;">Lv.41:</span> ⚙️ 시간의 톱니검 - 회전하는 기어, 압력 게이지</li>
      <li><span style="color:#f59e0b; font-weight:bold;">Lv.42:</span> 🧪 부식의 검 - 녹아내리는 산성, 부식 구멍</li>
      <li><span style="color:#f59e0b; font-weight:bold;">Lv.43:</span> 🌙 달빛 초승검 - 초승달 형태, 크레이터</li>
      <li><span style="color:#f59e0b; font-weight:bold;">Lv.44:</span> ☀️ 태양신의 검 - 불꽃 검날, 광선 발산</li>
      <li><span style="color:#f59e0b; font-weight:bold;">Lv.45:</span> 🌿 세계수의 가지 - 나무 형태, 잎/꽃/덩굴</li>
      <li><span style="color:#ec4899; font-weight:bold;">Lv.46:</span> 🌑 심연의 칼날 - 어둠 연기, 악마 눈 (신화)</li>
      <li><span style="color:#ec4899; font-weight:bold;">Lv.47:</span> 👼 천사의 깃검 - 깃털, 천사 날개 가드</li>
      <li><span style="color:#ec4899; font-weight:bold;">Lv.48:</span> 😈 지옥의 마검 - 뿔/가시, 악마 얼굴</li>
      <li><span style="color:#ec4899; font-weight:bold;">Lv.49:</span> 🌌 우주의 심연 - 별, 은하, 블랙홀</li>
      <li><span style="color:#ec4899; font-weight:bold;">Lv.50:</span> 👑 창세의 신검 - 무지개 빛, 거대 날개, 신의 눈</li>
    </ul>
  </div>
</body>
</html>