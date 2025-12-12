<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>대검 Lv.21-30</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      background: linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #1a1a2e 100%);
      padding: 40px 20px;
      font-family: 'Segoe UI', sans-serif;
    }
    h1 { text-align: center; color: #a855f7; margin-bottom: 10px; font-size: 2em; text-shadow: 0 0 20px rgba(168,85,247,0.5); }
    .subtitle { text-align: center; color: #64748b; margin-bottom: 40px; }
    .weapons-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 28px;
      max-width: 1900px;
      margin: 0 auto;
    }
    .weapon-card {
      background: rgba(0,0,0,0.6);
      border-radius: 20px;
      padding: 26px;
      text-align: center;
      border: 2px solid #333;
      transition: all 0.3s;
      min-height: 380px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .weapon-card:hover { transform: translateY(-8px); box-shadow: 0 20px 50px rgba(0,0,0,0.6); }
    .weapon-card.rare { border-color: #3b82f6; box-shadow: 0 0 25px rgba(59,130,246,0.2); }
    .weapon-card.epic { border-color: #a855f7; box-shadow: 0 0 30px rgba(168,85,247,0.25); }
    .weapon-card.legendary { border-color: #f59e0b; box-shadow: 0 0 35px rgba(245,158,11,0.3); }
    
    .level-badge { padding: 5px 14px; border-radius: 15px; font-size: 13px; font-weight: bold; margin-bottom: 14px; }
    .rare .level-badge { background: #2563eb; color: white; }
    .epic .level-badge { background: #7c3aed; color: white; }
    .legendary .level-badge { background: linear-gradient(135deg, #f59e0b, #fbbf24); color: #1a1a2e; }
    
    .weapon-name { color: #e2e8f0; font-size: 16px; margin-top: auto; font-weight: 600; }
    .weapon-desc { color: #64748b; font-size: 11px; margin-top: 5px; }
    
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
    @keyframes pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
    @keyframes wave { 0%, 100% { transform: rotate(-2deg); } 50% { transform: rotate(2deg); } }
    @keyframes glow { 0%, 100% { filter: drop-shadow(0 0 5px currentColor); } 50% { filter: drop-shadow(0 0 15px currentColor); } }
    @keyframes flame { 0%, 100% { opacity: 0.7; transform: scaleY(1); } 50% { opacity: 1; transform: scaleY(1.1); } }
    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    
    .float { animation: float 3s ease-in-out infinite; }
    .pulse { animation: pulse 2s ease-in-out infinite; }
    .wave { animation: wave 2s ease-in-out infinite; transform-origin: bottom center; }
    .glow { animation: glow 2s ease-in-out infinite; }
    .flame { animation: flame 1s ease-in-out infinite; }
    .spin { animation: spin 8s linear infinite; }
  </style>
</head>
<body>
  <h1>⚔️ 대검 Lv.21-30</h1>
  <p class="subtitle">강력한 전사의 무기</p>
  
  <div class="weapons-container">
    
    <!-- Lv.21 플램버그 (물결 날) -->
    <div class="weapon-card rare">
      <div class="level-badge">Lv.21</div>
      <svg class="wave" width="100" height="300" viewBox="0 0 100 300">
        <defs>
          <linearGradient id="flamberge21" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#4b5563"/>
            <stop offset="50%" style="stop-color:#9ca3af"/>
            <stop offset="100%" style="stop-color:#374151"/>
          </linearGradient>
        </defs>
        <!-- 물결치는 양날 -->
        <path d="M50,10 
                 Q60,30 55,50 Q60,70 55,90 Q60,110 55,130 Q60,150 55,170 Q58,185 50,200
                 Q42,185 45,170 Q40,150 45,130 Q40,110 45,90 Q40,70 45,50 Q40,30 50,10" 
              fill="url(#flamberge21)" stroke="#374151" stroke-width="1"/>
        <!-- 중앙 혈조 -->
        <path d="M50,25 Q52,60 50,100 Q52,140 50,180" stroke="#6b7280" stroke-width="3" fill="none" opacity="0.5"/>
        <!-- 직선 가드 -->
        <rect x="20" y="202" width="60" height="8" rx="2" fill="#374151" stroke="#1f2937" stroke-width="1"/>
        <circle cx="25" cy="206" r="4" fill="#6b7280"/>
        <circle cx="75" cy="206" r="4" fill="#6b7280"/>
        <!-- 긴 가죽 손잡이 -->
        <rect x="42" y="212" width="16" height="55" rx="3" fill="#78350f" stroke="#451a03" stroke-width="1"/>
        <!-- 가죽 밴드 -->
        <rect x="40" y="220" width="20" height="4" fill="#92400e"/>
        <rect x="40" y="235" width="20" height="4" fill="#92400e"/>
        <rect x="40" y="250" width="20" height="4" fill="#92400e"/>
        <!-- 둥근 폼멜 -->
        <circle cx="50" cy="278" r="10" fill="#374151" stroke="#1f2937" stroke-width="2"/>
      </svg>
      <div class="weapon-name">플램버그</div>
      <div class="weapon-desc">물결치는 상처를 남긴다</div>
    </div>
    
    <!-- Lv.22 글라디우스 (짧고 넓은 로마검) -->
    <div class="weapon-card rare">
      <div class="level-badge">Lv.22</div>
      <svg class="float" width="90" height="280" viewBox="0 0 90 280">
        <defs>
          <linearGradient id="gladius22" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#6b7280"/>
            <stop offset="50%" style="stop-color:#d1d5db"/>
            <stop offset="100%" style="stop-color:#4b5563"/>
          </linearGradient>
          <linearGradient id="gold22" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#92400e"/>
            <stop offset="50%" style="stop-color:#fbbf24"/>
            <stop offset="100%" style="stop-color:#78350f"/>
          </linearGradient>
        </defs>
        <!-- 넓고 짧은 잎사귀형 날 -->
        <path d="M45,10 Q65,40 60,80 Q58,110 45,140 Q32,110 30,80 Q25,40 45,10" fill="url(#gladius22)" stroke="#4b5563" stroke-width="1"/>
        <!-- 중앙 능선 -->
        <path d="M45,20 L45,130" stroke="#e5e7eb" stroke-width="3" opacity="0.6"/>
        <!-- 로마식 가드 (작은 원형) -->
        <ellipse cx="45" cy="148" rx="20" ry="8" fill="url(#gold22)" stroke="#78350f" stroke-width="1"/>
        <!-- 뼈/상아 손잡이 -->
        <path d="M38,158 Q35,180 38,200 Q40,210 45,215 Q50,210 52,200 Q55,180 52,158" fill="#e7e5e4" stroke="#a8a29e" stroke-width="1"/>
        <!-- 손잡이 홈 -->
        <ellipse cx="45" cy="175" rx="5" ry="8" fill="#d6d3d1"/>
        <ellipse cx="45" cy="200" rx="4" ry="6" fill="#d6d3d1"/>
        <!-- 독수리 폼멜 -->
        <ellipse cx="45" cy="228" rx="12" ry="10" fill="url(#gold22)" stroke="#78350f" stroke-width="1"/>
        <text x="40" y="232" font-size="12" fill="#451a03">🦅</text>
      </svg>
      <div class="weapon-name">글라디우스</div>
      <div class="weapon-desc">로마 군단의 검</div>
    </div>
    
    <!-- Lv.23 크리스 (지그재그 단검) -->
    <div class="weapon-card rare">
      <div class="level-badge">Lv.23</div>
      <svg class="float" width="90" height="290" viewBox="0 0 90 290">
        <defs>
          <linearGradient id="kris23" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#1f2937"/>
            <stop offset="50%" style="stop-color:#4b5563"/>
            <stop offset="100%" style="stop-color:#111827"/>
          </linearGradient>
          <linearGradient id="brass23" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#78350f"/>
            <stop offset="50%" style="stop-color:#d97706"/>
            <stop offset="100%" style="stop-color:#713f12"/>
          </linearGradient>
        </defs>
        <!-- 지그재그 물결 날 -->
        <path d="M45,10 
                 L55,35 L40,55 L58,80 L38,105 L55,130 L42,155 L50,170
                 L45,175
                 L40,170 L48,155 L35,130 L52,105 L32,80 L50,55 L35,35 Z" 
              fill="url(#kris23)" stroke="#374151" stroke-width="1"/>
        <!-- 다마스커스 패턴 -->
        <path d="M43,30 Q50,50 43,70 Q50,90 43,110 Q50,130 45,160" stroke="#6b7280" stroke-width="1" fill="none" opacity="0.4"/>
        <!-- 나가 가드 (뱀/용) -->
        <path d="M20,180 Q30,170 45,178 Q60,170 70,180 Q60,190 45,185 Q30,190 20,180" fill="url(#brass23)" stroke="#78350f" stroke-width="1"/>
        <!-- 용 머리 장식 -->
        <circle cx="25" cy="180" r="5" fill="#d97706"/>
        <circle cx="65" cy="180" r="5" fill="#d97706"/>
        <!-- 나무 손잡이 (곡선) -->
        <path d="M38,192 Q32,215 35,240 Q38,250 45,255 Q52,250 55,240 Q58,215 52,192" fill="#451a03" stroke="#78350f" stroke-width="1"/>
        <!-- 금속 밴드 -->
        <ellipse cx="45" cy="205" rx="8" ry="4" fill="url(#brass23)"/>
        <ellipse cx="45" cy="235" rx="7" ry="4" fill="url(#brass23)"/>
      </svg>
      <div class="weapon-name">크리스</div>
      <div class="weapon-desc">동남아의 신비한 검</div>
    </div>
    
    <!-- Lv.24 팔카타 (역곡선 검) -->
    <div class="weapon-card rare">
      <div class="level-badge">Lv.24</div>
      <svg class="wave" width="110" height="290" viewBox="0 0 110 290">
        <defs>
          <linearGradient id="falcata24" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#57534e"/>
            <stop offset="50%" style="stop-color:#a8a29e"/>
            <stop offset="100%" style="stop-color:#44403c"/>
          </linearGradient>
        </defs>
        <!-- 안쪽으로 휜 독특한 곡선 -->
        <path d="M70,15 Q85,20 80,50 Q70,90 50,130 Q35,160 40,180 L50,185 L55,180 Q55,155 70,120 Q85,80 85,40 Q88,25 70,15" fill="url(#falcata24)" stroke="#44403c" stroke-width="1"/>
        <!-- 등 두께 -->
        <path d="M70,15 Q88,25 85,40 Q85,80 70,120 Q55,155 55,180" stroke="#78716c" stroke-width="3" fill="none"/>
        <!-- 말 머리 가드 -->
        <path d="M30,190 Q25,180 35,175 Q45,172 55,180 L55,195 L45,198 Q35,195 30,190" fill="#44403c" stroke="#292524" stroke-width="1"/>
        <!-- 말 눈 -->
        <circle cx="38" cy="183" r="3" fill="#1f2937"/>
        <circle cx="38" cy="183" r="1" fill="#78716c"/>
        <!-- 짧은 손잡이 -->
        <rect x="45" y="200" width="15" height="40" rx="3" fill="#78350f" stroke="#451a03" stroke-width="1"/>
        <!-- 그립 -->
        <ellipse cx="52" cy="215" rx="6" ry="4" fill="#92400e"/>
        <ellipse cx="52" cy="230" rx="6" ry="4" fill="#92400e"/>
        <!-- 새 머리 폼멜 -->
        <path d="M45,242 Q52,238 60,242 Q55,260 52,265 Q50,260 45,242" fill="#44403c" stroke="#292524" stroke-width="1"/>
      </svg>
      <div class="weapon-name">팔카타</div>
      <div class="weapon-desc">이베리아의 전투검</div>
    </div>
    
    <!-- Lv.25 즈웨이핸더 (거대 양손검) -->
    <div class="weapon-card rare">
      <div class="level-badge">Lv.25</div>
      <svg class="float" width="100" height="320" viewBox="0 0 100 320">
        <defs>
          <linearGradient id="zwei25" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#4b5563"/>
            <stop offset="50%" style="stop-color:#9ca3af"/>
            <stop offset="100%" style="stop-color:#374151"/>
          </linearGradient>
        </defs>
        <!-- 매우 길고 넓은 날 -->
        <polygon points="50,5 62,20 60,180 50,195 40,180 38,20" fill="url(#zwei25)" stroke="#374151" stroke-width="1"/>
        <!-- 혈조 -->
        <rect x="46" y="30" width="8" height="140" rx="2" fill="#374151" opacity="0.5"/>
        <!-- 패링 훅 -->
        <path d="M38,180 L25,175 L20,185 L30,190" fill="url(#zwei25)" stroke="#374151" stroke-width="1"/>
        <path d="M62,180 L75,175 L80,185 L70,190" fill="url(#zwei25)" stroke="#374151" stroke-width="1"/>
        <!-- 큰 크로스가드 -->
        <rect x="15" y="196" width="70" height="10" rx="2" fill="#374151" stroke="#1f2937" stroke-width="2"/>
        <!-- 리카소 (날없는 부분) -->
        <rect x="42" y="208" width="16" height="30" fill="#6b7280" stroke="#4b5563" stroke-width="1"/>
        <!-- 서브 가드 -->
        <rect x="30" y="238" width="40" height="6" rx="1" fill="#374151"/>
        <!-- 긴 가죽 손잡이 -->
        <rect x="42" y="246" width="16" height="50" rx="2" fill="#78350f" stroke="#451a03" stroke-width="1"/>
        <!-- 나선 그립 -->
        <path d="M42,255 L58,250 M42,265 L58,260 M42,275 L58,270 M42,285 L58,280" stroke="#451a03" stroke-width="2"/>
        <!-- 큰 폼멜 -->
        <polygon points="50,300 60,310 50,325 40,310" fill="#374151" stroke="#1f2937" stroke-width="1"/>
      </svg>
      <div class="weapon-name">즈웨이핸더</div>
      <div class="weapon-desc">거인의 양손 대검</div>
    </div>
    
    <!-- Lv.26 삼지 검 (세 갈래) -->
    <div class="weapon-card epic">
      <div class="level-badge">Lv.26</div>
      <svg class="float" width="110" height="300" viewBox="0 0 110 300">
        <defs>
          <linearGradient id="trident26" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#0e7490"/>
            <stop offset="50%" style="stop-color:#22d3ee"/>
            <stop offset="100%" style="stop-color:#0891b2"/>
          </linearGradient>
          <filter id="seaGlow26">
            <feGaussianBlur stdDeviation="2" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 세 갈래 날 -->
        <polygon points="55,5 60,15 58,80 55,90 52,80 50,15" fill="url(#trident26)" stroke="#0e7490" stroke-width="1"/>
        <polygon points="25,30 35,25 45,70 40,85 30,75" fill="url(#trident26)" stroke="#0e7490" stroke-width="1"/>
        <polygon points="85,30 75,25 65,70 70,85 80,75" fill="url(#trident26)" stroke="#0e7490" stroke-width="1"/>
        <!-- 연결부 -->
        <path d="M35,75 Q55,100 75,75" fill="url(#trident26)" stroke="#0e7490" stroke-width="1"/>
        <rect x="48" y="90" width="14" height="80" fill="url(#trident26)" stroke="#0e7490" stroke-width="1"/>
        <!-- 파도 가드 -->
        <path d="M25,175 Q40,165 55,175 Q70,165 85,175 Q70,185 55,178 Q40,185 25,175" fill="#0891b2" stroke="#0e7490" stroke-width="1" filter="url(#seaGlow26)"/>
        <!-- 조개 장식 -->
        <ellipse cx="55" cy="175" rx="8" ry="6" fill="#67e8f9" stroke="#22d3ee" stroke-width="1"/>
        <!-- 산호 손잡이 -->
        <rect x="47" y="188" width="16" height="70" rx="4" fill="#0e7490" stroke="#164e63" stroke-width="1"/>
        <!-- 해초 감김 -->
        <path d="M47,200 Q55,195 63,200 M47,220 Q55,215 63,220 M47,240 Q55,235 63,240" stroke="#22d3ee" stroke-width="2" fill="none" opacity="0.6"/>
        <!-- 진주 폼멜 -->
        <circle cx="55" cy="270" r="12" fill="#e0f2fe" stroke="#67e8f9" stroke-width="2" filter="url(#seaGlow26)"/>
        <circle cx="52" cy="267" r="4" fill="#ffffff" opacity="0.6"/>
      </svg>
      <div class="weapon-name">해신의 삼지검</div>
      <div class="weapon-desc">🌊 바다의 힘을 담은 검</div>
    </div>
    
    <!-- Lv.27 분리검 (두 조각) -->
    <div class="weapon-card epic">
      <div class="level-badge">Lv.27</div>
      <svg class="float" width="110" height="300" viewBox="0 0 110 300">
        <defs>
          <linearGradient id="split27" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#374151"/>
            <stop offset="50%" style="stop-color:#6b7280"/>
            <stop offset="100%" style="stop-color:#1f2937"/>
          </linearGradient>
          <linearGradient id="energy27" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#a855f7"/>
            <stop offset="100%" style="stop-color:#7c3aed"/>
          </linearGradient>
        </defs>
        <!-- 왼쪽 반검 -->
        <polygon points="35,10 45,20 43,100 35,120 30,100 28,20" fill="url(#split27)" stroke="#374151" stroke-width="1"/>
        <!-- 오른쪽 반검 -->
        <polygon points="75,10 85,20 82,100 75,120 70,100 67,20" fill="url(#split27)" stroke="#374151" stroke-width="1"/>
        <!-- 에너지 연결 -->
        <path d="M43,60 Q55,50 67,60" stroke="url(#energy27)" stroke-width="3" fill="none" class="pulse"/>
        <path d="M43,90 Q55,80 67,90" stroke="url(#energy27)" stroke-width="3" fill="none" class="pulse" style="animation-delay:0.5s"/>
        <!-- 에너지 파티클 -->
        <circle cx="55" cy="55" r="3" fill="#a855f7" class="pulse"/>
        <circle cx="55" cy="85" r="3" fill="#c084fc" class="pulse" style="animation-delay:0.3s"/>
        <!-- 합쳐지는 부분 -->
        <path d="M35,122 L45,130 L55,140 L65,130 L75,122 L65,145 L55,160 L45,145 Z" fill="url(#split27)" stroke="#374151" stroke-width="1"/>
        <!-- 보라색 보석 가드 -->
        <ellipse cx="55" cy="168" rx="25" ry="10" fill="#4c1d95" stroke="#7c3aed" stroke-width="2"/>
        <polygon points="55,160 65,168 55,180 45,168" fill="#a855f7" class="pulse"/>
        <!-- 손잡이 -->
        <rect x="47" y="180" width="16" height="70" rx="3" fill="#1f2937" stroke="#7c3aed" stroke-width="1"/>
        <!-- 보라 크리스탈 -->
        <rect x="51" y="195" width="8" height="15" rx="2" fill="#a855f7" opacity="0.6"/>
        <rect x="51" y="220" width="8" height="15" rx="2" fill="#c084fc" opacity="0.5"/>
        <!-- 분리된 폼멜 -->
        <circle cx="47" cy="262" r="8" fill="#4c1d95" stroke="#7c3aed" stroke-width="1"/>
        <circle cx="63" cy="262" r="8" fill="#4c1d95" stroke="#7c3aed" stroke-width="1"/>
        <path d="M47,262 L63,262" stroke="#a855f7" stroke-width="2" class="pulse"/>
      </svg>
      <div class="weapon-name">분리검 쌍둥이</div>
      <div class="weapon-desc">✨ 하나이자 둘인 검</div>
    </div>
    
    <!-- Lv.28 톱니 대검 (거대 톱니) -->
    <div class="weapon-card epic">
      <div class="level-badge">Lv.28</div>
      <svg class="float" width="110" height="310" viewBox="0 0 110 310">
        <defs>
          <linearGradient id="shark28" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#1f2937"/>
            <stop offset="50%" style="stop-color:#374151"/>
            <stop offset="100%" style="stop-color:#111827"/>
          </linearGradient>
        </defs>
        <!-- 톱니가 양쪽에 있는 거대한 날 -->
        <path d="M55,5 
                 L70,20 L65,30 L75,45 L68,60 L78,80 L70,100 L80,120 L72,140 L75,160 
                 L55,180
                 L35,160 L38,140 L30,120 L40,100 L32,80 L42,60 L35,45 L45,30 L40,20 Z" 
              fill="url(#shark28)" stroke="#111827" stroke-width="2"/>
        <!-- 피 흔적 -->
        <ellipse cx="65" cy="55" rx="4" ry="5" fill="#7f1d1d" opacity="0.5"/>
        <ellipse cx="42" cy="95" rx="5" ry="4" fill="#991b1b" opacity="0.4"/>
        <ellipse cx="68" cy="135" rx="4" ry="6" fill="#7f1d1d" opacity="0.5"/>
        <!-- 견고한 가드 -->
        <rect x="30" y="182" width="50" height="12" rx="2" fill="#374151" stroke="#1f2937" stroke-width="2"/>
        <!-- 볼트 -->
        <circle cx="38" cy="188" r="4" fill="#6b7280"/>
        <circle cx="72" cy="188" r="4" fill="#6b7280"/>
        <!-- 두꺼운 손잡이 -->
        <rect x="45" y="196" width="20" height="70" rx="4" fill="#1f2937" stroke="#374151" stroke-width="1"/>
        <!-- 스파이크 그립 -->
        <polygon points="43,210 48,215 43,220" fill="#374151"/>
        <polygon points="67,210 62,215 67,220" fill="#374151"/>
        <polygon points="43,235 48,240 43,245" fill="#374151"/>
        <polygon points="67,235 62,240 67,245" fill="#374151"/>
        <!-- 해골 폼멜 -->
        <ellipse cx="55" cy="280" rx="14" ry="12" fill="#374151" stroke="#1f2937" stroke-width="2"/>
        <circle cx="50" cy="277" r="3" fill="#111827"/>
        <circle cx="60" cy="277" r="3" fill="#111827"/>
        <path d="M50,286 L52,288 L55,286 L58,288 L60,286" stroke="#111827" stroke-width="2" fill="none"/>
      </svg>
      <div class="weapon-name">상어이빨 대검</div>
      <div class="weapon-desc">잔인한 포식자의 무기</div>
    </div>
    
    <!-- Lv.29 용린 검 (비늘 패턴) -->
    <div class="weapon-card legendary">
      <div class="level-badge">Lv.29</div>
      <svg class="float" width="110" height="310" viewBox="0 0 110 310">
        <defs>
          <linearGradient id="dragon29" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#7f1d1d"/>
            <stop offset="50%" style="stop-color:#dc2626"/>
            <stop offset="100%" style="stop-color:#991b1b"/>
          </linearGradient>
          <linearGradient id="gold29" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#92400e"/>
            <stop offset="50%" style="stop-color:#fbbf24"/>
            <stop offset="100%" style="stop-color:#78350f"/>
          </linearGradient>
          <filter id="fireGlow29">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 불꽃 파티클 -->
        <circle cx="45" cy="25" r="4" fill="#fbbf24" class="flame"/>
        <circle cx="68" cy="50" r="3" fill="#f97316" class="flame" style="animation-delay:0.2s"/>
        <circle cx="42" cy="85" r="4" fill="#fbbf24" class="flame" style="animation-delay:0.4s"/>
        <circle cx="70" cy="120" r="3" fill="#f97316" class="flame" style="animation-delay:0.6s"/>
        <!-- 용 비늘 검날 -->
        <path d="M55,8 L68,25 L66,180 L55,200 L44,180 L42,25 Z" fill="url(#dragon29)" stroke="#7f1d1d" stroke-width="1" filter="url(#fireGlow29)"/>
        <!-- 비늘 패턴 -->
        <path d="M48,40 Q55,35 62,40 M46,65 Q55,58 64,65 M45,90 Q55,82 65,90 M46,115 Q55,107 64,115 M47,140 Q55,132 63,140 M48,165 Q55,158 62,165" stroke="#ef4444" stroke-width="2" fill="none" opacity="0.6"/>
        <!-- 중앙 용 문양 -->
        <path d="M55,50 L58,70 L55,90 L52,70 Z" fill="#fbbf24" opacity="0.5"/>
        <!-- 용 날개 가드 -->
        <path d="M15,205 Q25,185 45,195 L55,210 L65,195 Q85,185 95,205 Q80,215 55,208 Q30,215 15,205" fill="url(#gold29)" stroke="#92400e" stroke-width="1"/>
        <!-- 루비 눈 -->
        <circle cx="35" cy="200" r="5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1" class="pulse"/>
        <circle cx="75" cy="200" r="5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1" class="pulse"/>
        <!-- 용가죽 손잡이 -->
        <rect x="46" y="218" width="18" height="55" rx="4" fill="#7f1d1d" stroke="#991b1b" stroke-width="1"/>
        <!-- 비늘 텍스처 -->
        <path d="M48,230 Q55,225 62,230 M48,248 Q55,243 62,248 M48,265 Q55,260 62,265" stroke="#dc2626" stroke-width="2" fill="none" opacity="0.5"/>
        <!-- 용 꼬리 폼멜 -->
        <path d="M55,275 Q65,280 60,295 Q55,310 50,295 Q45,280 55,275" fill="url(#dragon29)" stroke="#7f1d1d" stroke-width="1"/>
      </svg>
      <div class="weapon-name">용린 대검</div>
      <div class="weapon-desc">🐉 드래곤의 비늘로 만든 검</div>
    </div>
    
    <!-- Lv.30 성검 (신성한 빛) -->
    <div class="weapon-card legendary">
      <div class="level-badge">Lv.30</div>
      <svg class="float" width="120" height="320" viewBox="0 0 120 320">
        <defs>
          <linearGradient id="holy30" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#fef9c3"/>
            <stop offset="50%" style="stop-color:#ffffff"/>
            <stop offset="100%" style="stop-color:#fef3c7"/>
          </linearGradient>
          <linearGradient id="goldHoly30" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#b45309"/>
            <stop offset="50%" style="stop-color:#fbbf24"/>
            <stop offset="100%" style="stop-color:#92400e"/>
          </linearGradient>
          <filter id="holyGlow30">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <!-- 빛줄기 -->
        <line x1="60" y1="0" x2="60" y2="-20" stroke="#fef08a" stroke-width="3" class="pulse"/>
        <line x1="85" y1="30" x2="100" y2="15" stroke="#fbbf24" stroke-width="2" class="pulse" style="animation-delay:0.2s"/>
        <line x1="35" y1="30" x2="20" y2="15" stroke="#fbbf24" stroke-width="2" class="pulse" style="animation-delay:0.4s"/>
        <!-- 신성한 오라 -->
        <ellipse cx="60" cy="100" rx="35" ry="80" fill="#fef08a" opacity="0.1" class="pulse"/>
        <!-- 성검 날 -->
        <polygon points="60,5 73,25 71,170 60,190 49,170 47,25" fill="url(#holy30)" stroke="#d97706" stroke-width="1" filter="url(#holyGlow30)"/>
        <!-- 십자가 문양 -->
        <rect x="56" y="40" width="8" height="100" fill="#fbbf24" opacity="0.5"/>
        <rect x="45" y="80" width="30" height="8" fill="#fbbf24" opacity="0.5"/>
        <!-- 천사 날개 가드 -->
        <path d="M15,200 Q25,180 45,190 L60,205 L75,190 Q95,180 105,200 Q90,210 60,202 Q30,210 15,200" fill="url(#goldHoly30)" stroke="#92400e" stroke-width="1"/>
        <!-- 깃털 디테일 -->
        <path d="M25,195 Q30,188 40,193" stroke="#fef3c7" stroke-width="1" fill="none"/>
        <path d="M95,195 Q90,188 80,193" stroke="#fef3c7" stroke-width="1" fill="none"/>
        <!-- 성스러운 보석 -->
        <polygon points="60,195 70,208 60,225 50,208" fill="#ffffff" stroke="#fbbf24" stroke-width="2" filter="url(#holyGlow30)"/>
        <polygon points="60,202 65,208 60,218 55,208" fill="#fef9c3" class="pulse"/>
        <!-- 황금 손잡이 -->
        <rect x="50" y="228" width="20" height="55" rx="4" fill="url(#goldHoly30)" stroke="#92400e" stroke-width="1"/>
        <!-- 십자가 각인 -->
        <rect x="58" y="238" width="4" height="35" fill="#fef3c7" opacity="0.7"/>
        <rect x="52" y="253" width="16" height="4" fill="#fef3c7" opacity="0.7"/>
        <!-- 성배 폼멜 -->
        <path d="M50,288 Q45,295 50,305 L55,310 L60,310 L65,310 L70,305 Q75,295 70,288 Z" fill="url(#goldHoly30)" stroke="#92400e" stroke-width="1"/>
        <ellipse cx="60" cy="292" rx="6" ry="3" fill="#fef3c7" opacity="0.6"/>
      </svg>
      <div class="weapon-name">성검 엑스칼리버</div>
      <div class="weapon-desc">👑 선택받은 자의 검</div>
    </div>
    
  </div>
  
  <div style="margin-top:40px; background:rgba(0,0,0,0.5); border-radius:16px; padding:25px; max-width:1100px; margin-left:auto; margin-right:auto;">
    <h3 style="color:#a855f7; margin-bottom:15px;">📋 무기 형태 목록</h3>
    <ul style="color:#64748b; padding-left:20px; line-height:2;">
      <li><span style="color:#3b82f6;">Lv.21:</span> 플램버그 - 물결치는 양날 형태</li>
      <li><span style="color:#3b82f6;">Lv.22:</span> 글라디우스 - 넓고 짧은 잎사귀형 로마검</li>
      <li><span style="color:#3b82f6;">Lv.23:</span> 크리스 - 지그재그 웨이브 단검</li>
      <li><span style="color:#3b82f6;">Lv.24:</span> 팔카타 - 안쪽으로 휜 역곡선</li>
      <li><span style="color:#3b82f6;">Lv.25:</span> 즈웨이핸더 - 매우 길고 거대한 양손검</li>
      <li><span style="color:#a855f7;">Lv.26:</span> 삼지검 - 세 갈래 해신의 무기</li>
      <li><span style="color:#a855f7;">Lv.27:</span> 분리검 - 두 조각으로 나뉜 쌍둥이 검</li>
      <li><span style="color:#a855f7;">Lv.28:</span> 상어이빨 대검 - 양쪽 거대 톱니</li>
      <li><span style="color:#f59e0b;">Lv.29:</span> 용린 대검 - 드래곤 비늘 패턴, 불꽃</li>
      <li><span style="color:#f59e0b;">Lv.30:</span> 성검 엑스칼리버 - 천사 날개 가드, 신성한 빛</li>
    </ul>
  </div>
</body>
</html>