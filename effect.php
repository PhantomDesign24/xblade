<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>무기 휘두르기 - 연타 가능</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      background: radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a12 70%, #000 100%);
      padding: 40px 20px;
      font-family: 'Segoe UI', sans-serif;
      overflow-x: hidden;
    }
    h1 { text-align: center; color: #f59e0b; margin-bottom: 10px; font-size: 2.2em; text-shadow: 0 0 30px rgba(245,158,11,0.8); }
    .subtitle { text-align: center; color: #64748b; margin-bottom: 40px; }
    
    .weapons-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 35px;
      max-width: 1600px;
      margin: 0 auto;
    }
    
    .weapon-card {
      background: linear-gradient(180deg, rgba(20,20,35,0.9) 0%, rgba(10,10,18,0.95) 100%);
      border-radius: 24px;
      padding: 30px;
      text-align: center;
      border: 2px solid rgba(245,158,11,0.3);
      min-height: 520px;
      display: flex;
      flex-direction: column;
      align-items: center;
      cursor: pointer;
      transition: border-color 0.3s, box-shadow 0.3s;
      position: relative;
      overflow: hidden;
      user-select: none;
    }
    .weapon-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: radial-gradient(circle at 50% 30%, rgba(245,158,11,0.1) 0%, transparent 60%);
      pointer-events: none;
    }
    .weapon-card:hover {
      border-color: rgba(245,158,11,0.6);
      box-shadow: 0 0 60px rgba(245,158,11,0.3);
    }
    .weapon-card:active {
      transform: scale(0.98);
    }
    
    .weapon-stage {
      width: 300px;
      height: 380px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    /* 무기 SVG */
    .weapon-svg {
      transform-origin: center 75%;
      z-index: 10;
      filter: drop-shadow(0 0 10px rgba(0,0,0,0.5));
      position: relative;
    }
    
    /* ===== 휘두르기 애니메이션 ===== */
    @keyframes slashRight {
      0% { transform: rotate(-70deg) translateY(-30px) scale(0.9); filter: brightness(0.7); }
      25% { transform: rotate(-30deg) translateY(-15px) scale(1); }
      50% { transform: rotate(55deg) translateY(0) scale(1.1); filter: brightness(1.6); }
      75% { transform: rotate(35deg) scale(1.05); filter: brightness(1.2); }
      100% { transform: rotate(0deg) scale(1); filter: brightness(1); }
    }
    @keyframes slashLeft {
      0% { transform: rotate(70deg) translateY(-30px) scale(0.9); filter: brightness(0.7); }
      25% { transform: rotate(30deg) translateY(-15px) scale(1); }
      50% { transform: rotate(-55deg) translateY(0) scale(1.1); filter: brightness(1.6); }
      75% { transform: rotate(-35deg) scale(1.05); filter: brightness(1.2); }
      100% { transform: rotate(0deg) scale(1); filter: brightness(1); }
    }
    @keyframes thrust {
      0% { transform: translateY(30px) scale(0.95); filter: brightness(0.7); }
      40% { transform: translateY(-90px) scale(1.15); filter: brightness(1.8); }
      60% { transform: translateY(-70px) scale(1.1); filter: brightness(1.4); }
      100% { transform: translateY(0) scale(1); filter: brightness(1); }
    }
    @keyframes spinAttack {
      0% { transform: rotate(0deg) scale(1); }
      50% { transform: rotate(360deg) scale(1.15); filter: brightness(1.5); }
      100% { transform: rotate(720deg) scale(1); filter: brightness(1); }
    }
    @keyframes heavySlam {
      0% { transform: rotate(-110deg) translateY(-60px) scale(0.85); filter: brightness(0.6); }
      55% { transform: rotate(25deg) translateY(20px) scale(1.25); filter: brightness(2); }
      75% { transform: rotate(10deg) translateY(8px) scale(1.1); }
      100% { transform: rotate(0deg) translateY(0) scale(1); filter: brightness(1); }
    }
    
    .slash-right { animation: slashRight 0.35s cubic-bezier(0.22, 0.61, 0.36, 1) forwards; }
    .slash-left { animation: slashLeft 0.35s cubic-bezier(0.22, 0.61, 0.36, 1) forwards; }
    .thrust { animation: thrust 0.32s cubic-bezier(0.22, 0.61, 0.36, 1) forwards; }
    .spin-attack { animation: spinAttack 0.5s cubic-bezier(0.22, 0.61, 0.36, 1) forwards; }
    .heavy-slam { animation: heavySlam 0.4s cubic-bezier(0.22, 0.61, 0.36, 1) forwards; }
    
    /* ===== 이펙트 레이어 (중복 생성용) ===== */
    .effects-layer {
      position: absolute;
      top: 0; left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 20;
    }
    
    /* ===== 검기 (Sword Aura) ===== */
    .sword-aura {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 280px;
      height: 280px;
      pointer-events: none;
    }
    
    @keyframes auraSlashRight {
      0% { opacity: 0; transform: translate(-50%, -50%) rotate(-70deg) scale(0.2); }
      25% { opacity: 1; transform: translate(-50%, -50%) rotate(-10deg) scale(0.9); }
      50% { opacity: 0.9; transform: translate(-50%, -50%) rotate(25deg) scale(1.2); }
      100% { opacity: 0; transform: translate(-50%, -50%) rotate(50deg) scale(1.6); }
    }
    @keyframes auraSlashLeft {
      0% { opacity: 0; transform: translate(-50%, -50%) rotate(70deg) scale(0.2); }
      25% { opacity: 1; transform: translate(-50%, -50%) rotate(10deg) scale(0.9); }
      50% { opacity: 0.9; transform: translate(-50%, -50%) rotate(-25deg) scale(1.2); }
      100% { opacity: 0; transform: translate(-50%, -50%) rotate(-50deg) scale(1.6); }
    }
    @keyframes auraThrust {
      0% { opacity: 0; transform: translate(-50%, 0%) scaleY(0.2); }
      30% { opacity: 1; transform: translate(-50%, -60%) scaleY(1); }
      100% { opacity: 0; transform: translate(-50%, -120%) scaleY(1.3); }
    }
    @keyframes auraSpin {
      0% { opacity: 0; transform: translate(-50%, -50%) rotate(0deg) scale(0.4); }
      30% { opacity: 1; transform: translate(-50%, -50%) rotate(270deg) scale(1); }
      100% { opacity: 0; transform: translate(-50%, -50%) rotate(720deg) scale(1.8); }
    }
    @keyframes auraSlam {
      0% { opacity: 0; transform: translate(-50%, -100%) scale(0.4); }
      40% { opacity: 1; transform: translate(-50%, -30%) scale(1.2); }
      100% { opacity: 0; transform: translate(-50%, 0%) scale(2); }
    }
    
    .aura-slash-r { animation: auraSlashRight 0.35s ease-out forwards; }
    .aura-slash-l { animation: auraSlashLeft 0.35s ease-out forwards; }
    .aura-thrust { animation: auraThrust 0.3s ease-out forwards; }
    .aura-spin { animation: auraSpin 0.45s ease-out forwards; }
    .aura-slam { animation: auraSlam 0.38s ease-out forwards; }
    
    /* ===== 충격파 ===== */
    .shockwave {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 3px solid;
      transform: translate(-50%, -50%);
      pointer-events: none;
    }
    @keyframes shockwaveExpand {
      0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
      100% { transform: translate(-50%, -50%) scale(5); opacity: 0; }
    }
    .shockwave { animation: shockwaveExpand 0.4s ease-out forwards; }
    
    /* ===== 히트 플래시 ===== */
    .hit-flash {
      position: absolute;
      top: 45%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 180px;
      height: 180px;
      border-radius: 50%;
      pointer-events: none;
    }
    @keyframes hitFlash {
      0% { transform: translate(-50%, -50%) scale(0.2); opacity: 1; }
      50% { transform: translate(-50%, -50%) scale(1); opacity: 0.9; }
      100% { transform: translate(-50%, -50%) scale(1.4); opacity: 0; }
    }
    .hit-flash { animation: hitFlash 0.2s ease-out forwards; }
    
    /* ===== 잔상 ===== */
    .afterimage {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none;
      z-index: 8;
    }
    @keyframes afterimageFade {
      0% { opacity: 0.5; filter: blur(0px) brightness(1.3) hue-rotate(0deg); }
      100% { opacity: 0; filter: blur(6px) brightness(0.5) hue-rotate(30deg); }
    }
    .afterimage { animation: afterimageFade 0.3s ease-out forwards; }
    
    /* ===== 파티클 ===== */
    .particle {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
    }
    @keyframes particleFly {
      0% { transform: translate(0, 0) scale(1); opacity: 1; }
      100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
    }
    
    /* ===== 스파크 라인 ===== */
    .spark-line {
      position: absolute;
      top: 50%;
      left: 50%;
      height: 3px;
      border-radius: 2px;
      transform-origin: left center;
      pointer-events: none;
    }
    @keyframes sparkShoot {
      0% { width: 0; opacity: 1; }
      30% { width: var(--len); opacity: 1; }
      100% { width: var(--len); opacity: 0; transform: translateX(var(--len)); }
    }
    .spark-line { animation: sparkShoot 0.3s ease-out forwards; }
    
    /* ===== 데미지 숫자 ===== */
    .damage-number {
      position: absolute;
      font-size: 32px;
      font-weight: 900;
      font-style: italic;
      color: #fff;
      text-shadow: 
        0 0 10px var(--dmg-color, #ff4444),
        0 0 20px var(--dmg-color, #ff4444),
        3px 3px 0 #000,
        -1px -1px 0 #000;
      pointer-events: none;
      white-space: nowrap;
      z-index: 50;
    }
    .damage-number.crit {
      font-size: 44px;
      color: #ffd700;
      text-shadow: 
        0 0 15px #ff8800,
        0 0 30px #ff6600,
        0 0 50px #ff4400,
        3px 3px 0 #000;
    }
    @keyframes damageFloat {
      0% { transform: translate(-50%, 0) scale(0.3) rotate(-15deg); opacity: 0; }
      20% { transform: translate(-50%, -25px) scale(1.2) rotate(5deg); opacity: 1; }
      40% { transform: translate(-50%, -40px) scale(1) rotate(0deg); opacity: 1; }
      100% { transform: translate(-50%, -100px) scale(0.7) rotate(0deg); opacity: 0; }
    }
    .damage-number { animation: damageFloat 0.8s cubic-bezier(0.22, 0.61, 0.36, 1) forwards; }
    
    /* ===== 콤보 UI ===== */
    .combo-ui {
      position: fixed;
      top: 30px;
      right: 30px;
      text-align: right;
      opacity: 0;
      transform: scale(0.8) translateX(20px);
      transition: all 0.3s cubic-bezier(0.22, 0.61, 0.36, 1);
      z-index: 100;
    }
    .combo-ui.show {
      opacity: 1;
      transform: scale(1) translateX(0);
    }
    .combo-label {
      font-size: 16px;
      color: #f59e0b;
      text-transform: uppercase;
      letter-spacing: 4px;
      text-shadow: 0 0 10px rgba(245,158,11,0.5);
    }
    .combo-number {
      font-size: 80px;
      font-weight: 900;
      color: #fff;
      text-shadow: 
        0 0 20px #f59e0b,
        0 0 40px #f59e0b,
        0 0 60px #ef4444;
      line-height: 1;
    }
    .combo-hits {
      font-size: 20px;
      color: #fbbf24;
      text-shadow: 0 0 10px rgba(251,191,36,0.5);
    }
    @keyframes comboPop {
      0% { transform: scale(1); }
      50% { transform: scale(1.15); }
      100% { transform: scale(1); }
    }
    .combo-ui.pulse .combo-number {
      animation: comboPop 0.15s ease-out;
    }
    
    /* ===== 히트 카운터 ===== */
    .hit-counter {
      position: fixed;
      bottom: 30px;
      left: 30px;
      background: rgba(0,0,0,0.7);
      border: 2px solid #f59e0b;
      border-radius: 15px;
      padding: 15px 25px;
      color: #fff;
      font-size: 18px;
      z-index: 100;
    }
    .hit-counter span {
      color: #fbbf24;
      font-weight: bold;
      font-size: 24px;
    }
    
    /* ===== 무기 정보 ===== */
    .weapon-name { 
      color: #fbbf24; 
      font-size: 20px; 
      margin-top: auto; 
      font-weight: 700;
      text-shadow: 0 0 15px rgba(251,191,36,0.5);
      z-index: 10;
    }
    .weapon-type { 
      color: #94a3b8; 
      font-size: 13px; 
      margin-top: 5px;
      z-index: 10;
    }
    .click-hint { 
      color: rgba(255,255,255,0.4);
      font-size: 12px; 
      margin-top: 12px;
      padding: 8px 16px;
      background: rgba(255,255,255,0.05);
      border-radius: 20px;
      z-index: 10;
    }
    
    /* 화면 흔들림 */
    @keyframes screenShake {
      0%, 100% { transform: translate(0, 0); }
      20% { transform: translate(-3px, 2px); }
      40% { transform: translate(3px, -2px); }
      60% { transform: translate(-2px, -1px); }
      80% { transform: translate(2px, 1px); }
    }
    .shake {
      animation: screenShake 0.2s ease-out;
    }
  </style>
</head>
<body>
  <h1>⚔️ 무기 휘두르기</h1>
  <p class="subtitle">연타 가능! 빠르게 클릭하면 이펙트 중첩!</p>
  
  <div class="combo-ui" id="comboUI">
    <div class="combo-label">COMBO</div>
    <div class="combo-number" id="comboNum">0</div>
    <div class="combo-hits">HITS</div>
  </div>
  
  <div class="hit-counter">
    총 데미지: <span id="totalDmg">0</span>
  </div>
  
  <div class="weapons-container">
    
    <!-- 화염 대검 -->
    <div class="weapon-card" data-attack="slash-right" data-aura="aura-slash-r" data-color="#ff6b35" data-color2="#fcd34d" data-damage="280">
      <div class="weapon-stage">
        <svg class="weapon-svg" width="140" height="300" viewBox="0 0 140 300">
          <defs>
            <linearGradient id="fireBlade" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#fcd34d"/>
              <stop offset="30%" style="stop-color:#f97316"/>
              <stop offset="70%" style="stop-color:#dc2626"/>
              <stop offset="100%" style="stop-color:#7f1d1d"/>
            </linearGradient>
            <filter id="fireGlow">
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <path d="M70,5 Q90,35 85,70 Q95,110 88,150 Q95,180 82,210 L70,230 L58,210 Q45,180 52,150 Q45,110 55,70 Q50,35 70,5" 
                fill="url(#fireBlade)" stroke="#991b1b" stroke-width="2" filter="url(#fireGlow)"/>
          <path d="M70,30 Q78,80 70,130 Q78,180 70,215" stroke="#fef3c7" stroke-width="5" fill="none" opacity="0.5"/>
          <path d="M30,235 Q52,218 70,238 Q88,218 110,235 Q92,252 70,242 Q48,252 30,235" fill="#7f1d1d" stroke="#991b1b" stroke-width="2"/>
          <circle cx="70" cy="240" r="10" fill="#f97316" stroke="#dc2626" stroke-width="2"/>
          <rect x="58" y="258" width="24" height="50" rx="5" fill="#451a03" stroke="#78350f" stroke-width="2"/>
          <circle cx="70" cy="320" r="14" fill="#7f1d1d" stroke="#991b1b" stroke-width="2"/>
        </svg>
        <div class="effects-layer"></div>
      </div>
      <div class="weapon-name">🔥 화염 대검</div>
      <div class="weapon-type">오른쪽 베기</div>
      <div class="click-hint">연타하여 공격!</div>
    </div>
    
    <!-- 빙결 레이피어 -->
    <div class="weapon-card" data-attack="thrust" data-aura="aura-thrust" data-color="#60a5fa" data-color2="#bfdbfe" data-damage="200">
      <div class="weapon-stage">
        <svg class="weapon-svg" width="100" height="320" viewBox="0 0 100 320">
          <defs>
            <linearGradient id="iceBlade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style="stop-color:#bfdbfe"/>
              <stop offset="50%" style="stop-color:#ffffff"/>
              <stop offset="100%" style="stop-color:#93c5fd"/>
            </linearGradient>
            <filter id="iceGlow">
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <polygon points="50,5 56,25 54,190 50,210 46,190 44,25" fill="url(#iceBlade)" stroke="#3b82f6" stroke-width="2" filter="url(#iceGlow)"/>
          <line x1="50" y1="20" x2="50" y2="200" stroke="#ffffff" stroke-width="3" opacity="0.7"/>
          <ellipse cx="50" cy="225" rx="38" ry="20" fill="#1e40af" stroke="#3b82f6" stroke-width="2"/>
          <ellipse cx="50" cy="225" rx="26" ry="13" fill="#1e3a8a"/>
          <path d="M12,225 Q30,195 50,212" fill="none" stroke="#60a5fa" stroke-width="5"/>
          <path d="M88,225 Q70,195 50,212" fill="none" stroke="#60a5fa" stroke-width="5"/>
          <rect x="42" y="245" width="16" height="55" rx="4" fill="#1e3a8a" stroke="#3b82f6" stroke-width="2"/>
          <ellipse cx="50" cy="310" rx="12" ry="14" fill="#1e40af" stroke="#3b82f6" stroke-width="2"/>
        </svg>
        <div class="effects-layer"></div>
      </div>
      <div class="weapon-name">❄️ 빙결 레이피어</div>
      <div class="weapon-type">관통 찌르기</div>
      <div class="click-hint">연타하여 공격!</div>
    </div>
    
    <!-- 뇌전 시미터 -->
    <div class="weapon-card" data-attack="slash-left" data-aura="aura-slash-l" data-color="#a855f7" data-color2="#e9d5ff" data-damage="240">
      <div class="weapon-stage">
        <svg class="weapon-svg" width="150" height="300" viewBox="0 0 150 300">
          <defs>
            <linearGradient id="thunderBlade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style="stop-color:#c084fc"/>
              <stop offset="50%" style="stop-color:#f3e8ff"/>
              <stop offset="100%" style="stop-color:#a855f7"/>
            </linearGradient>
            <filter id="thunderGlow">
              <feGaussianBlur stdDeviation="5" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <path d="M120,10 Q145,55 128,110 Q112,165 75,215 L58,206 Q95,160 108,110 Q120,60 98,15 Z" fill="url(#thunderBlade)" stroke="#7c3aed" stroke-width="2" filter="url(#thunderGlow)"/>
          <path d="M105,45 L92,80 L110,88 L88,140 L105,148 L75,200" stroke="#fef3c7" stroke-width="4" fill="none"/>
          <path d="M38,220 Q60,202 78,220 Q96,202 118,220 L100,238 L56,238 Z" fill="#5b21b6" stroke="#7c3aed" stroke-width="2"/>
          <polygon points="78,212 90,230 78,255 66,230" fill="#c084fc" stroke="#a855f7" stroke-width="2"/>
          <path d="M62,242 Q55,268 64,295 L78,295 Q72,268 78,242 Z" fill="#5b21b6" stroke="#7c3aed" stroke-width="2"/>
        </svg>
        <div class="effects-layer"></div>
      </div>
      <div class="weapon-name">⚡ 뇌전 시미터</div>
      <div class="weapon-type">왼쪽 베기</div>
      <div class="click-hint">연타하여 공격!</div>
    </div>
    
    <!-- 질풍 쌍날검 -->
    <div class="weapon-card" data-attack="spin-attack" data-aura="aura-spin" data-color="#22c55e" data-color2="#86efac" data-damage="300">
      <div class="weapon-stage">
        <svg class="weapon-svg" width="130" height="290" viewBox="0 0 130 290">
          <defs>
            <linearGradient id="windBlade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style="stop-color:#86efac"/>
              <stop offset="50%" style="stop-color:#ffffff"/>
              <stop offset="100%" style="stop-color:#4ade80"/>
            </linearGradient>
            <filter id="windGlow">
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <polygon points="65,5 80,35 77,100 65,125 53,100 50,35" fill="url(#windBlade)" stroke="#16a34a" stroke-width="2" filter="url(#windGlow)"/>
          <polygon points="65,165 80,195 77,260 65,285 53,260 50,195" fill="url(#windBlade)" stroke="#16a34a" stroke-width="2" filter="url(#windGlow)"/>
          <ellipse cx="65" cy="145" rx="35" ry="18" fill="#166534" stroke="#22c55e" stroke-width="3"/>
          <circle cx="65" cy="145" r="14" fill="#4ade80"/>
          <circle cx="65" cy="145" r="7" fill="#166534"/>
          <circle cx="40" cy="145" r="12" fill="none" stroke="#22c55e" stroke-width="5"/>
          <circle cx="90" cy="145" r="12" fill="none" stroke="#22c55e" stroke-width="5"/>
        </svg>
        <div class="effects-layer"></div>
      </div>
      <div class="weapon-name">🌀 질풍 쌍날검</div>
      <div class="weapon-type">회전 공격</div>
      <div class="click-hint">연타하여 공격!</div>
    </div>
    
    <!-- 암흑 처형검 -->
    <div class="weapon-card" data-attack="heavy-slam" data-aura="aura-slam" data-color="#ef4444" data-color2="#fca5a5" data-damage="420">
      <div class="weapon-stage">
        <svg class="weapon-svg" width="140" height="320" viewBox="0 0 140 320">
          <defs>
            <linearGradient id="darkBlade" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#1f2937"/>
              <stop offset="50%" style="stop-color:#4b5563"/>
              <stop offset="100%" style="stop-color:#111827"/>
            </linearGradient>
            <linearGradient id="bloodLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style="stop-color:#7f1d1d"/>
              <stop offset="50%" style="stop-color:#ef4444"/>
              <stop offset="100%" style="stop-color:#7f1d1d"/>
            </linearGradient>
          </defs>
          <path d="M70,5 L95,25 L100,50 L98,200 L70,235 L42,200 L40,50 L45,25 Z" fill="url(#darkBlade)" stroke="#111827" stroke-width="3"/>
          <path d="M70,30 L70,220" stroke="url(#bloodLine)" stroke-width="8" fill="none"/>
          <path d="M52,70 L88,78 M50,120 L90,128 M52,170 L88,178" stroke="#dc2626" stroke-width="3" opacity="0.6"/>
          <rect x="28" y="238" width="84" height="15" rx="3" fill="#1f2937" stroke="#4b5563" stroke-width="2"/>
          <rect x="55" y="255" width="30" height="60" rx="5" fill="#111827" stroke="#4b5563" stroke-width="2"/>
          <polygon points="53,268 62,275 53,282" fill="#ef4444"/>
          <polygon points="87,268 78,275 87,282" fill="#ef4444"/>
          <polygon points="53,295 62,302 53,309" fill="#ef4444"/>
          <polygon points="87,295 78,302 87,309" fill="#ef4444"/>
        </svg>
        <div class="effects-layer"></div>
      </div>
      <div class="weapon-name">💀 암흑 처형검</div>
      <div class="weapon-type">강력한 내려치기</div>
      <div class="click-hint">연타하여 공격!</div>
    </div>
    
    <!-- 성검 -->
    <div class="weapon-card" data-attack="slash-right" data-aura="aura-slash-r" data-color="#fbbf24" data-color2="#fef3c7" data-damage="500">
      <div class="weapon-stage">
        <svg class="weapon-svg" width="150" height="320" viewBox="0 0 150 320">
          <defs>
            <linearGradient id="holyBlade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style="stop-color:#fef9c3"/>
              <stop offset="50%" style="stop-color:#ffffff"/>
              <stop offset="100%" style="stop-color:#fef3c7"/>
            </linearGradient>
            <linearGradient id="holyGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style="stop-color:#b45309"/>
              <stop offset="50%" style="stop-color:#fbbf24"/>
              <stop offset="100%" style="stop-color:#92400e"/>
            </linearGradient>
            <filter id="holyGlow">
              <feGaussianBlur stdDeviation="6" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <ellipse cx="75" cy="110" rx="40" ry="90" fill="#fef08a" opacity="0.15"/>
          <polygon points="75,5 93,30 90,190 75,220 60,190 57,30" fill="url(#holyBlade)" stroke="#d97706" stroke-width="2" filter="url(#holyGlow)"/>
          <rect x="70" y="45" width="10" height="130" fill="#fbbf24" opacity="0.6"/>
          <rect x="55" y="100" width="40" height="10" fill="#fbbf24" opacity="0.6"/>
          <path d="M20,228 Q45,205 65,220 L75,240 L85,220 Q105,205 130,228 Q105,248 75,235 Q45,248 20,228" fill="url(#holyGold)" stroke="#92400e" stroke-width="2"/>
          <polygon points="75,225 90,245 75,272 60,245" fill="#ffffff" stroke="#fbbf24" stroke-width="3" filter="url(#holyGlow)"/>
          <rect x="62" y="278" width="26" height="45" rx="5" fill="url(#holyGold)" stroke="#92400e" stroke-width="2"/>
          <rect x="70" y="285" width="10" height="30" fill="#fef3c7" opacity="0.7"/>
        </svg>
        <div class="effects-layer"></div>
      </div>
      <div class="weapon-name">👑 성검 엑스칼리버</div>
      <div class="weapon-type">신성한 일격</div>
      <div class="click-hint">연타하여 공격!</div>
    </div>
    
  </div>
  
  <script>
    let combo = 0;
    let comboTimer = null;
    let totalDamage = 0;
    let attackId = 0;
    
    document.querySelectorAll('.weapon-card').forEach(card => {
      card.addEventListener('click', (e) => {
        e.preventDefault();
        attack(card);
      });
    });
    
    function attack(card) {
      const svg = card.querySelector('.weapon-svg');
      const effectsLayer = card.querySelector('.effects-layer');
      
      const attackType = card.dataset.attack;
      const auraType = card.dataset.aura;
      const color = card.dataset.color;
      const color2 = card.dataset.color2;
      const baseDamage = parseInt(card.dataset.damage);
      
      attackId++;
      const currentAttackId = attackId;
      
      // 콤보 처리
      combo++;
      clearTimeout(comboTimer);
      comboTimer = setTimeout(() => {
        combo = 0;
        document.getElementById('comboUI').classList.remove('show');
      }, 2000);
      
      // 크리티컬
      const critChance = Math.min(0.1 + combo * 0.03, 0.4);
      const isCrit = Math.random() < critChance;
      const damage = Math.floor(baseDamage * (1 + combo * 0.1) * (isCrit ? 2.5 : 1));
      totalDamage += damage;
      document.getElementById('totalDmg').textContent = totalDamage.toLocaleString();
      
      // 무기 애니메이션 (매번 새로 적용)
      svg.style.animation = 'none';
      svg.offsetHeight; // reflow
      svg.style.animation = '';
      svg.classList.remove('slash-right', 'slash-left', 'thrust', 'spin-attack', 'heavy-slam');
      void svg.offsetWidth;
      svg.classList.add(attackType);
      
      // 잔상 생성
      createAfterimage(effectsLayer, svg, color);
      
      // 검기 생성
      setTimeout(() => {
        createAura(effectsLayer, auraType, color, color2);
      }, 50);
      
      // 파티클 생성
      setTimeout(() => {
        createParticles(effectsLayer, color, color2, 20);
        createSparkLines(effectsLayer, color2, 8);
      }, 100);
      
      // 충격파
      setTimeout(() => {
        createShockwave(effectsLayer, color);
      }, 120);
      
      // 히트 플래시
      setTimeout(() => {
        createHitFlash(effectsLayer, color2);
      }, 100);
      
      // 데미지 표시
      setTimeout(() => {
        createDamageNumber(effectsLayer, damage, isCrit, color);
      }, 130);
      
      // 콤보 UI
      if (combo >= 2) {
        const comboUI = document.getElementById('comboUI');
        comboUI.classList.add('show');
        comboUI.classList.remove('pulse');
        void comboUI.offsetWidth;
        comboUI.classList.add('pulse');
        document.getElementById('comboNum').textContent = combo;
      }
      
      // 화면 흔들림 (강공격만)
      if (attackType === 'heavy-slam' || isCrit) {
        document.body.classList.add('shake');
        setTimeout(() => document.body.classList.remove('shake'), 200);
      }
    }
    
    function createAfterimage(container, svg, color) {
      const afterimage = document.createElement('div');
      afterimage.className = 'afterimage';
      afterimage.innerHTML = svg.outerHTML;
      afterimage.querySelector('svg').style.filter = `drop-shadow(0 0 10px ${color}) brightness(1.3)`;
      afterimage.querySelector('svg').style.opacity = '0.6';
      container.appendChild(afterimage);
      setTimeout(() => afterimage.remove(), 300);
    }
    
    function createAura(container, auraType, color, color2) {
      const aura = document.createElement('div');
      aura.className = `sword-aura ${auraType}`;
      
      // 검기 타입에 따른 SVG
      if (auraType.includes('slash-r')) {
        aura.innerHTML = `
          <svg viewBox="0 0 200 200" width="100%" height="100%">
            <defs>
              <linearGradient id="ag${attackId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:${color2}"/>
                <stop offset="50%" style="stop-color:${color}"/>
                <stop offset="100%" style="stop-color:${color};stop-opacity:0"/>
              </linearGradient>
            </defs>
            <path d="M20,180 Q100,100 180,20 Q150,50 100,100 Q50,150 20,180" fill="url(#ag${attackId})" opacity="0.9"/>
            <path d="M30,170 Q100,100 170,30" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.9"/>
            <path d="M40,160 Q100,100 160,40" stroke="${color2}" stroke-width="4" fill="none" stroke-linecap="round"/>
          </svg>`;
      } else if (auraType.includes('slash-l')) {
        aura.innerHTML = `
          <svg viewBox="0 0 200 200" width="100%" height="100%">
            <defs>
              <linearGradient id="ag${attackId}" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style="stop-color:${color2}"/>
                <stop offset="50%" style="stop-color:${color}"/>
                <stop offset="100%" style="stop-color:${color};stop-opacity:0"/>
              </linearGradient>
            </defs>
            <path d="M180,180 Q100,100 20,20 Q50,50 100,100 Q150,150 180,180" fill="url(#ag${attackId})" opacity="0.9"/>
            <path d="M170,170 Q100,100 30,30" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.9"/>
            <path d="M160,160 Q100,100 40,40" stroke="${color2}" stroke-width="4" fill="none" stroke-linecap="round"/>
          </svg>`;
      } else if (auraType.includes('thrust')) {
        aura.innerHTML = `
          <svg viewBox="0 0 200 200" width="100%" height="100%">
            <defs>
              <linearGradient id="ag${attackId}" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" style="stop-color:${color};stop-opacity:0"/>
                <stop offset="50%" style="stop-color:${color}"/>
                <stop offset="100%" style="stop-color:${color2}"/>
              </linearGradient>
            </defs>
            <ellipse cx="100" cy="100" rx="30" ry="90" fill="url(#ag${attackId})" opacity="0.8"/>
            <line x1="100" y1="190" x2="100" y2="10" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.9"/>
            <circle cx="100" cy="20" r="18" fill="${color2}" opacity="0.8"/>
            <circle cx="100" cy="20" r="10" fill="#fff" opacity="0.9"/>
          </svg>`;
      } else if (auraType.includes('spin')) {
        aura.innerHTML = `
          <svg viewBox="0 0 200 200" width="100%" height="100%">
            <defs>
              <linearGradient id="ag${attackId}">
                <stop offset="0%" style="stop-color:${color2}"/>
                <stop offset="100%" style="stop-color:${color};stop-opacity:0"/>
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="80" fill="none" stroke="url(#ag${attackId})" stroke-width="20" opacity="0.7"/>
            <circle cx="100" cy="100" r="60" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="30 15" opacity="0.8"/>
            <circle cx="100" cy="100" r="40" fill="none" stroke="${color2}" stroke-width="3" stroke-dasharray="20 10"/>
          </svg>`;
      } else if (auraType.includes('slam')) {
        aura.innerHTML = `
          <svg viewBox="0 0 200 200" width="100%" height="100%">
            <defs>
              <linearGradient id="ag${attackId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style="stop-color:${color};stop-opacity:0"/>
                <stop offset="50%" style="stop-color:${color}"/>
                <stop offset="100%" style="stop-color:${color2}"/>
              </linearGradient>
            </defs>
            <ellipse cx="100" cy="140" rx="90" ry="45" fill="url(#ag${attackId})" opacity="0.8"/>
            <path d="M30,140 Q100,80 170,140" stroke="${color}" stroke-width="10" fill="none" opacity="0.8"/>
            <path d="M50,140 Q100,95 150,140" stroke="#fff" stroke-width="5" fill="none" opacity="0.9"/>
          </svg>`;
      }
      
      container.appendChild(aura);
      setTimeout(() => aura.remove(), 400);
    }
    
    function createParticles(container, color, color2, count) {
      for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 10 + 5;
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 120 + 60;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        const duration = Math.random() * 0.3 + 0.25;
        const useColor = Math.random() > 0.5 ? color : color2;
        
        particle.style.cssText = `
          width: ${size}px;
          height: ${size}px;
          background: ${useColor};
          box-shadow: 0 0 ${size}px ${useColor}, 0 0 ${size*2}px ${useColor};
          left: calc(50% - ${size/2}px);
          top: calc(45% - ${size/2}px);
          --tx: ${tx}px;
          --ty: ${ty}px;
          animation: particleFly ${duration}s ease-out forwards;
          animation-delay: ${Math.random() * 0.08}s;
        `;
        
        container.appendChild(particle);
        setTimeout(() => particle.remove(), 500);
      }
    }
    
    function createSparkLines(container, color, count) {
      for (let i = 0; i < count; i++) {
        const spark = document.createElement('div');
        spark.className = 'spark-line';
        
        const angle = (Math.random() - 0.5) * 180;
        const length = Math.random() * 60 + 40;
        
        spark.style.cssText = `
          background: linear-gradient(90deg, ${color}, transparent);
          transform: rotate(${angle}deg);
          --len: ${length}px;
          animation-delay: ${Math.random() * 0.1}s;
        `;
        
        container.appendChild(spark);
        setTimeout(() => spark.remove(), 400);
      }
    }
    
    function createShockwave(container, color) {
      const wave = document.createElement('div');
      wave.className = 'shockwave';
      wave.style.borderColor = color;
      wave.style.boxShadow = `0 0 20px ${color}, inset 0 0 20px ${color}`;
      container.appendChild(wave);
      setTimeout(() => wave.remove(), 400);
    }
    
    function createHitFlash(container, color) {
      const flash = document.createElement('div');
      flash.className = 'hit-flash';
      flash.style.background = `radial-gradient(circle, rgba(255,255,255,0.95) 0%, ${color} 30%, transparent 70%)`;
      container.appendChild(flash);
      setTimeout(() => flash.remove(), 250);
    }
    
    function createDamageNumber(container, damage, isCrit, color) {
      const dmg = document.createElement('div');
      dmg.className = `damage-number ${isCrit ? 'crit' : ''}`;
      dmg.textContent = isCrit ? `${damage}!` : damage;
      dmg.style.setProperty('--dmg-color', color);
      
      const offsetX = (Math.random() - 0.5) * 80;
      const offsetY = Math.random() * 30;
      dmg.style.left = `calc(50% + ${offsetX}px)`;
      dmg.style.top = `calc(35% + ${offsetY}px)`;
      
      container.appendChild(dmg);
      setTimeout(() => dmg.remove(), 900);
    }
  </script>
</body>
</html>