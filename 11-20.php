<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>소드 Lv.11-20</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      background: linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #1a1a2e 100%);
      padding: 40px 20px;
      font-family: 'Segoe UI', sans-serif;
    }
    h1 { text-align: center; color: #22c55e; margin-bottom: 10px; font-size: 2em; }
    .subtitle { text-align: center; color: #64748b; margin-bottom: 40px; }
    .weapons-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 25px;
      max-width: 1800px;
      margin: 0 auto;
    }
    .weapon-card {
      background: rgba(0,0,0,0.5);
      border-radius: 16px;
      padding: 24px;
      text-align: center;
      border: 2px solid #333;
      transition: all 0.3s;
      min-height: 340px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .weapon-card:hover { transform: translateY(-5px); box-shadow: 0 15px 40px rgba(0,0,0,0.5); }
    .weapon-card.uncommon { border-color: #22c55e; box-shadow: 0 0 20px rgba(34,197,94,0.15); }
    .weapon-card.rare { border-color: #3b82f6; box-shadow: 0 0 25px rgba(59,130,246,0.2); }
    .weapon-card.epic { border-color: #a855f7; box-shadow: 0 0 30px rgba(168,85,247,0.25); }
    
    .level-badge { padding: 5px 14px; border-radius: 15px; font-size: 13px; font-weight: bold; margin-bottom: 12px; }
    .uncommon .level-badge { background: #16a34a; color: white; }
    .rare .level-badge { background: #2563eb; color: white; }
    .epic .level-badge { background: #7c3aed; color: white; }
    
    .weapon-name { color: #e2e8f0; font-size: 15px; margin-top: auto; font-weight: 600; }
    .weapon-desc { color: #64748b; font-size: 11px; margin-top: 5px; }
    
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
    @keyframes pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
    @keyframes swing { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
    @keyframes glow { 0%, 100% { filter: drop-shadow(0 0 3px currentColor); } 50% { filter: drop-shadow(0 0 10px currentColor); } }
    @keyframes spark { 0%, 100% { opacity: 0; } 50% { opacity: 1; } }
    @keyframes chainMove { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(3px); } }
    
    .float { animation: float 3s ease-in-out infinite; }
    .pulse { animation: pulse 2s ease-in-out infinite; }
    .swing { animation: swing 2s ease-in-out infinite; transform-origin: bottom center; }
    .glow { animation: glow 2s ease-in-out infinite; }
    .spark { animation: spark 1s ease-in-out infinite; }
    .chain-move { animation: chainMove 1.5s ease-in-out infinite; }
  </style>
</head>
<body>
  <h1>⚔️ 소드 Lv.11-20</h1>
  <p class="subtitle">다양한 형태의 검들</p>
  
  <div class="weapons-container">
    
    <!-- Lv.11 해적 커틀러스 (곡선 외날) -->
    <div class="weapon-card uncommon">
      <div class="level-badge">Lv.11</div>
      <svg class="swing" width="120" height="260" viewBox="0 0 120 260">
        <defs>
          <linearGradient id="cutlass11" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#6b7280"/>
            <stop offset="50%" style="stop-color:#9ca3af"/>
            <stop offset="100%" style="stop-color:#4b5563"/>
          </linearGradient>
        </defs>
        <!-- 크게 휘어진 외날 -->
        <path d="M90,15 Q105,60 95,110 Q85,160 60,190 L55,185 Q75,155 82,110 Q88,60 75,20 Z" fill="url(#cutlass11)" stroke="#374151" stroke-width="2"/>
        <!-- 날 등 (두꺼움) -->
        <path d="M75,20 Q88,60 82,110 Q75,155 55,185" stroke="#4b5563" stroke-width="4" fill="none"/>
        <!-- 바구니 가드 -->
        <ellipse cx="55" cy="200" rx="30" ry="12" fill="none" stroke="#d97706" stroke-width="3"/>
        <path d="M25,200 Q40,185 55,200 Q70,185 85,200" fill="none" stroke="#d97706" stroke-width="2"/>
        <path d="M25,200 Q40,215 55,200 Q70,215 85,200" fill="none" stroke="#b45309" stroke-width="2"/>
        <!-- 손잡이 -->
        <rect x="48" y="212" width="14" height="35" rx="3" fill="#78350f" stroke="#451a03" stroke-width="1"/>
        <!-- 폼멜 -->
        <circle cx="55" cy="255" r="8" fill="#d97706" stroke="#92400e" stroke-width="1"/>
      </svg>
      <div class="weapon-name">해적 커틀러스</div>
      <div class="weapon-desc">바다 위의 약탈자</div>
    </div>
    
    <!-- Lv.12 쌍날 단검 (양쪽 날) -->
    <div class="weapon-card uncommon">
      <div class="level-badge">Lv.12</div>
      <svg class="float" width="100" height="260" viewBox="0 0 100 260">
        <defs>
          <linearGradient id="twin12" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#4b5563"/>
            <stop offset="50%" style="stop-color:#9ca3af"/>
            <stop offset="100%" style="stop-color:#4b5563"/>
          </linearGradient>
        </defs>
        <!-- 위아래로 날이 있는 형태 -->
        <polygon points="50,5 60,40 58,100 50,120 42,100 40,40" fill="url(#twin12)" stroke="#374151" stroke-width="1"/>
        <!-- 아래 날 -->
        <polygon points="50,140 60,160 58,210 50,230 42,210 40,160" fill="url(#twin12)" stroke="#374151" stroke-width="1"/>
        <!-- 중앙 가드 (양쪽 보호) -->
        <ellipse cx="50" cy="130" rx="25" ry="10" fill="#374151" stroke="#1f2937" stroke-width="2"/>
        <circle cx="50" cy="130" r="8" fill="#6b7280"/>
        <circle cx="50" cy="130" r="4" fill="#1f2937"/>
        <!-- 그립 링 -->
        <circle cx="35" cy="130" r="6" fill="none" stroke="#4b5563" stroke-width="3"/>
        <circle cx="65" cy="130" r="6" fill="none" stroke="#4b5563" stroke-width="3"/>
      </svg>
      <div class="weapon-name">쌍날 단검</div>
      <div class="weapon-desc">위아래 모두 치명적</div>
    </div>
    
    <!-- Lv.13 톱날 검 (톱니 전체) -->
    <div class="weapon-card uncommon">
      <div class="level-badge">Lv.13</div>
      <svg class="float" width="100" height="260" viewBox="0 0 100 260">
        <defs>
          <linearGradient id="saw13" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#57534e"/>
            <stop offset="50%" style="stop-color:#78716c"/>
            <stop offset="100%" style="stop-color:#44403c"/>
          </linearGradient>
        </defs>
        <!-- 톱니가 있는 검날 -->
        <path d="M50,10 L60,20 L55,30 L62,40 L55,50 L62,60 L55,70 L62,80 L55,90 L62,100 L55,110 L62,120 L55,130 L60,140 L50,155 L40,140 L45,130 L45,120 L45,110 L45,100 L45,90 L45,80 L45,70 L45,60 L45,50 L45,40 L45,30 L45,20 Z" fill="url(#saw13)" stroke="#44403c" stroke-width="1"/>
        <!-- 피 얼룩 -->
        <ellipse cx="55" cy="55" rx="3" ry="4" fill="#991b1b" opacity="0.6"/>
        <ellipse cx="58" cy="95" rx="4" ry="3" fill="#7f1d1d" opacity="0.5"/>
        <!-- 가드 - 산업적 -->
        <rect x="30" y="158" width="40" height="12" rx="2" fill="#44403c" stroke="#292524" stroke-width="2"/>
        <circle cx="38" cy="164" r="3" fill="#292524"/>
        <circle cx="62" cy="164" r="3" fill="#292524"/>
        <!-- 고무 그립 -->
        <rect x="42" y="172" width="16" height="50" rx="2" fill="#1f2937"/>
        <rect x="40" y="180" width="20" height="5" fill="#374151"/>
        <rect x="40" y="195" width="20" height="5" fill="#374151"/>
        <rect x="40" y="210" width="20" height="5" fill="#374151"/>
        <!-- 금속 폼멜 -->
        <rect x="40" y="224" width="20" height="10" rx="2" fill="#44403c"/>
      </svg>
      <div class="weapon-name">톱날 검</div>
      <div class="weapon-desc">잔인한 상처를 남긴다</div>
    </div>
    
    <!-- Lv.14 레이피어 (아주 가는 찌르기 검) -->
    <div class="weapon-card uncommon">
      <div class="level-badge">Lv.14</div>
      <svg class="float" width="90" height="280" viewBox="0 0 90 280">
        <defs>
          <linearGradient id="rapier14" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#9ca3af"/>
            <stop offset="50%" style="stop-color:#e5e7eb"/>
            <stop offset="100%" style="stop-color:#6b7280"/>
          </linearGradient>
        </defs>
        <!-- 매우 가늘고 긴 날 -->
        <polygon points="45,5 48,10 47,160 45,170 43,160 42,10" fill="url(#rapier14)" stroke="#6b7280" stroke-width="1"/>
        <!-- 날 중앙선 -->
        <line x1="45" y1="15" x2="45" y2="165" stroke="#d1d5db" stroke-width="1" opacity="0.7"/>
        <!-- 복잡한 컵 가드 -->
        <ellipse cx="45" cy="185" rx="28" ry="15" fill="#d97706" stroke="#92400e" stroke-width="2"/>
        <ellipse cx="45" cy="185" rx="20" ry="10" fill="#b45309"/>
        <ellipse cx="45" cy="185" rx="12" ry="5" fill="#78350f"/>
        <!-- 손가락 보호대 -->
        <path d="M17,185 Q25,165 45,175" fill="none" stroke="#d97706" stroke-width="3"/>
        <path d="M73,185 Q65,165 45,175" fill="none" stroke="#d97706" stroke-width="3"/>
        <!-- 가는 손잡이 -->
        <rect x="41" y="200" width="8" height="45" rx="2" fill="#1f2937" stroke="#d97706" stroke-width="1"/>
        <!-- 금선 장식 -->
        <line x1="41" y1="210" x2="49" y2="210" stroke="#fbbf24" stroke-width="1"/>
        <line x1="41" y1="225" x2="49" y2="225" stroke="#fbbf24" stroke-width="1"/>
        <line x1="41" y1="240" x2="49" y2="240" stroke="#fbbf24" stroke-width="1"/>
        <!-- 작은 폼멜 -->
        <ellipse cx="45" cy="252" rx="6" ry="8" fill="#d97706" stroke="#92400e" stroke-width="1"/>
      </svg>
      <div class="weapon-name">레이피어</div>
      <div class="weapon-desc">우아한 결투의 검</div>
    </div>
    
    <!-- Lv.15 클리버 (넓은 사각 칼날) -->
    <div class="weapon-card uncommon">
      <div class="level-badge">Lv.15</div>
      <svg class="float" width="110" height="260" viewBox="0 0 110 260">
        <defs>
          <linearGradient id="cleaver15" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#4b5563"/>
            <stop offset="50%" style="stop-color:#6b7280"/>
            <stop offset="100%" style="stop-color:#374151"/>
          </linearGradient>
        </defs>
        <!-- 넓고 사각형 칼날 -->
        <path d="M25,20 L85,20 L90,25 L90,140 L80,150 L30,150 L25,145 Z" fill="url(#cleaver15)" stroke="#374151" stroke-width="2"/>
        <!-- 구멍 -->
        <circle cx="75" cy="45" r="8" fill="#1a1a2e"/>
        <!-- 칼날 자국 -->
        <line x1="35" y1="60" x2="70" y2="65" stroke="#9ca3af" stroke-width="1" opacity="0.3"/>
        <line x1="35" y1="90" x2="75" y2="88" stroke="#9ca3af" stroke-width="1" opacity="0.3"/>
        <line x1="35" y1="120" x2="65" y2="122" stroke="#9ca3af" stroke-width="1" opacity="0.3"/>
        <!-- 짧은 손잡이 (연결부) -->
        <rect x="35" y="152" width="30" height="15" fill="#374151" stroke="#1f2937" stroke-width="1"/>
        <!-- 나무 손잡이 -->
        <path d="M40,168 L60,168 L65,175 L65,230 L60,238 L40,238 L35,230 L35,175 Z" fill="#78350f" stroke="#451a03" stroke-width="1"/>
        <!-- 리벳 -->
        <circle cx="50" cy="185" r="4" fill="#d97706"/>
        <circle cx="50" cy="210" r="4" fill="#d97706"/>
      </svg>
      <div class="weapon-name">클리버</div>
      <div class="weapon-desc">도축장의 무기</div>
    </div>
    
    <!-- Lv.16 시미터 (초승달 곡선) -->
    <div class="weapon-card rare">
      <div class="level-badge">Lv.16</div>
      <svg class="swing" width="120" height="260" viewBox="0 0 120 260">
        <defs>
          <linearGradient id="scimitar16" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#6b7280"/>
            <stop offset="30%" style="stop-color:#d1d5db"/>
            <stop offset="100%" style="stop-color:#4b5563"/>
          </linearGradient>
          <linearGradient id="gold16" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#b45309"/>
            <stop offset="50%" style="stop-color:#fbbf24"/>
            <stop offset="100%" style="stop-color:#92400e"/>
          </linearGradient>
        </defs>
        <!-- 크게 휘어진 초승달 칼날 -->
        <path d="M95,10 Q115,50 105,100 Q95,150 60,185 L50,180 Q80,145 88,100 Q95,55 80,15 Z" fill="url(#scimitar16)" stroke="#4b5563" stroke-width="1"/>
        <!-- 아라비안 문양 -->
        <path d="M85,40 Q90,60 85,80 Q90,100 82,120" stroke="#fbbf24" stroke-width="2" fill="none" opacity="0.5"/>
        <!-- 화려한 가드 -->
        <path d="M35,190 Q50,180 60,190 Q70,180 85,190 L75,200 L45,200 Z" fill="url(#gold16)" stroke="#92400e" stroke-width="1"/>
        <!-- 보석 -->
        <circle cx="60" cy="192" r="5" fill="#dc2626" stroke="#991b1b" stroke-width="1"/>
        <!-- 곡선 손잡이 -->
        <path d="M48,202 Q45,220 50,240 L58,240 Q55,220 58,202 Z" fill="url(#gold16)" stroke="#92400e" stroke-width="1"/>
        <!-- 초승달 폼멜 -->
        <path d="M45,242 Q55,235 65,242 Q55,255 45,242" fill="url(#gold16)" stroke="#92400e" stroke-width="1"/>
      </svg>
      <div class="weapon-name">시미터</div>
      <div class="weapon-desc">사막의 전사</div>
    </div>
    
    <!-- Lv.17 사슬 검 (체인 연결) -->
    <div class="weapon-card rare">
      <div class="level-badge">Lv.17</div>
      <svg class="float" width="100" height="280" viewBox="0 0 100 280">
        <defs>
          <linearGradient id="chain17" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#57534e"/>
            <stop offset="50%" style="stop-color:#78716c"/>
            <stop offset="100%" style="stop-color:#44403c"/>
          </linearGradient>
        </defs>
        <!-- 칼날 부분 -->
        <polygon points="50,10 60,25 58,80 50,95 42,80 40,25" fill="url(#chain17)" stroke="#44403c" stroke-width="1"/>
        <!-- 사슬 (여러 링) -->
        <g class="chain-move">
          <ellipse cx="50" cy="110" rx="10" ry="6" fill="none" stroke="#78716c" stroke-width="4"/>
          <ellipse cx="50" cy="128" rx="8" ry="5" fill="none" stroke="#57534e" stroke-width="4"/>
          <ellipse cx="50" cy="144" rx="10" ry="6" fill="none" stroke="#78716c" stroke-width="4"/>
          <ellipse cx="50" cy="160" rx="8" ry="5" fill="none" stroke="#57534e" stroke-width="4"/>
        </g>
        <!-- 손잡이 -->
        <rect x="40" y="175" width="20" height="50" rx="4" fill="#44403c" stroke="#292524" stroke-width="1"/>
        <!-- 그립 -->
        <rect x="38" y="185" width="24" height="8" fill="#78716c"/>
        <rect x="38" y="205" width="24" height="8" fill="#78716c"/>
        <!-- 고리 폼멜 -->
        <circle cx="50" cy="240" r="12" fill="none" stroke="#78716c" stroke-width="5"/>
      </svg>
      <div class="weapon-name">사슬 검</div>
      <div class="weapon-desc">예측 불가능한 궤도</div>
    </div>
    
    <!-- Lv.18 갈고리 검 (훅 형태) -->
    <div class="weapon-card rare">
      <div class="level-badge">Lv.18</div>
      <svg class="float" width="110" height="260" viewBox="0 0 110 260">
        <defs>
          <linearGradient id="hook18" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#374151"/>
            <stop offset="50%" style="stop-color:#6b7280"/>
            <stop offset="100%" style="stop-color:#1f2937"/>
          </linearGradient>
        </defs>
        <!-- 갈고리 달린 검날 -->
        <path d="M55,10 L65,30 L63,120 L70,130 L85,125 L90,135 L75,145 L60,150 L55,160 L50,150 L48,30 Z" fill="url(#hook18)" stroke="#1f2937" stroke-width="1"/>
        <!-- 반대쪽 작은 갈고리 -->
        <path d="M48,80 L35,75 L30,82 L40,90 L48,85" fill="url(#hook18)" stroke="#1f2937" stroke-width="1"/>
        <!-- 피 -->
        <path d="M85,128 L92,135 L88,140" stroke="#991b1b" stroke-width="2" fill="none" opacity="0.6"/>
        <!-- 가드 -->
        <rect x="35" y="162" width="40" height="10" rx="2" fill="#374151" stroke="#1f2937" stroke-width="1"/>
        <!-- 거친 손잡이 -->
        <rect x="45" y="174" width="20" height="50" rx="3" fill="#1f2937" stroke="#374151" stroke-width="1"/>
        <!-- 가죽 밴드 -->
        <path d="M45,185 L65,180 M45,200 L65,195 M45,215 L65,210" stroke="#78350f" stroke-width="3"/>
        <!-- 스파이크 폼멜 -->
        <polygon points="55,228 62,240 55,260 48,240" fill="#374151" stroke="#1f2937" stroke-width="1"/>
      </svg>
      <div class="weapon-name">갈고리 검</div>
      <div class="weapon-desc">적을 끌어당긴다</div>
    </div>
    
    <!-- Lv.19 룬 검 (마법 각인) -->
    <div class="weapon-card epic">
      <div class="level-badge">Lv.19</div>
      <svg class="float" width="100" height="270" viewBox="0 0 100 270">
        <defs>
          <linearGradient id="rune19" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#1e3a5f"/>
            <stop offset="50%" style="stop-color:#2563eb"/>
            <stop offset="100%" style="stop-color:#1e40af"/>
          </linearGradient>
          <filter id="runeGlow19">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 검날 -->
        <polygon points="50,5 62,30 60,150 50,170 40,150 38,30" fill="url(#rune19)" stroke="#1e40af" stroke-width="1"/>
        <!-- 빛나는 룬들 -->
        <text x="44" y="50" font-size="14" fill="#60a5fa" class="pulse" filter="url(#runeGlow19)">ᚠ</text>
        <text x="44" y="80" font-size="14" fill="#93c5fd" class="pulse" style="animation-delay:0.3s" filter="url(#runeGlow19)">ᚢ</text>
        <text x="44" y="110" font-size="14" fill="#60a5fa" class="pulse" style="animation-delay:0.6s" filter="url(#runeGlow19)">ᚦ</text>
        <text x="44" y="140" font-size="14" fill="#93c5fd" class="pulse" style="animation-delay:0.9s" filter="url(#runeGlow19)">ᚨ</text>
        <!-- 마법 파티클 -->
        <circle cx="35" cy="45" r="2" fill="#60a5fa" class="spark"/>
        <circle cx="68" cy="75" r="2" fill="#93c5fd" class="spark" style="animation-delay:0.4s"/>
        <circle cx="32" cy="105" r="2" fill="#60a5fa" class="spark" style="animation-delay:0.8s"/>
        <circle cx="70" cy="135" r="2" fill="#93c5fd" class="spark" style="animation-delay:1.2s"/>
        <!-- 날개 가드 -->
        <path d="M20,175 Q35,165 50,175 Q65,165 80,175 Q65,185 50,178 Q35,185 20,175" fill="#1e40af" stroke="#1e3a5f" stroke-width="1"/>
        <!-- 블루 젬 -->
        <circle cx="50" cy="175" r="6" fill="#3b82f6" stroke="#1e40af" stroke-width="1" class="glow"/>
        <!-- 손잡이 -->
        <rect x="42" y="188" width="16" height="45" rx="3" fill="#1e3a5f" stroke="#1e40af" stroke-width="1"/>
        <!-- 룬 각인 -->
        <text x="45" y="215" font-size="12" fill="#60a5fa" class="pulse">ᛟ</text>
        <!-- 크리스탈 폼멜 -->
        <polygon points="50,238 58,250 50,265 42,250" fill="#3b82f6" stroke="#1e40af" stroke-width="1" filter="url(#runeGlow19)" class="pulse"/>
      </svg>
      <div class="weapon-name">룬 검</div>
      <div class="weapon-desc">✨ 고대 마법이 각인된 검</div>
    </div>
    
    <!-- Lv.20 크리스탈 검 (투명 보석) -->
    <div class="weapon-card epic">
      <div class="level-badge">Lv.20</div>
      <svg class="float" width="100" height="270" viewBox="0 0 100 270">
        <defs>
          <linearGradient id="crystal20" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#e0e7ff"/>
            <stop offset="30%" style="stop-color:#c7d2fe"/>
            <stop offset="70%" style="stop-color:#a5b4fc"/>
            <stop offset="100%" style="stop-color:#818cf8"/>
          </linearGradient>
          <filter id="crystalGlow20">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 다각형 크리스탈 검날 -->
        <polygon points="50,5 58,15 62,50 60,100 58,140 50,170 42,140 40,100 38,50 42,15" fill="url(#crystal20)" stroke="#818cf8" stroke-width="1" filter="url(#crystalGlow20)"/>
        <!-- 굴절선 -->
        <line x1="50" y1="10" x2="42" y2="80" stroke="#e0e7ff" stroke-width="2" opacity="0.6"/>
        <line x1="50" y1="10" x2="58" y2="90" stroke="#ffffff" stroke-width="1" opacity="0.5"/>
        <line x1="42" y1="80" x2="50" y2="160" stroke="#c7d2fe" stroke-width="2" opacity="0.5"/>
        <line x1="58" y1="90" x2="50" y2="160" stroke="#e0e7ff" stroke-width="1" opacity="0.4"/>
        <!-- 내부 빛 -->
        <polygon points="50,30 54,50 52,90 50,110 48,90 46,50" fill="#ffffff" opacity="0.3"/>
        <!-- 반짝임 -->
        <circle cx="48" cy="40" r="3" fill="#ffffff" class="spark"/>
        <circle cx="55" cy="75" r="2" fill="#ffffff" class="spark" style="animation-delay:0.5s"/>
        <circle cx="46" cy="120" r="2.5" fill="#ffffff" class="spark" style="animation-delay:1s"/>
        <!-- 크리스탈 가드 -->
        <polygon points="25,175 50,165 75,175 50,185" fill="url(#crystal20)" stroke="#818cf8" stroke-width="1" filter="url(#crystalGlow20)"/>
        <!-- 손잡이 - 금속 -->
        <rect x="42" y="188" width="16" height="45" rx="3" fill="#6366f1" stroke="#4f46e5" stroke-width="1"/>
        <!-- 크리스탈 감싸기 -->
        <polygon points="42,195 50,190 58,195 58,200 42,200" fill="url(#crystal20)" opacity="0.7"/>
        <polygon points="42,220 50,215 58,220 58,225 42,225" fill="url(#crystal20)" opacity="0.6"/>
        <!-- 크리스탈 폼멜 -->
        <polygon points="50,238 60,252 50,270 40,252" fill="url(#crystal20)" stroke="#818cf8" stroke-width="1" filter="url(#crystalGlow20)"/>
        <polygon points="50,245 55,252 50,262 45,252" fill="#ffffff" opacity="0.5" class="pulse"/>
      </svg>
      <div class="weapon-name">크리스탈 검</div>
      <div class="weapon-desc">💎 순수한 마정석의 검</div>
    </div>
    
  </div>
  
  <div style="margin-top:40px; background:rgba(0,0,0,0.5); border-radius:16px; padding:25px; max-width:1000px; margin-left:auto; margin-right:auto;">
    <h3 style="color:#22c55e; margin-bottom:15px;">📋 무기 형태 목록</h3>
    <ul style="color:#64748b; padding-left:20px; line-height:2;">
      <li><span style="color:#22c55e;">Lv.11:</span> 커틀러스 - 크게 휘어진 외날, 바구니 가드</li>
      <li><span style="color:#22c55e;">Lv.12:</span> 쌍날 단검 - 위아래 양쪽 날, 중앙 그립</li>
      <li><span style="color:#22c55e;">Lv.13:</span> 톱날 검 - 한쪽 전체 톱니, 산업적 디자인</li>
      <li><span style="color:#22c55e;">Lv.14:</span> 레이피어 - 매우 가늘고 긴 찌르기용, 컵 가드</li>
      <li><span style="color:#22c55e;">Lv.15:</span> 클리버 - 넓고 사각형 도끼형 칼날</li>
      <li><span style="color:#3b82f6;">Lv.16:</span> 시미터 - 초승달 곡선, 아라비안 장식</li>
      <li><span style="color:#3b82f6;">Lv.17:</span> 사슬 검 - 체인으로 연결된 검날</li>
      <li><span style="color:#3b82f6;">Lv.18:</span> 갈고리 검 - 양쪽 훅, 끌어당기기</li>
      <li><span style="color:#a855f7;">Lv.19:</span> 룬 검 - 빛나는 룬 문자, 마법 파티클</li>
      <li><span style="color:#a855f7;">Lv.20:</span> 크리스탈 검 - 다각형 투명 보석, 굴절</li>
    </ul>
  </div>
</body>
</html>