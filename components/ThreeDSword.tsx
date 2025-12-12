import React from 'react';

interface ThreeDSwordProps {
  level: number;
  isEnhancing: boolean;
  isAttacking: boolean;
}

const ThreeDSword: React.FC<ThreeDSwordProps> = React.memo(({ level, isEnhancing, isAttacking }) => {
  const attackAnim = isAttacking ? 'animate-slash' : 'animate-float';
  const enhanceAnim = isEnhancing ? 'animate-enhance-glow brightness-125 scale-105' : '';

  const renderSword = () => {
    // Lv.1 녹슨 단검
    if (level === 1) {
      return (
        <svg className={attackAnim} width="80" height="220" viewBox="0 0 80 220">
          <defs>
            <linearGradient id={`rust1-${level}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#78716c' }} />
              <stop offset="30%" style={{ stopColor: '#a16207' }} />
              <stop offset="60%" style={{ stopColor: '#78716c' }} />
              <stop offset="100%" style={{ stopColor: '#57534e' }} />
            </linearGradient>
          </defs>
          <path d="M40,15 L48,25 Q52,50 50,80 Q53,100 48,120 L40,135 L32,120 Q27,100 30,80 Q28,50 32,25 Z" fill={`url(#rust1-${level})`} stroke="#57534e" strokeWidth="1"/>
          <ellipse cx="38" cy="50" rx="5" ry="4" fill="#92400e" opacity="0.6"/>
          <ellipse cx="44" cy="85" rx="4" ry="5" fill="#78350f" opacity="0.5"/>
          <ellipse cx="36" cy="110" rx="3" ry="3" fill="#92400e" opacity="0.5"/>
          <rect x="30" y="138" width="20" height="8" rx="2" fill="#57534e" stroke="#44403c" strokeWidth="1"/>
          <rect x="35" y="148" width="10" height="45" rx="2" fill="#78350f" stroke="#451a03" strokeWidth="1"/>
          <line x1="38" y1="155" x2="38" y2="188" stroke="#451a03" strokeWidth="1" opacity="0.5"/>
          <circle cx="40" cy="200" r="7" fill="#57534e" stroke="#44403c" strokeWidth="1"/>
        </svg>
      );
    }

    // Lv.2 철제 단검
    if (level === 2) {
      return (
        <svg className={attackAnim} width="80" height="220" viewBox="0 0 80 220">
          <defs>
            <linearGradient id={`steel2-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#6b7280' }} />
              <stop offset="50%" style={{ stopColor: '#9ca3af' }} />
              <stop offset="100%" style={{ stopColor: '#4b5563' }} />
            </linearGradient>
          </defs>
          <polygon points="40,10 50,30 50,125 40,140 30,125 30,30" fill={`url(#steel2-${level})`} stroke="#374151" strokeWidth="1"/>
          <line x1="40" y1="20" x2="40" y2="130" stroke="#d1d5db" strokeWidth="2" opacity="0.5"/>
          <rect x="25" y="142" width="30" height="10" rx="2" fill="#4b5563" stroke="#374151" strokeWidth="1"/>
          <rect x="34" y="154" width="12" height="40" rx="2" fill="#78350f"/>
          <rect x="33" y="160" width="14" height="4" fill="#92400e"/>
          <rect x="33" y="172" width="14" height="4" fill="#92400e"/>
          <rect x="33" y="184" width="14" height="4" fill="#92400e"/>
          <circle cx="40" cy="202" r="8" fill="#4b5563" stroke="#374151" strokeWidth="1"/>
          <circle cx="40" cy="202" r="3" fill="#6b7280"/>
        </svg>
      );
    }

    // Lv.3 사냥꾼의 단검
    if (level === 3) {
      return (
        <svg className={attackAnim} width="80" height="220" viewBox="0 0 80 220">
          <defs>
            <linearGradient id={`hunter3-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#57534e' }} />
              <stop offset="50%" style={{ stopColor: '#78716c' }} />
              <stop offset="100%" style={{ stopColor: '#44403c' }} />
            </linearGradient>
          </defs>
          <path d="M40,10 Q55,40 52,80 Q55,110 45,140 L40,145 L38,140 Q42,110 40,80 Q35,40 40,10" fill={`url(#hunter3-${level})`} stroke="#374151" strokeWidth="1"/>
          <path d="M38,50 L35,55 L38,60 L35,65 L38,70 L35,75 L38,80" stroke="#44403c" strokeWidth="2" fill="none"/>
          <ellipse cx="40" cy="150" rx="18" ry="6" fill="#e7e5e4" stroke="#a8a29e" strokeWidth="1"/>
          <circle cx="28" cy="150" r="4" fill="#d6d3d1"/>
          <circle cx="52" cy="150" r="4" fill="#d6d3d1"/>
          <rect x="34" y="158" width="12" height="38" rx="3" fill="#92400e"/>
          <ellipse cx="40" cy="168" rx="4" ry="3" fill="#e7e5e4"/>
          <ellipse cx="40" cy="182" rx="4" ry="3" fill="#e7e5e4"/>
          <path d="M35,198 L40,215 L45,198" fill="#e7e5e4" stroke="#a8a29e" strokeWidth="1"/>
        </svg>
      );
    }

    // Lv.4 도적의 단검
    if (level === 4) {
      return (
        <svg className={attackAnim} width="80" height="220" viewBox="0 0 80 220">
          <defs>
            <linearGradient id={`thief4-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#1f2937' }} />
              <stop offset="50%" style={{ stopColor: '#374151' }} />
              <stop offset="100%" style={{ stopColor: '#111827' }} />
            </linearGradient>
          </defs>
          <path d="M40,8 L46,40 L45,130 L40,145 L35,130 L34,40 Z" fill={`url(#thief4-${level})`} stroke="#1f2937" strokeWidth="1"/>
          <line x1="40" y1="15" x2="40" y2="135" stroke="#6b7280" strokeWidth="1" opacity="0.5"/>
          <path d="M22,148 Q30,142 40,148 Q50,154 58,148" fill="none" stroke="#374151" strokeWidth="6" strokeLinecap="round"/>
          <rect x="35" y="155" width="10" height="42" rx="2" fill="#1f2937"/>
          <path d="M35,162 L45,158 M35,170 L45,166 M35,178 L45,174 M35,186 L45,182 M35,194 L45,190" stroke="#374151" strokeWidth="2"/>
          <polygon points="40,200 47,210 40,220 33,210" fill="#374151" stroke="#1f2937" strokeWidth="1"/>
        </svg>
      );
    }

    // Lv.5 부싯돌 단검
    if (level === 5) {
      return (
        <svg className={attackAnim} width="80" height="220" viewBox="0 0 80 220">
          <defs>
            <linearGradient id={`flint5-${level}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#44403c' }} />
              <stop offset="30%" style={{ stopColor: '#78716c' }} />
              <stop offset="70%" style={{ stopColor: '#57534e' }} />
              <stop offset="100%" style={{ stopColor: '#292524' }} />
            </linearGradient>
          </defs>
          <path d="M40,10 L50,25 L55,45 L52,70 L55,95 L48,125 L40,140 L32,125 L25,95 L28,70 L25,45 L30,25 Z" fill={`url(#flint5-${level})`} stroke="#292524" strokeWidth="1"/>
          <path d="M35,30 Q42,50 38,80 Q44,110 40,130" stroke="#a8a29e" strokeWidth="1" fill="none" opacity="0.4"/>
          <path d="M45,35 Q40,60 46,90 Q42,115 44,125" stroke="#78716c" strokeWidth="1" fill="none" opacity="0.3"/>
          <rect x="32" y="142" width="16" height="12" fill="#78350f"/>
          <path d="M30,145 L35,148 M30,150 L35,153 M50,145 L45,148 M50,150 L45,153" stroke="#92400e" strokeWidth="2"/>
          <path d="M36,155 Q34,175 36,195 Q38,200 40,200 Q42,200 44,195 Q46,175 44,155" fill="#92400e" stroke="#78350f" strokeWidth="1"/>
          <ellipse cx="38" cy="170" rx="3" ry="4" fill="#78350f" opacity="0.6"/>
          <ellipse cx="42" cy="185" rx="2" ry="3" fill="#78350f" opacity="0.5"/>
        </svg>
      );
    }

    // Lv.6 청동 단검
    if (level === 6) {
      return (
        <svg className={attackAnim} width="80" height="220" viewBox="0 0 80 220">
          <defs>
            <linearGradient id={`bronze6-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#92400e' }} />
              <stop offset="50%" style={{ stopColor: '#d97706' }} />
              <stop offset="100%" style={{ stopColor: '#78350f' }} />
            </linearGradient>
          </defs>
          <path d="M40,10 Q55,50 50,100 Q45,130 40,145 Q35,130 30,100 Q25,50 40,10" fill={`url(#bronze6-${level})`} stroke="#78350f" strokeWidth="1"/>
          <path d="M40,20 L40,135" stroke="#fbbf24" strokeWidth="3" opacity="0.4"/>
          <circle cx="40" cy="60" r="6" fill="none" stroke="#fbbf24" strokeWidth="1" opacity="0.5"/>
          <circle cx="40" cy="95" r="5" fill="none" stroke="#fbbf24" strokeWidth="1" opacity="0.4"/>
          <circle cx="40" cy="150" r="14" fill={`url(#bronze6-${level})`} stroke="#78350f" strokeWidth="2"/>
          <circle cx="40" cy="150" r="8" fill="#92400e"/>
          <rect x="34" y="165" width="12" height="35" rx="3" fill={`url(#bronze6-${level})`} stroke="#78350f" strokeWidth="1"/>
          <path d="M37,172 Q40,175 43,172 Q40,180 37,177 Q40,185 43,182 Q40,192 37,188" stroke="#fbbf24" strokeWidth="1" fill="none" opacity="0.5"/>
          <circle cx="40" cy="208" r="9" fill={`url(#bronze6-${level})`} stroke="#78350f" strokeWidth="1"/>
          <circle cx="40" cy="208" r="4" fill="#fbbf24" opacity="0.5"/>
        </svg>
      );
    }

    // Lv.7 독침 단검
    if (level === 7) {
      return (
        <svg className={attackAnim} width="80" height="220" viewBox="0 0 80 220">
          <defs>
            <linearGradient id={`poison7-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#374151' }} />
              <stop offset="50%" style={{ stopColor: '#4b5563' }} />
              <stop offset="100%" style={{ stopColor: '#1f2937' }} />
            </linearGradient>
            <linearGradient id={`venom7-${level}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#84cc16' }} />
              <stop offset="100%" style={{ stopColor: '#22c55e' }} />
            </linearGradient>
          </defs>
          <path d="M40,5 L45,60 L44,130 L40,145 L36,130 L35,60 Z" fill={`url(#poison7-${level})`} stroke="#1f2937" strokeWidth="1"/>
          <path d="M40,20 L40,130" stroke={`url(#venom7-${level})`} strokeWidth="3"/>
          <ellipse className="animate-drip" cx="40" cy="45" rx="2" ry="4" fill="#a3e635"/>
          <ellipse className="animate-drip" cx="40" cy="80" rx="2" ry="3" fill="#84cc16" style={{ animationDelay: '0.7s' }}/>
          <ellipse className="animate-drip" cx="40" cy="115" rx="2" ry="4" fill="#a3e635" style={{ animationDelay: '1.4s' }}/>
          <path d="M22,148 Q25,140 35,145 L40,148 L45,145 Q55,140 58,148 Q55,155 45,152 L40,155 L35,152 Q25,155 22,148" fill="#22c55e" stroke="#15803d" strokeWidth="1"/>
          <circle cx="28" cy="147" r="2" fill="#fbbf24"/>
          <circle cx="52" cy="147" r="2" fill="#fbbf24"/>
          <rect x="34" y="158" width="12" height="38" rx="2" fill="#15803d"/>
          <path d="M34,165 Q40,162 46,165 M34,175 Q40,172 46,175 M34,185 Q40,182 46,185" stroke="#22c55e" strokeWidth="2" fill="none"/>
          <ellipse cx="40" cy="205" rx="8" ry="10" fill={`url(#venom7-${level})`} stroke="#15803d" strokeWidth="1"/>
          <ellipse cx="38" cy="202" rx="2" ry="3" fill="#d9f99d" opacity="0.6"/>
        </svg>
      );
    }

    // Lv.8 은빛 단검
    if (level === 8) {
      return (
        <svg className={attackAnim} width="80" height="220" viewBox="0 0 80 220">
          <defs>
            <linearGradient id={`silver8-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#9ca3af' }} />
              <stop offset="50%" style={{ stopColor: '#e5e7eb' }} />
              <stop offset="100%" style={{ stopColor: '#6b7280' }} />
            </linearGradient>
            <filter id={`moonGlow8-${level}`}>
              <feGaussianBlur stdDeviation="2" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <path d="M40,8 Q52,40 50,90 Q48,130 40,148 Q38,130 38,90 Q35,40 40,8" fill={`url(#silver8-${level})`} stroke="#9ca3af" strokeWidth="1" filter={`url(#moonGlow8-${level})`}/>
          <path d="M42,15 Q45,50 44,100 Q43,130 42,140" stroke="#ffffff" strokeWidth="2" opacity="0.6"/>
          <path d="M37,70 Q32,80 37,90 Q45,80 37,70" fill="#e5e7eb" opacity="0.5"/>
          <path d="M20,150 Q40,140 60,150 Q40,160 20,150" fill={`url(#silver8-${level})`} stroke="#9ca3af" strokeWidth="1"/>
          <circle className="animate-pulse" cx="40" cy="150" r="5" fill="#c7d2fe" stroke="#a5b4fc" strokeWidth="1"/>
          <rect x="34" y="160" width="12" height="38" rx="3" fill={`url(#silver8-${level})`} stroke="#9ca3af" strokeWidth="1"/>
          <path d="M38,175 Q35,180 38,185 Q42,180 38,175" fill="#e5e7eb" opacity="0.6"/>
          <polygon points="40,200 42,207 50,207 44,212 46,220 40,215 34,220 36,212 30,207 38,207" fill={`url(#silver8-${level})`} stroke="#9ca3af" strokeWidth="1"/>
        </svg>
      );
    }

    // Lv.9 불꽃 단검
    if (level === 9) {
      return (
        <svg className={attackAnim} width="80" height="220" viewBox="0 0 80 220">
          <defs>
            <linearGradient id={`fire9-${level}`} x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#7f1d1d' }} />
              <stop offset="50%" style={{ stopColor: '#dc2626' }} />
              <stop offset="100%" style={{ stopColor: '#f97316' }} />
            </linearGradient>
            <filter id={`fireGlow9-${level}`}>
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <circle className="animate-flicker" cx="35" cy="20" r="3" fill="#fbbf24" opacity="0.7"/>
          <circle className="animate-flicker" cx="48" cy="35" r="2" fill="#f97316" style={{ animationDelay: '0.2s' }} opacity="0.6"/>
          <circle className="animate-flicker" cx="32" cy="55" r="3" fill="#fbbf24" style={{ animationDelay: '0.4s' }} opacity="0.7"/>
          <circle className="animate-flicker" cx="50" cy="75" r="2" fill="#f97316" style={{ animationDelay: '0.6s' }} opacity="0.6"/>
          <path d="M40,5 Q50,25 48,50 Q55,70 50,95 Q55,115 48,135 L40,150 L32,135 Q25,115 30,95 Q25,70 32,50 Q30,25 40,5" fill={`url(#fire9-${level})`} stroke="#991b1b" strokeWidth="1" filter={`url(#fireGlow9-${level})`}/>
          <path className="animate-pulse" d="M40,20 Q45,50 40,85 Q45,115 40,140" stroke="#fbbf24" strokeWidth="3" fill="none" opacity="0.6"/>
          <path d="M20,155 Q30,145 40,155 Q50,145 60,155 Q50,165 40,158 Q30,165 20,155" fill="#dc2626" stroke="#991b1b" strokeWidth="1"/>
          <circle className="animate-pulse" cx="40" cy="155" r="5" fill="#ef4444" stroke="#991b1b" strokeWidth="1"/>
          <circle cx="38" cy="153" r="1.5" fill="#fca5a5" opacity="0.7"/>
          <rect x="34" y="165" width="12" height="35" rx="3" fill="#7f1d1d" stroke="#991b1b" strokeWidth="1"/>
          <path d="M38,175 Q40,170 42,175 Q40,182 38,178 Q40,190 42,185" stroke="#f97316" strokeWidth="2" fill="none" opacity="0.7"/>
          <path d="M32,202 Q40,195 48,202 Q44,215 40,220 Q36,215 32,202" fill={`url(#fire9-${level})`} stroke="#991b1b" strokeWidth="1"/>
        </svg>
      );
    }

    // Lv.10 마법 단검
    if (level === 10) {
      return (
        <svg className={attackAnim} width="80" height="220" viewBox="0 0 80 220">
          <defs>
            <linearGradient id={`magic10-${level}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#6366f1' }} />
              <stop offset="50%" style={{ stopColor: '#8b5cf6' }} />
              <stop offset="100%" style={{ stopColor: '#a855f7' }} />
            </linearGradient>
            <linearGradient id={`crystal10-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#c4b5fd' }} />
              <stop offset="50%" style={{ stopColor: '#e9d5ff' }} />
              <stop offset="100%" style={{ stopColor: '#a78bfa' }} />
            </linearGradient>
            <filter id={`magicGlow10-${level}`}>
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <ellipse className="animate-pulse" cx="40" cy="80" rx="25" ry="60" fill="#8b5cf6" opacity="0.1"/>
          <circle className="animate-pulse" cx="28" cy="30" r="2" fill="#c4b5fd"/>
          <circle className="animate-pulse" cx="55" cy="50" r="2.5" fill="#a78bfa" style={{ animationDelay: '0.3s' }}/>
          <circle className="animate-pulse" cx="25" cy="80" r="2" fill="#e9d5ff" style={{ animationDelay: '0.6s' }}/>
          <circle className="animate-pulse" cx="58" cy="100" r="2" fill="#c4b5fd" style={{ animationDelay: '0.9s' }}/>
          <circle className="animate-pulse" cx="30" cy="120" r="2.5" fill="#a78bfa" style={{ animationDelay: '1.2s' }}/>
          <polygon points="40,5 52,35 50,100 45,140 40,150 35,140 30,100 28,35" fill={`url(#crystal10-${level})`} stroke="#7c3aed" strokeWidth="1" filter={`url(#magicGlow10-${level})`}/>
          <path d="M40,30 L45,40 L40,50 L35,40 Z" fill="#8b5cf6" opacity="0.6"/>
          <circle cx="40" cy="75" r="8" fill="none" stroke="#a78bfa" strokeWidth="1.5" opacity="0.7"/>
          <path d="M36,105 L40,95 L44,105 L40,115 Z" fill="#8b5cf6" opacity="0.5"/>
          <path d="M15,155 Q25,145 40,155 Q55,145 65,155 Q55,162 40,158 Q25,162 15,155" fill={`url(#magic10-${level})`} stroke="#6366f1" strokeWidth="1"/>
          <polygon className="animate-glow" points="40,150 46,158 40,168 34,158" fill="#c4b5fd" stroke="#8b5cf6" strokeWidth="1"/>
          <polygon points="40,154 43,158 40,163 37,158" fill="#ffffff" opacity="0.7"/>
          <rect x="34" y="170" width="12" height="32" rx="3" fill={`url(#magic10-${level})`} stroke="#6366f1" strokeWidth="1"/>
          <circle className="animate-pulse" cx="40" cy="182" r="3" fill="#c4b5fd"/>
          <circle cx="40" cy="212" r="10" fill={`url(#magic10-${level})`} stroke="#6366f1" strokeWidth="2" filter={`url(#magicGlow10-${level})`}/>
          <circle className="animate-pulse" cx="40" cy="212" r="5" fill="#c4b5fd"/>
          <circle cx="38" cy="210" r="2" fill="#ffffff" opacity="0.7"/>
        </svg>
      );
    }

    // Lv.11 해적 커틀러스
    if (level === 11) {
      return (
        <svg className="animate-swing" width="120" height="260" viewBox="0 0 120 260" style={{ transformOrigin: 'bottom center' }}>
          <defs>
            <linearGradient id={`cutlass11-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#6b7280' }} />
              <stop offset="50%" style={{ stopColor: '#9ca3af' }} />
              <stop offset="100%" style={{ stopColor: '#4b5563' }} />
            </linearGradient>
          </defs>
          <path d="M90,15 Q105,60 95,110 Q85,160 60,190 L55,185 Q75,155 82,110 Q88,60 75,20 Z" fill={`url(#cutlass11-${level})`} stroke="#374151" strokeWidth="2"/>
          <path d="M75,20 Q88,60 82,110 Q75,155 55,185" stroke="#4b5563" strokeWidth="4" fill="none"/>
          <ellipse cx="55" cy="200" rx="30" ry="12" fill="none" stroke="#d97706" strokeWidth="3"/>
          <path d="M25,200 Q40,185 55,200 Q70,185 85,200" fill="none" stroke="#d97706" strokeWidth="2"/>
          <path d="M25,200 Q40,215 55,200 Q70,215 85,200" fill="none" stroke="#b45309" strokeWidth="2"/>
          <rect x="48" y="212" width="14" height="35" rx="3" fill="#78350f" stroke="#451a03" strokeWidth="1"/>
          <circle cx="55" cy="255" r="8" fill="#d97706" stroke="#92400e" strokeWidth="1"/>
        </svg>
      );
    }

    // Lv.12 쌍날 단검
    if (level === 12) {
      return (
        <svg className={attackAnim} width="100" height="260" viewBox="0 0 100 260">
          <defs>
            <linearGradient id={`twin12-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#4b5563' }} />
              <stop offset="50%" style={{ stopColor: '#9ca3af' }} />
              <stop offset="100%" style={{ stopColor: '#4b5563' }} />
            </linearGradient>
          </defs>
          <polygon points="50,5 60,40 58,100 50,120 42,100 40,40" fill={`url(#twin12-${level})`} stroke="#374151" strokeWidth="1"/>
          <polygon points="50,140 60,160 58,210 50,230 42,210 40,160" fill={`url(#twin12-${level})`} stroke="#374151" strokeWidth="1"/>
          <ellipse cx="50" cy="130" rx="25" ry="10" fill="#374151" stroke="#1f2937" strokeWidth="2"/>
          <circle cx="50" cy="130" r="8" fill="#6b7280"/>
          <circle cx="50" cy="130" r="4" fill="#1f2937"/>
          <circle cx="35" cy="130" r="6" fill="none" stroke="#4b5563" strokeWidth="3"/>
          <circle cx="65" cy="130" r="6" fill="none" stroke="#4b5563" strokeWidth="3"/>
        </svg>
      );
    }

    // Lv.13 톱날 검
    if (level === 13) {
      return (
        <svg className={attackAnim} width="100" height="260" viewBox="0 0 100 260">
          <defs>
            <linearGradient id={`saw13-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#57534e' }} />
              <stop offset="50%" style={{ stopColor: '#78716c' }} />
              <stop offset="100%" style={{ stopColor: '#44403c' }} />
            </linearGradient>
          </defs>
          <path d="M50,10 L60,20 L55,30 L62,40 L55,50 L62,60 L55,70 L62,80 L55,90 L62,100 L55,110 L62,120 L55,130 L60,140 L50,155 L40,140 L45,130 L45,120 L45,110 L45,100 L45,90 L45,80 L45,70 L45,60 L45,50 L45,40 L45,30 L45,20 Z" fill={`url(#saw13-${level})`} stroke="#44403c" strokeWidth="1"/>
          <ellipse cx="55" cy="55" rx="3" ry="4" fill="#991b1b" opacity="0.6"/>
          <ellipse cx="58" cy="95" rx="4" ry="3" fill="#7f1d1d" opacity="0.5"/>
          <rect x="30" y="158" width="40" height="12" rx="2" fill="#44403c" stroke="#292524" strokeWidth="2"/>
          <circle cx="38" cy="164" r="3" fill="#292524"/>
          <circle cx="62" cy="164" r="3" fill="#292524"/>
          <rect x="42" y="172" width="16" height="50" rx="2" fill="#1f2937"/>
          <rect x="40" y="180" width="20" height="5" fill="#374151"/>
          <rect x="40" y="195" width="20" height="5" fill="#374151"/>
          <rect x="40" y="210" width="20" height="5" fill="#374151"/>
          <rect x="40" y="224" width="20" height="10" rx="2" fill="#44403c"/>
        </svg>
      );
    }

    // Lv.14 레이피어
    if (level === 14) {
      return (
        <svg className={attackAnim} width="90" height="280" viewBox="0 0 90 280">
          <defs>
            <linearGradient id={`rapier14-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#9ca3af' }} />
              <stop offset="50%" style={{ stopColor: '#e5e7eb' }} />
              <stop offset="100%" style={{ stopColor: '#6b7280' }} />
            </linearGradient>
          </defs>
          <polygon points="45,5 48,10 47,160 45,170 43,160 42,10" fill={`url(#rapier14-${level})`} stroke="#6b7280" strokeWidth="1"/>
          <line x1="45" y1="15" x2="45" y2="165" stroke="#d1d5db" strokeWidth="1" opacity="0.7"/>
          <ellipse cx="45" cy="185" rx="28" ry="15" fill="#d97706" stroke="#92400e" strokeWidth="2"/>
          <ellipse cx="45" cy="185" rx="20" ry="10" fill="#b45309"/>
          <ellipse cx="45" cy="185" rx="12" ry="5" fill="#78350f"/>
          <path d="M17,185 Q25,165 45,175" fill="none" stroke="#d97706" strokeWidth="3"/>
          <path d="M73,185 Q65,165 45,175" fill="none" stroke="#d97706" strokeWidth="3"/>
          <rect x="41" y="200" width="8" height="45" rx="2" fill="#1f2937" stroke="#d97706" strokeWidth="1"/>
          <line x1="41" y1="210" x2="49" y2="210" stroke="#fbbf24" strokeWidth="1"/>
          <line x1="41" y1="225" x2="49" y2="225" stroke="#fbbf24" strokeWidth="1"/>
          <line x1="41" y1="240" x2="49" y2="240" stroke="#fbbf24" strokeWidth="1"/>
          <ellipse cx="45" cy="252" rx="6" ry="8" fill="#d97706" stroke="#92400e" strokeWidth="1"/>
        </svg>
      );
    }

    // Lv.15 클리버
    if (level === 15) {
      return (
        <svg className={attackAnim} width="110" height="260" viewBox="0 0 110 260">
          <defs>
            <linearGradient id={`cleaver15-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#4b5563' }} />
              <stop offset="50%" style={{ stopColor: '#6b7280' }} />
              <stop offset="100%" style={{ stopColor: '#374151' }} />
            </linearGradient>
          </defs>
          <path d="M25,20 L85,20 L90,25 L90,140 L80,150 L30,150 L25,145 Z" fill={`url(#cleaver15-${level})`} stroke="#374151" strokeWidth="2"/>
          <circle cx="75" cy="45" r="8" fill="#1a1a2e"/>
          <line x1="35" y1="60" x2="70" y2="65" stroke="#9ca3af" strokeWidth="1" opacity="0.3"/>
          <line x1="35" y1="90" x2="75" y2="88" stroke="#9ca3af" strokeWidth="1" opacity="0.3"/>
          <line x1="35" y1="120" x2="65" y2="122" stroke="#9ca3af" strokeWidth="1" opacity="0.3"/>
          <rect x="35" y="152" width="30" height="15" fill="#374151" stroke="#1f2937" strokeWidth="1"/>
          <path d="M40,168 L60,168 L65,175 L65,230 L60,238 L40,238 L35,230 L35,175 Z" fill="#78350f" stroke="#451a03" strokeWidth="1"/>
          <circle cx="50" cy="185" r="4" fill="#d97706"/>
          <circle cx="50" cy="210" r="4" fill="#d97706"/>
        </svg>
      );
    }

    // Lv.16 시미터
    if (level === 16) {
      return (
        <svg className="animate-swing" width="120" height="260" viewBox="0 0 120 260" style={{ transformOrigin: 'bottom center' }}>
          <defs>
            <linearGradient id={`scimitar16-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#6b7280' }} />
              <stop offset="30%" style={{ stopColor: '#d1d5db' }} />
              <stop offset="100%" style={{ stopColor: '#4b5563' }} />
            </linearGradient>
            <linearGradient id={`gold16-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#b45309' }} />
              <stop offset="50%" style={{ stopColor: '#fbbf24' }} />
              <stop offset="100%" style={{ stopColor: '#92400e' }} />
            </linearGradient>
          </defs>
          <path d="M95,10 Q115,50 105,100 Q95,150 60,185 L50,180 Q80,145 88,100 Q95,55 80,15 Z" fill={`url(#scimitar16-${level})`} stroke="#4b5563" strokeWidth="1"/>
          <path d="M85,40 Q90,60 85,80 Q90,100 82,120" stroke="#fbbf24" strokeWidth="2" fill="none" opacity="0.5"/>
          <path d="M35,190 Q50,180 60,190 Q70,180 85,190 L75,200 L45,200 Z" fill={`url(#gold16-${level})`} stroke="#92400e" strokeWidth="1"/>
          <circle cx="60" cy="192" r="5" fill="#dc2626" stroke="#991b1b" strokeWidth="1"/>
          <path d="M48,202 Q45,220 50,240 L58,240 Q55,220 58,202 Z" fill={`url(#gold16-${level})`} stroke="#92400e" strokeWidth="1"/>
          <path d="M45,242 Q55,235 65,242 Q55,255 45,242" fill={`url(#gold16-${level})`} stroke="#92400e" strokeWidth="1"/>
        </svg>
      );
    }

    // Lv.17 사슬 검
    if (level === 17) {
      return (
        <svg className={attackAnim} width="100" height="280" viewBox="0 0 100 280">
          <defs>
            <linearGradient id={`chain17-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#57534e' }} />
              <stop offset="50%" style={{ stopColor: '#78716c' }} />
              <stop offset="100%" style={{ stopColor: '#44403c' }} />
            </linearGradient>
          </defs>
          <polygon points="50,10 60,25 58,80 50,95 42,80 40,25" fill={`url(#chain17-${level})`} stroke="#44403c" strokeWidth="1"/>
          <g className="animate-chain-move">
            <ellipse cx="50" cy="110" rx="10" ry="6" fill="none" stroke="#78716c" strokeWidth="4"/>
            <ellipse cx="50" cy="128" rx="8" ry="5" fill="none" stroke="#57534e" strokeWidth="4"/>
            <ellipse cx="50" cy="144" rx="10" ry="6" fill="none" stroke="#78716c" strokeWidth="4"/>
            <ellipse cx="50" cy="160" rx="8" ry="5" fill="none" stroke="#57534e" strokeWidth="4"/>
          </g>
          <rect x="40" y="175" width="20" height="50" rx="4" fill="#44403c" stroke="#292524" strokeWidth="1"/>
          <rect x="38" y="185" width="24" height="8" fill="#78716c"/>
          <rect x="38" y="205" width="24" height="8" fill="#78716c"/>
          <circle cx="50" cy="240" r="12" fill="none" stroke="#78716c" strokeWidth="5"/>
        </svg>
      );
    }

    // Lv.18 갈고리 검
    if (level === 18) {
      return (
        <svg className={attackAnim} width="110" height="260" viewBox="0 0 110 260">
          <defs>
            <linearGradient id={`hook18-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#374151' }} />
              <stop offset="50%" style={{ stopColor: '#6b7280' }} />
              <stop offset="100%" style={{ stopColor: '#1f2937' }} />
            </linearGradient>
          </defs>
          <path d="M55,10 L65,30 L63,120 L70,130 L85,125 L90,135 L75,145 L60,150 L55,160 L50,150 L48,30 Z" fill={`url(#hook18-${level})`} stroke="#1f2937" strokeWidth="1"/>
          <path d="M48,80 L35,75 L30,82 L40,90 L48,85" fill={`url(#hook18-${level})`} stroke="#1f2937" strokeWidth="1"/>
          <path d="M85,128 L92,135 L88,140" stroke="#991b1b" strokeWidth="2" fill="none" opacity="0.6"/>
          <rect x="35" y="162" width="40" height="10" rx="2" fill="#374151" stroke="#1f2937" strokeWidth="1"/>
          <rect x="45" y="174" width="20" height="50" rx="3" fill="#1f2937" stroke="#374151" strokeWidth="1"/>
          <path d="M45,185 L65,180 M45,200 L65,195 M45,215 L65,210" stroke="#78350f" strokeWidth="3"/>
          <polygon points="55,228 62,240 55,260 48,240" fill="#374151" stroke="#1f2937" strokeWidth="1"/>
        </svg>
      );
    }

    // Lv.19 룬 검
    if (level === 19) {
      return (
        <svg className={attackAnim} width="100" height="270" viewBox="0 0 100 270">
          <defs>
            <linearGradient id={`rune19-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#1e3a5f' }} />
              <stop offset="50%" style={{ stopColor: '#2563eb' }} />
              <stop offset="100%" style={{ stopColor: '#1e40af' }} />
            </linearGradient>
            <filter id={`runeGlow19-${level}`}>
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <polygon points="50,5 62,30 60,150 50,170 40,150 38,30" fill={`url(#rune19-${level})`} stroke="#1e40af" strokeWidth="1"/>
          <text x="44" y="50" fontSize="14" fill="#60a5fa" className="animate-pulse" filter={`url(#runeGlow19-${level})`}>ᚠ</text>
          <text x="44" y="80" fontSize="14" fill="#93c5fd" className="animate-pulse" style={{ animationDelay: '0.3s' }} filter={`url(#runeGlow19-${level})`}>ᚢ</text>
          <text x="44" y="110" fontSize="14" fill="#60a5fa" className="animate-pulse" style={{ animationDelay: '0.6s' }} filter={`url(#runeGlow19-${level})`}>ᚦ</text>
          <text x="44" y="140" fontSize="14" fill="#93c5fd" className="animate-pulse" style={{ animationDelay: '0.9s' }} filter={`url(#runeGlow19-${level})`}>ᚨ</text>
          <circle className="animate-spark" cx="35" cy="45" r="2" fill="#60a5fa"/>
          <circle className="animate-spark" cx="68" cy="75" r="2" fill="#93c5fd" style={{ animationDelay: '0.4s' }}/>
          <circle className="animate-spark" cx="32" cy="105" r="2" fill="#60a5fa" style={{ animationDelay: '0.8s' }}/>
          <circle className="animate-spark" cx="70" cy="135" r="2" fill="#93c5fd" style={{ animationDelay: '1.2s' }}/>
          <path d="M20,175 Q35,165 50,175 Q65,165 80,175 Q65,185 50,178 Q35,185 20,175" fill="#1e40af" stroke="#1e3a5f" strokeWidth="1"/>
          <polygon className="animate-glow" points="50,170 56,178 50,188 44,178" fill="#c4b5fd" stroke="#8b5cf6" strokeWidth="1"/>
          <polygon points="50,174 53,178 50,183 47,178" fill="#ffffff" opacity="0.7"/>
          <rect x="42" y="188" width="16" height="45" rx="3" fill="#1e3a5f" stroke="#1e40af" strokeWidth="1"/>
          <text x="45" y="215" fontSize="12" fill="#60a5fa" className="animate-pulse">ᛟ</text>
          <polygon className="animate-pulse" points="50,238 58,250 50,265 42,250" fill="#3b82f6" stroke="#1e40af" strokeWidth="1" filter={`url(#runeGlow19-${level})`}/>
        </svg>
      );
    }

    // Lv.20 크리스탈 검
    if (level === 20) {
      return (
        <svg className={attackAnim} width="100" height="270" viewBox="0 0 100 270">
          <defs>
            <linearGradient id={`crystal20-${level}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#e0e7ff' }} />
              <stop offset="30%" style={{ stopColor: '#c7d2fe' }} />
              <stop offset="70%" style={{ stopColor: '#a5b4fc' }} />
              <stop offset="100%" style={{ stopColor: '#818cf8' }} />
            </linearGradient>
            <filter id={`crystalGlow20-${level}`}>
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <polygon points="50,5 58,15 62,50 60,100 58,140 50,170 42,140 40,100 38,50 42,15" fill={`url(#crystal20-${level})`} stroke="#818cf8" strokeWidth="1" filter={`url(#crystalGlow20-${level})`}/>
          <line x1="50" y1="10" x2="42" y2="80" stroke="#e0e7ff" strokeWidth="2" opacity="0.6"/>
          <line x1="50" y1="10" x2="58" y2="90" stroke="#ffffff" strokeWidth="1" opacity="0.5"/>
          <line x1="42" y1="80" x2="50" y2="160" stroke="#c7d2fe" strokeWidth="2" opacity="0.5"/>
          <line x1="58" y1="90" x2="50" y2="160" stroke="#e0e7ff" strokeWidth="1" opacity="0.4"/>
          <polygon points="50,30 54,50 52,90 50,110 48,90 46,50" fill="#ffffff" opacity="0.3"/>
          <circle className="animate-spark" cx="48" cy="40" r="3" fill="#ffffff"/>
          <circle className="animate-spark" cx="55" cy="75" r="2" fill="#ffffff" style={{ animationDelay: '0.5s' }}/>
          <circle className="animate-spark" cx="46" cy="120" r="2.5" fill="#ffffff" style={{ animationDelay: '1s' }}/>
          <polygon points="25,175 50,165 75,175 50,185" fill={`url(#crystal20-${level})`} stroke="#818cf8" strokeWidth="1" filter={`url(#crystalGlow20-${level})`}/>
          <rect x="42" y="188" width="16" height="45" rx="3" fill="#6366f1" stroke="#4f46e5" strokeWidth="1"/>
          <polygon points="42,195 50,190 58,195 58,200 42,200" fill={`url(#crystal20-${level})`} opacity="0.7"/>
          <polygon points="42,220 50,215 58,220 58,225 42,225" fill={`url(#crystal20-${level})`} opacity="0.6"/>
          <polygon points="50,238 60,252 50,270 40,252" fill={`url(#crystal20-${level})`} stroke="#818cf8" strokeWidth="1" filter={`url(#crystalGlow20-${level})`}/>
          <polygon className="animate-pulse" points="50,245 55,252 50,262 45,252" fill="#ffffff" opacity="0.5"/>
        </svg>
      );
    }

    // Lv.21 플람버그 (물결 날)
    if (level === 21) {
      return (
        <svg className="animate-wave" width="100" height="300" viewBox="0 0 100 300" style={{ transformOrigin: 'bottom center' }}>
          <defs>
            <linearGradient id={`flamberge21-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#4b5563' }} />
              <stop offset="50%" style={{ stopColor: '#9ca3af' }} />
              <stop offset="100%" style={{ stopColor: '#374151' }} />
            </linearGradient>
          </defs>
          <path d="M50,10 Q60,30 55,50 Q60,70 55,90 Q60,110 55,130 Q60,150 55,170 Q58,185 50,200 Q42,185 45,170 Q40,150 45,130 Q40,110 45,90 Q40,70 45,50 Q40,30 50,10" fill={`url(#flamberge21-${level})`} stroke="#374151" strokeWidth="1"/>
          <path d="M50,25 Q52,60 50,100 Q52,140 50,180" stroke="#6b7280" strokeWidth="3" fill="none" opacity="0.5"/>
          <rect x="20" y="202" width="60" height="8" rx="2" fill="#374151" stroke="#1f2937" strokeWidth="1"/>
          <circle cx="25" cy="206" r="4" fill="#6b7280"/>
          <circle cx="75" cy="206" r="4" fill="#6b7280"/>
          <rect x="42" y="212" width="16" height="55" rx="3" fill="#78350f" stroke="#451a03" strokeWidth="1"/>
          <rect x="40" y="220" width="20" height="4" fill="#92400e"/>
          <rect x="40" y="235" width="20" height="4" fill="#92400e"/>
          <rect x="40" y="250" width="20" height="4" fill="#92400e"/>
          <circle cx="50" cy="278" r="10" fill="#374151" stroke="#1f2937" strokeWidth="2"/>
        </svg>
      );
    }

    // Lv.22 글라디우스 (로마검)
    if (level === 22) {
      return (
        <svg className={attackAnim} width="90" height="280" viewBox="0 0 90 280">
          <defs>
            <linearGradient id={`gladius22-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#6b7280' }} />
              <stop offset="50%" style={{ stopColor: '#d1d5db' }} />
              <stop offset="100%" style={{ stopColor: '#4b5563' }} />
            </linearGradient>
            <linearGradient id={`gold22-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#92400e' }} />
              <stop offset="50%" style={{ stopColor: '#fbbf24' }} />
              <stop offset="100%" style={{ stopColor: '#78350f' }} />
            </linearGradient>
          </defs>
          <path d="M45,10 Q65,40 60,80 Q58,110 45,140 Q32,110 30,80 Q25,40 45,10" fill={`url(#gladius22-${level})`} stroke="#4b5563" strokeWidth="1"/>
          <path d="M45,20 L45,130" stroke="#e5e7eb" strokeWidth="3" opacity="0.6"/>
          <ellipse cx="45" cy="148" rx="20" ry="8" fill={`url(#gold22-${level})`} stroke="#78350f" strokeWidth="1"/>
          <path d="M38,158 Q35,180 38,200 Q40,210 45,215 Q50,210 52,200 Q55,180 52,158" fill="#e7e5e4" stroke="#a8a29e" strokeWidth="1"/>
          <ellipse cx="45" cy="175" rx="5" ry="8" fill="#d6d3d1"/>
          <ellipse cx="45" cy="200" rx="4" ry="6" fill="#d6d3d1"/>
          <ellipse cx="45" cy="228" rx="12" ry="10" fill={`url(#gold22-${level})`} stroke="#78350f" strokeWidth="1"/>
          <text x="40" y="232" fontSize="12" fill="#451a03">🦅</text>
        </svg>
      );
    }

    // Lv.23 크리스 (지그재그)
    if (level === 23) {
      return (
        <svg className={attackAnim} width="90" height="290" viewBox="0 0 90 290">
          <defs>
            <linearGradient id={`kris23-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#1f2937' }} />
              <stop offset="50%" style={{ stopColor: '#4b5563' }} />
              <stop offset="100%" style={{ stopColor: '#111827' }} />
            </linearGradient>
            <linearGradient id={`brass23-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#78350f' }} />
              <stop offset="50%" style={{ stopColor: '#d97706' }} />
              <stop offset="100%" style={{ stopColor: '#713f12' }} />
            </linearGradient>
          </defs>
          <path d="M45,10 L55,35 L40,55 L58,80 L38,105 L55,130 L42,155 L50,170 L45,175 L40,170 L48,155 L35,130 L52,105 L32,80 L50,55 L35,35 Z" fill={`url(#kris23-${level})`} stroke="#374151" strokeWidth="1"/>
          <path d="M43,30 Q50,50 43,70 Q50,90 43,110 Q50,130 45,160" stroke="#6b7280" strokeWidth="1" fill="none" opacity="0.4"/>
          <path d="M20,180 Q30,170 45,178 Q60,170 70,180 Q60,190 45,185 Q30,190 20,180" fill={`url(#brass23-${level})`} stroke="#78350f" strokeWidth="1"/>
          <circle cx="25" cy="180" r="5" fill="#d97706"/>
          <circle cx="65" cy="180" r="5" fill="#d97706"/>
          <path d="M38,192 Q32,215 35,240 Q38,250 45,255 Q52,250 55,240 Q58,215 52,192" fill="#451a03" stroke="#78350f" strokeWidth="1"/>
          <ellipse cx="45" cy="205" rx="8" ry="4" fill={`url(#brass23-${level})`}/>
          <ellipse cx="45" cy="235" rx="7" ry="4" fill={`url(#brass23-${level})`}/>
        </svg>
      );
    }

    // Lv.24 팔카타 (역곡선)
    if (level === 24) {
      return (
        <svg className="animate-wave" width="110" height="290" viewBox="0 0 110 290" style={{ transformOrigin: 'bottom center' }}>
          <defs>
            <linearGradient id={`falcata24-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#57534e' }} />
              <stop offset="50%" style={{ stopColor: '#a8a29e' }} />
              <stop offset="100%" style={{ stopColor: '#44403c' }} />
            </linearGradient>
          </defs>
          <path d="M70,15 Q85,20 80,50 Q70,90 50,130 Q35,160 40,180 L50,185 L55,180 Q55,155 70,120 Q85,80 85,40 Q88,25 70,15" fill={`url(#falcata24-${level})`} stroke="#44403c" strokeWidth="1"/>
          <path d="M70,15 Q88,25 85,40 Q85,80 70,120 Q55,155 55,180" stroke="#78716c" strokeWidth="3" fill="none"/>
          <path d="M30,190 Q25,180 35,175 Q45,172 55,180 L55,195 L45,198 Q35,195 30,190" fill="#44403c" stroke="#292524" strokeWidth="1"/>
          <circle cx="38" cy="183" r="3" fill="#1f2937"/>
          <circle cx="38" cy="183" r="1" fill="#78716c"/>
          <rect x="45" y="200" width="15" height="40" rx="3" fill="#78350f" stroke="#451a03" strokeWidth="1"/>
          <ellipse cx="52" cy="215" rx="6" ry="4" fill="#92400e"/>
          <ellipse cx="52" cy="230" rx="6" ry="4" fill="#92400e"/>
          <path d="M45,242 Q52,238 60,242 Q55,260 52,265 Q50,260 45,242" fill="#44403c" stroke="#292524" strokeWidth="1"/>
        </svg>
      );
    }

    // Lv.25 즈웨이핸더 (거대 양손검)
    if (level === 25) {
      return (
        <svg className={attackAnim} width="100" height="320" viewBox="0 0 100 320">
          <defs>
            <linearGradient id={`zwei25-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#4b5563' }} />
              <stop offset="50%" style={{ stopColor: '#9ca3af' }} />
              <stop offset="100%" style={{ stopColor: '#374151' }} />
            </linearGradient>
          </defs>
          <polygon points="50,5 62,20 60,180 50,195 40,180 38,20" fill={`url(#zwei25-${level})`} stroke="#374151" strokeWidth="1"/>
          <rect x="46" y="30" width="8" height="140" rx="2" fill="#374151" opacity="0.5"/>
          <path d="M38,180 L25,175 L20,185 L30,190" fill={`url(#zwei25-${level})`} stroke="#374151" strokeWidth="1"/>
          <path d="M62,180 L75,175 L80,185 L70,190" fill={`url(#zwei25-${level})`} stroke="#374151" strokeWidth="1"/>
          <rect x="15" y="196" width="70" height="10" rx="2" fill="#374151" stroke="#1f2937" strokeWidth="2"/>
          <rect x="42" y="208" width="16" height="30" fill="#6b7280" stroke="#4b5563" strokeWidth="1"/>
          <rect x="30" y="238" width="40" height="6" rx="1" fill="#374151"/>
          <rect x="42" y="246" width="16" height="50" rx="2" fill="#78350f" stroke="#451a03" strokeWidth="1"/>
          <path d="M42,255 L58,250 M42,265 L58,260 M42,275 L58,270 M42,285 L58,280" stroke="#451a03" strokeWidth="2"/>
          <polygon points="50,300 60,310 50,325 40,310" fill="#374151" stroke="#1f2937" strokeWidth="1"/>
        </svg>
      );
    }

    // Lv.26 삼지검 (세 갈래)
    if (level === 26) {
      return (
        <svg className={attackAnim} width="110" height="300" viewBox="0 0 110 300">
          <defs>
            <linearGradient id={`trident26-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#0e7490' }} />
              <stop offset="50%" style={{ stopColor: '#22d3ee' }} />
              <stop offset="100%" style={{ stopColor: '#0891b2' }} />
            </linearGradient>
            <filter id={`seaGlow26-${level}`}>
              <feGaussianBlur stdDeviation="2" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <polygon points="55,5 60,15 58,80 55,90 52,80 50,15" fill={`url(#trident26-${level})`} stroke="#0e7490" strokeWidth="1"/>
          <polygon points="25,30 35,25 45,70 40,85 30,75" fill={`url(#trident26-${level})`} stroke="#0e7490" strokeWidth="1"/>
          <polygon points="85,30 75,25 65,70 70,85 80,75" fill={`url(#trident26-${level})`} stroke="#0e7490" strokeWidth="1"/>
          <path d="M35,75 Q55,100 75,75" fill={`url(#trident26-${level})`} stroke="#0e7490" strokeWidth="1"/>
          <rect x="48" y="90" width="14" height="80" fill={`url(#trident26-${level})`} stroke="#0e7490" strokeWidth="1"/>
          <path d="M25,175 Q40,165 55,175 Q70,165 85,175 Q70,185 55,178 Q40,185 25,175" fill="#0891b2" stroke="#0e7490" strokeWidth="1" filter={`url(#seaGlow26-${level})`}/>
          <ellipse cx="55" cy="175" rx="8" ry="6" fill="#67e8f9" stroke="#22d3ee" strokeWidth="1"/>
          <rect x="47" y="188" width="16" height="70" rx="4" fill="#0e7490" stroke="#164e63" strokeWidth="1"/>
          <path d="M47,200 Q55,195 63,200 M47,220 Q55,215 63,220 M47,240 Q55,235 63,240" stroke="#22d3ee" strokeWidth="2" fill="none" opacity="0.6"/>
          <circle cx="55" cy="270" r="12" fill="#e0f2fe" stroke="#67e8f9" strokeWidth="2" filter={`url(#seaGlow26-${level})`}/>
          <circle cx="52" cy="267" r="4" fill="#ffffff" opacity="0.6"/>
        </svg>
      );
    }

    // Lv.27 분리검 쌍둥이
    if (level === 27) {
      return (
        <svg className={attackAnim} width="110" height="300" viewBox="0 0 110 300">
          <defs>
            <linearGradient id={`split27-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#374151' }} />
              <stop offset="50%" style={{ stopColor: '#6b7280' }} />
              <stop offset="100%" style={{ stopColor: '#1f2937' }} />
            </linearGradient>
            <linearGradient id={`energy27-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#a855f7' }} />
              <stop offset="100%" style={{ stopColor: '#7c3aed' }} />
            </linearGradient>
          </defs>
          <polygon points="35,10 45,20 43,100 35,120 30,100 28,20" fill={`url(#split27-${level})`} stroke="#374151" strokeWidth="1"/>
          <polygon points="75,10 85,20 82,100 75,120 70,100 67,20" fill={`url(#split27-${level})`} stroke="#374151" strokeWidth="1"/>
          <path className="animate-pulse" d="M43,60 Q55,50 67,60" stroke={`url(#energy27-${level})`} strokeWidth="3" fill="none"/>
          <path className="animate-pulse" d="M43,90 Q55,80 67,90" stroke={`url(#energy27-${level})`} strokeWidth="3" fill="none" style={{ animationDelay: '0.5s' }}/>
          <circle className="animate-pulse" cx="55" cy="55" r="3" fill="#a855f7"/>
          <circle className="animate-pulse" cx="55" cy="85" r="3" fill="#c084fc" style={{ animationDelay: '0.3s' }}/>
          <path d="M35,122 L45,130 L55,140 L65,130 L75,122 L65,145 L55,160 L45,145 Z" fill={`url(#split27-${level})`} stroke="#374151" strokeWidth="1"/>
          <ellipse cx="55" cy="168" rx="25" ry="10" fill="#4c1d95" stroke="#7c3aed" strokeWidth="2"/>
          <polygon className="animate-pulse" points="55,160 65,168 55,180 45,168" fill="#a855f7"/>
          <rect x="47" y="180" width="16" height="70" rx="3" fill="#1f2937" stroke="#7c3aed" strokeWidth="1"/>
          <rect x="51" y="195" width="8" height="15" rx="2" fill="#a855f7" opacity="0.6"/>
          <rect x="51" y="220" width="8" height="15" rx="2" fill="#c084fc" opacity="0.5"/>
          <circle cx="47" cy="262" r="8" fill="#4c1d95" stroke="#7c3aed" strokeWidth="1"/>
          <circle cx="63" cy="262" r="8" fill="#4c1d95" stroke="#7c3aed" strokeWidth="1"/>
          <path className="animate-pulse" d="M47,262 L63,262" stroke="#a855f7" strokeWidth="2"/>
        </svg>
      );
    }

    // Lv.28 상어이빨 대검
    if (level === 28) {
      return (
        <svg className={attackAnim} width="110" height="310" viewBox="0 0 110 310">
          <defs>
            <linearGradient id={`shark28-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#1f2937' }} />
              <stop offset="50%" style={{ stopColor: '#374151' }} />
              <stop offset="100%" style={{ stopColor: '#111827' }} />
            </linearGradient>
          </defs>
          <path d="M55,5 L70,20 L65,30 L75,45 L68,60 L78,80 L70,100 L80,120 L72,140 L75,160 L55,180 L35,160 L38,140 L30,120 L40,100 L32,80 L42,60 L35,45 L45,30 L40,20 Z" fill={`url(#shark28-${level})`} stroke="#111827" strokeWidth="2"/>
          <ellipse cx="65" cy="55" rx="4" ry="5" fill="#7f1d1d" opacity="0.5"/>
          <ellipse cx="42" cy="95" rx="5" ry="4" fill="#991b1b" opacity="0.4"/>
          <ellipse cx="68" cy="135" rx="4" ry="6" fill="#7f1d1d" opacity="0.5"/>
          <rect x="30" y="182" width="50" height="12" rx="2" fill="#374151" stroke="#1f2937" strokeWidth="2"/>
          <circle cx="38" cy="188" r="4" fill="#6b7280"/>
          <circle cx="72" cy="188" r="4" fill="#6b7280"/>
          <rect x="45" y="196" width="20" height="70" rx="4" fill="#1f2937" stroke="#374151" strokeWidth="1"/>
          <polygon points="43,210 48,215 43,220" fill="#374151"/>
          <polygon points="67,210 62,215 67,220" fill="#374151"/>
          <polygon points="43,235 48,240 43,245" fill="#374151"/>
          <polygon points="67,235 62,240 67,245" fill="#374151"/>
          <ellipse cx="55" cy="280" rx="14" ry="12" fill="#374151" stroke="#1f2937" strokeWidth="2"/>
          <circle cx="50" cy="277" r="3" fill="#111827"/>
          <circle cx="60" cy="277" r="3" fill="#111827"/>
          <path d="M50,286 L52,288 L55,286 L58,288 L60,286" stroke="#111827" strokeWidth="2" fill="none"/>
        </svg>
      );
    }

    // Lv.29 용린 대검
    if (level === 29) {
      return (
        <svg className={attackAnim} width="110" height="310" viewBox="0 0 110 310">
          <defs>
            <linearGradient id={`dragon29-${level}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#7f1d1d' }} />
              <stop offset="50%" style={{ stopColor: '#dc2626' }} />
              <stop offset="100%" style={{ stopColor: '#991b1b' }} />
            </linearGradient>
            <linearGradient id={`gold29-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#92400e' }} />
              <stop offset="50%" style={{ stopColor: '#fbbf24' }} />
              <stop offset="100%" style={{ stopColor: '#78350f' }} />
            </linearGradient>
            <filter id={`fireGlow29-${level}`}>
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <circle className="animate-flame" cx="45" cy="25" r="4" fill="#fbbf24"/>
          <circle className="animate-flame" cx="68" cy="50" r="3" fill="#f97316" style={{ animationDelay: '0.2s' }}/>
          <circle className="animate-flame" cx="42" cy="85" r="4" fill="#fbbf24" style={{ animationDelay: '0.4s' }}/>
          <circle className="animate-flame" cx="70" cy="120" r="3" fill="#f97316" style={{ animationDelay: '0.6s' }}/>
          <path d="M55,8 L68,25 L66,180 L55,200 L44,180 L42,25 Z" fill={`url(#dragon29-${level})`} stroke="#7f1d1d" strokeWidth="1" filter={`url(#fireGlow29-${level})`}/>
          <path d="M48,40 Q55,35 62,40 M46,65 Q55,58 64,65 M45,90 Q55,82 65,90 M46,115 Q55,107 64,115 M47,140 Q55,132 63,140 M48,165 Q55,158 62,165" stroke="#ef4444" strokeWidth="2" fill="none" opacity="0.6"/>
          <path d="M55,50 L58,70 L55,90 L52,70 Z" fill="#fbbf24" opacity="0.5"/>
          <path d="M15,205 Q25,185 45,195 L55,210 L65,195 Q85,185 95,205 Q80,215 55,208 Q30,215 15,205" fill={`url(#gold29-${level})`} stroke="#92400e" strokeWidth="1"/>
          <circle className="animate-pulse" cx="35" cy="200" r="5" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1"/>
          <circle className="animate-pulse" cx="75" cy="200" r="5" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1"/>
          <rect x="46" y="218" width="18" height="55" rx="4" fill="#7f1d1d" stroke="#991b1b" strokeWidth="1"/>
          <path d="M48,230 Q55,225 62,230 M48,248 Q55,243 62,248 M48,265 Q55,260 62,265" stroke="#dc2626" strokeWidth="2" fill="none" opacity="0.5"/>
          <path d="M55,275 Q65,280 60,295 Q55,310 50,295 Q45,280 55,275" fill={`url(#dragon29-${level})`} stroke="#7f1d1d" strokeWidth="1"/>
        </svg>
      );
    }

    // Lv.30 성검 엑스칼리버
    if (level === 30) {
      return (
        <svg className={attackAnim} width="120" height="320" viewBox="0 0 120 320">
          <defs>
            <linearGradient id={`holy30-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#fef9c3' }} />
              <stop offset="50%" style={{ stopColor: '#ffffff' }} />
              <stop offset="100%" style={{ stopColor: '#fef3c7' }} />
            </linearGradient>
            <linearGradient id={`goldHoly30-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#b45309' }} />
              <stop offset="50%" style={{ stopColor: '#fbbf24' }} />
              <stop offset="100%" style={{ stopColor: '#92400e' }} />
            </linearGradient>
            <filter id={`holyGlow30-${level}`}>
              <feGaussianBlur stdDeviation="5" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <line className="animate-pulse" x1="60" y1="0" x2="60" y2="-20" stroke="#fef08a" strokeWidth="3"/>
          <line className="animate-pulse" x1="85" y1="30" x2="100" y2="15" stroke="#fbbf24" strokeWidth="2" style={{ animationDelay: '0.2s' }}/>
          <line className="animate-pulse" x1="35" y1="30" x2="20" y2="15" stroke="#fbbf24" strokeWidth="2" style={{ animationDelay: '0.4s' }}/>
          <ellipse className="animate-pulse" cx="60" cy="100" rx="35" ry="80" fill="#fef08a" opacity="0.1"/>
          <polygon points="60,5 73,25 71,170 60,190 49,170 47,25" fill={`url(#holy30-${level})`} stroke="#d97706" strokeWidth="1" filter={`url(#holyGlow30-${level})`}/>
          <rect x="56" y="40" width="8" height="100" fill="#fbbf24" opacity="0.5"/>
          <rect x="45" y="80" width="30" height="8" fill="#fbbf24" opacity="0.5"/>
          <path d="M15,200 Q25,180 45,190 L60,205 L75,190 Q95,180 105,200 Q90,210 60,202 Q30,210 15,200" fill={`url(#goldHoly30-${level})`} stroke="#92400e" strokeWidth="1"/>
          <path d="M25,195 Q30,188 40,193" stroke="#fef3c7" strokeWidth="1" fill="none"/>
          <path d="M95,195 Q90,188 80,193" stroke="#fef3c7" strokeWidth="1" fill="none"/>
          <polygon points="60,195 70,208 60,225 50,208" fill="#ffffff" stroke="#fbbf24" strokeWidth="2" filter={`url(#holyGlow30-${level})`}/>
          <polygon className="animate-pulse" points="60,202 65,208 60,218 55,208" fill="#fef9c3"/>
          <rect x="50" y="228" width="20" height="55" rx="4" fill={`url(#goldHoly30-${level})`} stroke="#92400e" strokeWidth="1"/>
          <rect x="58" y="238" width="4" height="35" fill="#fef3c7" opacity="0.7"/>
          <rect x="52" y="253" width="16" height="4" fill="#fef3c7" opacity="0.7"/>
          <path d="M50,288 Q45,295 50,305 L55,310 L60,310 L65,310 L70,305 Q75,295 70,288 Z" fill={`url(#goldHoly30-${level})`} stroke="#92400e" strokeWidth="1"/>
          <ellipse cx="60" cy="292" rx="6" ry="3" fill="#fef3c7" opacity="0.6"/>
        </svg>
      );
    }

    // Lv.31 척추뼈 대검
    if (level === 31) {
      return (
        <svg className={attackAnim} width="100" height="300" viewBox="0 0 100 300">
          <defs>
            <linearGradient id={`bone31-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#d6d3d1' }} />
              <stop offset="50%" style={{ stopColor: '#f5f5f4' }} />
              <stop offset="100%" style={{ stopColor: '#a8a29e' }} />
            </linearGradient>
          </defs>
          <ellipse cx="50" cy="20" rx="12" ry="15" fill={`url(#bone31-${level})`} stroke="#78716c" strokeWidth="1"/>
          <ellipse cx="50" cy="45" rx="14" ry="12" fill={`url(#bone31-${level})`} stroke="#78716c" strokeWidth="1"/>
          <ellipse cx="50" cy="68" rx="13" ry="11" fill={`url(#bone31-${level})`} stroke="#78716c" strokeWidth="1"/>
          <ellipse cx="50" cy="90" rx="12" ry="10" fill={`url(#bone31-${level})`} stroke="#78716c" strokeWidth="1"/>
          <ellipse cx="50" cy="110" rx="11" ry="9" fill={`url(#bone31-${level})`} stroke="#78716c" strokeWidth="1"/>
          <ellipse cx="50" cy="128" rx="10" ry="8" fill={`url(#bone31-${level})`} stroke="#78716c" strokeWidth="1"/>
          <path d="M36,45 Q25,40 20,50 Q28,48 36,50" fill={`url(#bone31-${level})`} stroke="#78716c" strokeWidth="1"/>
          <path d="M64,45 Q75,40 80,50 Q72,48 64,50" fill={`url(#bone31-${level})`} stroke="#78716c" strokeWidth="1"/>
          <path d="M37,90 Q28,85 25,95 Q32,92 37,94" fill={`url(#bone31-${level})`} stroke="#78716c" strokeWidth="1"/>
          <path d="M63,90 Q72,85 75,95 Q68,92 63,94" fill={`url(#bone31-${level})`} stroke="#78716c" strokeWidth="1"/>
          <ellipse cx="50" cy="155" rx="25" ry="22" fill={`url(#bone31-${level})`} stroke="#78716c" strokeWidth="1"/>
          <ellipse cx="40" cy="152" rx="6" ry="8" fill="#1f2937"/>
          <ellipse cx="60" cy="152" rx="6" ry="8" fill="#1f2937"/>
          <path d="M45,165 L50,172 L55,165" fill="#1f2937"/>
          <circle className="animate-pulse" cx="40" cy="152" r="2" fill="#ef4444"/>
          <circle className="animate-pulse" cx="60" cy="152" r="2" fill="#ef4444"/>
          <rect x="44" y="178" width="12" height="8" rx="3" fill={`url(#bone31-${level})`}/>
          <rect x="42" y="188" width="16" height="10" rx="4" fill={`url(#bone31-${level})`}/>
          <rect x="44" y="200" width="12" height="8" rx="3" fill={`url(#bone31-${level})`}/>
          <rect x="42" y="210" width="16" height="10" rx="4" fill={`url(#bone31-${level})`}/>
          <rect x="44" y="222" width="12" height="8" rx="3" fill={`url(#bone31-${level})`}/>
          <circle cx="50" cy="245" r="15" fill={`url(#bone31-${level})`} stroke="#78716c" strokeWidth="1"/>
          <circle cx="45" cy="242" r="3" fill="#1f2937"/>
          <circle cx="55" cy="242" r="3" fill="#1f2937"/>
          <ellipse cx="50" cy="252" rx="4" ry="2" fill="#1f2937"/>
        </svg>
      );
    }

    // Lv.32-39 추가 (간략화 버전 - 주요 특징만)
    if (level >= 32 && level <= 39) {
      // 레벨별 색상
      const colors = {
        32: { main: '#fb7185', glow: '#e11d48' }, // 살아있는 검 (분홍)
        33: { main: '#10b981', glow: '#047857' }, // 에메랄드 (녹색)
        34: { main: '#f97316', glow: '#dc2626' }, // 용암 (주황)
        35: { main: '#38bdf8', glow: '#0284c7' }, // 빙결 (파랑)
        36: { main: '#fde047', glow: '#a855f7' }, // 번개 (노랑+보라)
        37: { main: '#7e22ce', glow: '#6b21a8' }, // 촉수 (보라)
        38: { main: '#a5b4fc', glow: '#6366f1' }, // 유령 (연한 보라)
        39: { main: '#374151', glow: '#f97316' }  // 드래곤 (검정+불)
      };
      const color = colors[level as keyof typeof colors];

      return (
        <svg className={attackAnim} width="100" height="260" viewBox="0 0 100 260">
          <polygon points="50,10 62,30 60,150 50,170 40,150 38,30" fill={color.main} stroke={color.glow} strokeWidth="1" opacity="0.8"/>
          <line className="animate-pulse" x1="50" y1="20" x2="50" y2="160" stroke="#ffffff" strokeWidth="2" opacity="0.5"/>
          <circle className="animate-pulse" cx="50" cy="80" r="8" fill={color.glow} opacity="0.6"/>
          <rect x="25" y="172" width="50" height="10" rx="2" fill={color.glow} stroke={color.main} strokeWidth="1"/>
          <rect x="42" y="184" width="16" height="50" rx="3" fill={color.main} stroke={color.glow} strokeWidth="1"/>
          <circle cx="50" cy="245" r="10" fill={color.glow} stroke={color.main} strokeWidth="2"/>
          <circle className="animate-pulse" cx="50" cy="245" r="5" fill="#ffffff" opacity="0.6"/>
          <text x="44" y="85" fontSize="16" fill="#ffffff" opacity="0.5">{level}</text>
        </svg>
      );
    }

    // Lv.40 성검 엑스칼리버 (마지막)
    if (level === 40) {
      return (
        <svg className={attackAnim} width="120" height="300" viewBox="0 0 120 300">
          <defs>
            <linearGradient id={`holy40-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#fefce8' }} />
              <stop offset="30%" style={{ stopColor: '#ffffff' }} />
              <stop offset="70%" style={{ stopColor: '#fef9c3' }} />
              <stop offset="100%" style={{ stopColor: '#fde047' }} />
            </linearGradient>
            <linearGradient id={`gold40-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#fbbf24' }} />
              <stop offset="50%" style={{ stopColor: '#fcd34d' }} />
              <stop offset="100%" style={{ stopColor: '#b45309' }} />
            </linearGradient>
            <filter id={`holyGlow40-${level}`}>
              <feGaussianBlur stdDeviation="6" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <ellipse className="animate-pulse" cx="60" cy="100" rx="45" ry="90" fill="#fef08a" opacity="0.1"/>
          <line className="animate-crystal-shine" x1="60" y1="10" x2="60" y2="-20" stroke="#fef9c3" strokeWidth="3" opacity="0.7"/>
          <line className="animate-crystal-shine" x1="80" y1="30" x2="100" y2="10" stroke="#fef08a" strokeWidth="2" opacity="0.6" style={{ animationDelay: '0.2s' }}/>
          <line className="animate-crystal-shine" x1="40" y1="30" x2="20" y2="10" stroke="#fef08a" strokeWidth="2" opacity="0.6" style={{ animationDelay: '0.4s' }}/>
          <path d="M60,5 L78,35 L82,100 L78,155 L60,195 L42,155 L38,100 L42,35 Z" fill={`url(#holy40-${level})`} stroke="#b45309" strokeWidth="1" filter={`url(#holyGlow40-${level})`}/>
          <path className="animate-crystal-shine" d="M52,25 L50,95 L52,160" stroke="#ffffff" strokeWidth="4" fill="none" opacity="0.7"/>
          <circle r="15" cx="60" cy="70" fill="none" stroke="#fbbf24" strokeWidth="1.5" opacity="0.8"/>
          <line x1="60" y1="58" x2="60" y2="82" stroke="#fbbf24" strokeWidth="2"/>
          <line x1="48" y1="70" x2="72" y2="70" stroke="#fbbf24" strokeWidth="2"/>
          <polygon className="animate-pulse" points="60,120 63,127 70,127 65,132 67,140 60,135 53,140 55,132 50,127 57,127" fill="#fbbf24" opacity="0.8"/>
          <path d="M10,200 Q0,185 15,170 Q10,185 30,192 L60,205 L90,192 Q110,185 105,170 Q120,185 110,200 Q95,215 60,220 Q25,215 10,200" fill={`url(#gold40-${level})`} stroke="#92400e" strokeWidth="2"/>
          <path d="M25,190 Q20,185 28,182" stroke="#fcd34d" strokeWidth="1" fill="none"/>
          <path d="M95,190 Q100,185 92,182" stroke="#fcd34d" strokeWidth="1" fill="none"/>
          <polygon points="60,195 72,208 60,225 48,208" fill="#ffffff" stroke="#fbbf24" strokeWidth="2"/>
          <polygon className="animate-crystal-shine" points="60,200 66,208 60,218 54,208" fill="#fef9c3" opacity="0.8"/>
          <circle cx="35" cy="202" r="6" fill="#ef4444" stroke="#991b1b" strokeWidth="1"/>
          <circle cx="33" cy="200" r="2" fill="#fecaca" opacity="0.7"/>
          <circle cx="85" cy="202" r="6" fill="#3b82f6" stroke="#1e40af" strokeWidth="1"/>
          <circle cx="83" cy="200" r="2" fill="#bfdbfe" opacity="0.7"/>
          <rect x="48" y="225" width="24" height="45" rx="4" fill={`url(#gold40-${level})`} stroke="#92400e" strokeWidth="1"/>
          <line x1="60" y1="232" x2="60" y2="262" stroke="#fefce8" strokeWidth="3"/>
          <line x1="52" y1="247" x2="68" y2="247" stroke="#fefce8" strokeWidth="3"/>
          <path d="M48,270 L42,285 L50,295 L60,300 L70,295 L78,285 L72,270 Z" fill={`url(#gold40-${level})`} stroke="#92400e" strokeWidth="1"/>
          <ellipse cx="60" cy="283" rx="8" ry="6" fill="#fefce8" opacity="0.5"/>
          <circle className="animate-pulse" cx="60" cy="288" r="4" fill="#ffffff"/>
        </svg>
      );
    }

    // Lv.41-49 (간략화 버전)
    if (level >= 41 && level <= 49) {
      const colors = {
        41: { main: '#d97706', glow: '#fbbf24' }, // 시계 (청동)
        42: { main: '#84cc16', glow: '#65a30d' }, // 산성 (녹색)
        43: { main: '#c7d2fe', glow: '#818cf8' }, // 달빛 (연보라)
        44: { main: '#fbbf24', glow: '#f59e0b' }, // 태양 (금색)
        45: { main: '#22c55e', glow: '#16a34a' }, // 자연 (녹색)
        46: { main: '#1f2937', glow: '#a855f7' }, // 심연 (검정+보라)
        47: { main: '#e0e7ff', glow: '#fbbf24' }, // 천사 (흰색+금)
        48: { main: '#7f1d1d', glow: '#ef4444' }, // 지옥 (빨강)
        49: { main: '#1e3a8a', glow: '#8b5cf6' }  // 우주 (파랑+보라)
      };
      const color = colors[level as keyof typeof colors];

      return (
        <svg className={attackAnim} width="110" height="280" viewBox="0 0 110 280">
          <ellipse className="animate-pulse" cx="55" cy="100" rx="40" ry="70" fill={color.glow} opacity="0.1"/>
          <polygon points="55,5 70,30 68,150 55,180 42,150 40,30" fill={color.main} stroke={color.glow} strokeWidth="2" opacity="0.9" style={{ filter: `drop-shadow(0 0 10px ${color.glow})` }}/>
          <line className="animate-pulse" x1="55" y1="20" x2="55" y2="170" stroke="#ffffff" strokeWidth="3" opacity="0.6"/>
          <circle className="animate-pulse" cx="55" cy="80" r="12" fill={color.glow} opacity="0.7"/>
          <circle cx="55" cy="80" r="6" fill="#ffffff" opacity="0.5"/>
          <rect x="25" y="182" width="60" height="12" rx="3" fill={color.glow} stroke={color.main} strokeWidth="2"/>
          <circle cx="55" cy="188" r="8" fill="#ffffff" opacity="0.7"/>
          <rect x="45" y="196" width="20" height="55" rx="4" fill={color.main} stroke={color.glow} strokeWidth="2"/>
          <line x1="55" y1="202" x2="55" y2="245" stroke="#ffffff" strokeWidth="2" opacity="0.5"/>
          <circle cx="55" cy="265" r="12" fill={color.glow} stroke={color.main} strokeWidth="2" style={{ filter: `drop-shadow(0 0 15px ${color.glow})` }}/>
          <circle className="animate-pulse" cx="55" cy="265" r="6" fill="#ffffff" opacity="0.8"/>
          <text x="48" y="90" fontSize="18" fill="#ffffff" opacity="0.6" fontWeight="bold">{level}</text>
        </svg>
      );
    }

    // Lv.50 창세의 신검 (최고 티어)
    if (level === 50) {
      return (
        <svg className={attackAnim} width="140" height="320" viewBox="0 0 140 320">
          <defs>
            <linearGradient id={`divine50-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#fefce8' }} />
              <stop offset="25%" style={{ stopColor: '#ffffff' }} />
              <stop offset="50%" style={{ stopColor: '#fef9c3' }} />
              <stop offset="75%" style={{ stopColor: '#ffffff' }} />
              <stop offset="100%" style={{ stopColor: '#fefce8' }} />
            </linearGradient>
            <linearGradient id={`divineGold50-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#f59e0b' }} />
              <stop offset="50%" style={{ stopColor: '#fbbf24' }} />
              <stop offset="100%" style={{ stopColor: '#d97706' }} />
            </linearGradient>
            <linearGradient id={`rainbow50-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#ef4444' }} />
              <stop offset="20%" style={{ stopColor: '#f59e0b' }} />
              <stop offset="40%" style={{ stopColor: '#22c55e' }} />
              <stop offset="60%" style={{ stopColor: '#3b82f6' }} />
              <stop offset="80%" style={{ stopColor: '#8b5cf6' }} />
              <stop offset="100%" style={{ stopColor: '#ec4899' }} />
            </linearGradient>
            <filter id={`divineGlow50-${level}`}>
              <feGaussianBlur stdDeviation="6" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <ellipse className="animate-pulse" cx="70" cy="120" rx="60" ry="110" fill="#fef08a" opacity="0.1"/>
          <ellipse className="animate-pulse" cx="70" cy="120" rx="45" ry="85" fill="#fbbf24" opacity="0.08" style={{ animationDelay: '0.5s' }}/>
          <line className="animate-divine-light" x1="70" y1="0" x2="70" y2="-30" stroke={`url(#rainbow50-${level})`} strokeWidth="4"/>
          <line className="animate-divine-light" x1="110" y1="30" x2="135" y2="10" stroke={`url(#rainbow50-${level})`} strokeWidth="3" style={{ animationDelay: '0.1s' }}/>
          <line className="animate-divine-light" x1="30" y1="30" x2="5" y2="10" stroke={`url(#rainbow50-${level})`} strokeWidth="3" style={{ animationDelay: '0.2s' }}/>
          <path d="M70,0 L92,40 L98,110 L92,170 L70,215 L48,170 L42,110 L48,40 Z" fill={`url(#divine50-${level})`} stroke="#d97706" strokeWidth="2" filter={`url(#divineGlow50-${level})`}/>
          <circle cx="70" cy="60" r="15" fill="none" stroke="#fbbf24" strokeWidth="2"/>
          <polygon className="animate-pulse" points="70,48 74,56 83,58 76,65 78,74 70,69 62,74 64,65 57,58 66,56" fill="#fbbf24" opacity="0.8"/>
          <circle cx="70" cy="120" r="20" fill="none" stroke="#fbbf24" strokeWidth="2"/>
          <line x1="70" y1="100" x2="70" y2="140" stroke="#fbbf24" strokeWidth="3"/>
          <line x1="50" y1="120" x2="90" y2="120" stroke="#fbbf24" strokeWidth="3"/>
          <polygon className="animate-divine-light" points="70,0 75,15 70,30 65,15" fill="#ffffff"/>
          <ellipse cx="70" cy="225" rx="50" ry="15" fill="none" stroke={`url(#divineGold50-${level})`} strokeWidth="4" opacity="0.8"/>
          <path d="M0,230 Q-10,200 20,180 Q10,205 30,210 Q15,218 35,222 Q20,228 40,232 L70,240" fill={`url(#divine50-${level})`} stroke="#d97706" strokeWidth="1"/>
          <path d="M140,230 Q150,200 120,180 Q130,205 110,210 Q125,218 105,222 Q120,228 100,232 L70,240" fill={`url(#divine50-${level})`} stroke="#d97706" strokeWidth="1"/>
          <polygon points="70,218 85,235 70,255 55,235" fill="#ffffff" stroke="#fbbf24" strokeWidth="2" filter={`url(#divineGlow50-${level})`}/>
          <polygon className="animate-divine-light" points="70,225 78,235 70,248 62,235" fill="#fef9c3" opacity="0.8"/>
          <circle cx="40" cy="230" r="6" fill="#ef4444" stroke="#991b1b" strokeWidth="1"/>
          <circle cx="100" cy="230" r="6" fill="#3b82f6" stroke="#1e40af" strokeWidth="1"/>
          <rect x="58" y="258" width="24" height="40" rx="5" fill={`url(#divineGold50-${level})`} stroke="#92400e" strokeWidth="2"/>
          <line x1="70" y1="262" x2="70" y2="294" stroke="#fefce8" strokeWidth="4"/>
          <line x1="60" y1="278" x2="80" y2="278" stroke="#fefce8" strokeWidth="4"/>
          <ellipse cx="70" cy="312" rx="18" ry="14" fill={`url(#divineGold50-${level})`} stroke="#92400e" strokeWidth="2" filter={`url(#divineGlow50-${level})`}/>
          <ellipse cx="70" cy="312" rx="10" ry="8" fill="#fefce8"/>
          <ellipse className="animate-pulse" cx="70" cy="312" rx="5" ry="4" fill="#fbbf24"/>
          <ellipse cx="70" cy="312" rx="2" ry="1.5" fill="#ffffff"/>
        </svg>
      );
    }

    // Lv.51-59 (간략화 버전 - 궁극 티어)
    if (level >= 51 && level <= 59) {
      const colors = {
        51: { main: '#fcd34d', glow: '#a855f7' }, // 시간 (금+보라)
        52: { main: '#ec4899', glow: '#fbbf24' }, // 무지개
        53: { main: '#06b6d4', glow: '#8b5cf6' }, // 음파 (청록)
        54: { main: '#6b21a8', glow: '#fbbf24' }, // 중력 (진보라)
        55: { main: '#f97316', glow: '#fbbf24' }, // 불사조 (주황)
        56: { main: '#fef3c7', glow: '#3b82f6' }, // 심판자 (흰금)
        57: { main: '#a855f7', glow: '#22d3ee' }, // 차원문 (보라+청록)
        58: { main: '#166534', glow: '#fbbf24' }, // 세계뱀 (녹색)
        59: { main: '#7f1d1d', glow: '#fbbf24' }  // 황혼 (빨강+금)
      };
      const color = colors[level as keyof typeof colors];

      return (
        <svg className={attackAnim} width="120" height="300" viewBox="0 0 120 300">
          <ellipse className="animate-pulse" cx="60" cy="110" rx="50" ry="80" fill={color.glow} opacity="0.15" style={{ filter: `blur(20px)` }}/>
          <ellipse className="animate-pulse" cx="60" cy="110" rx="35" ry="60" fill={color.main} opacity="0.1" style={{ animationDelay: '0.5s', filter: 'blur(15px)' }}/>
          <polygon points="60,5 78,35 75,160 60,190 45,160 42,35" fill={color.main} stroke={color.glow} strokeWidth="3" opacity="0.95" style={{ filter: `drop-shadow(0 0 15px ${color.glow})` }}/>
          <line className="animate-pulse" x1="60" y1="15" x2="60" y2="180" stroke="#ffffff" strokeWidth="4" opacity="0.7"/>
          <circle className="animate-pulse" cx="60" cy="90" r="18" fill={color.glow} opacity="0.8" style={{ filter: `drop-shadow(0 0 20px ${color.glow})` }}/>
          <circle cx="60" cy="90" r="10" fill="#ffffff" opacity="0.7"/>
          <circle className="animate-pulse" cx="60" cy="90" r="5" fill={color.main}/>
          <ellipse cx="60" cy="195" rx="40" ry="15" fill="none" stroke={color.glow} strokeWidth="4" opacity="0.8"/>
          <rect x="25" y="192" width="70" height="15" rx="4" fill={color.glow} stroke={color.main} strokeWidth="2"/>
          <circle cx="60" cy="199" r="10" fill="#ffffff" opacity="0.8" style={{ filter: `drop-shadow(0 0 10px ${color.glow})` }}/>
          <rect x="48" y="209" width="24" height="60" rx="5" fill={color.main} stroke={color.glow} strokeWidth="3"/>
          <line x1="60" y1="215" x2="60" y2="263" stroke="#ffffff" strokeWidth="3" opacity="0.6"/>
          <circle cx="60" cy="283" r="15" fill={color.glow} stroke={color.main} strokeWidth="3" style={{ filter: `drop-shadow(0 0 20px ${color.glow})` }}/>
          <circle className="animate-pulse" cx="60" cy="283" r="8" fill="#ffffff" opacity="0.9"/>
          <text x="51" y="98" fontSize="20" fill="#ffffff" opacity="0.7" fontWeight="bold">{level}</text>
        </svg>
      );
    }

    // Lv.60 창조주의 신검 (최종 무기)
    if (level === 60) {
      return (
        <svg className={attackAnim} width="160" height="340" viewBox="0 0 160 340">
          <defs>
            <linearGradient id={`creator60-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#fefce8' }} />
              <stop offset="25%" style={{ stopColor: '#ffffff' }} />
              <stop offset="50%" style={{ stopColor: '#fef9c3' }} />
              <stop offset="75%" style={{ stopColor: '#ffffff' }} />
              <stop offset="100%" style={{ stopColor: '#fefce8' }} />
            </linearGradient>
            <linearGradient id={`divinity60-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#f59e0b' }} />
              <stop offset="50%" style={{ stopColor: '#fbbf24' }} />
              <stop offset="100%" style={{ stopColor: '#d97706' }} />
            </linearGradient>
            <linearGradient id={`allElements60-${level}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#ef4444' }} />
              <stop offset="20%" style={{ stopColor: '#f59e0b' }} />
              <stop offset="40%" style={{ stopColor: '#22c55e' }} />
              <stop offset="60%" style={{ stopColor: '#3b82f6' }} />
              <stop offset="80%" style={{ stopColor: '#8b5cf6' }} />
              <stop offset="100%" style={{ stopColor: '#ec4899' }} />
            </linearGradient>
            <filter id={`creatorGlow60-${level}`}>
              <feGaussianBlur stdDeviation="8" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <ellipse className="animate-pulse" cx="80" cy="120" rx="70" ry="115" fill="#fbbf24" opacity="0.12"/>
          <ellipse className="animate-pulse" cx="80" cy="120" rx="55" ry="95" fill="#fef08a" opacity="0.08" style={{ animationDelay: '0.5s' }}/>
          <ellipse className="animate-rotate-slow" cx="80" cy="120" rx="65" ry="30" fill="none" stroke={`url(#allElements60-${level})`} strokeWidth="3" opacity="0.4" style={{ transformOrigin: '80px 120px' }}/>
          <line className="animate-pulse" x1="80" y1="0" x2="80" y2="-40" stroke={`url(#allElements60-${level})`} strokeWidth="5" style={{ filter: 'drop-shadow(0 0 20px currentColor)' }}/>
          <line className="animate-pulse" x1="130" y1="30" x2="155" y2="5" stroke="#fbbf24" strokeWidth="4" style={{ animationDelay: '0.1s' }}/>
          <line className="animate-pulse" x1="30" y1="30" x2="5" y2="5" stroke="#fbbf24" strokeWidth="4" style={{ animationDelay: '0.2s' }}/>
          <circle className="animate-float" cx="30" cy="50" r="6" fill="#ef4444" style={{ filter: 'drop-shadow(0 0 10px #ef4444)' }}/>
          <circle className="animate-float" cx="130" cy="60" r="5" fill="#3b82f6" style={{ animationDelay: '0.3s', filter: 'drop-shadow(0 0 10px #3b82f6)' }}/>
          <circle className="animate-float" cx="25" cy="120" r="5" fill="#22c55e" style={{ animationDelay: '0.6s', filter: 'drop-shadow(0 0 10px #22c55e)' }}/>
          <circle className="animate-float" cx="135" cy="130" r="6" fill="#8b5cf6" style={{ animationDelay: '0.9s', filter: 'drop-shadow(0 0 10px #8b5cf6)' }}/>
          <path d="M80,0 L105,50 L110,120 L105,180 L80,230 L55,180 L50,120 L55,50 Z" fill={`url(#creator60-${level})`} stroke="#d97706" strokeWidth="2" style={{ filter: 'drop-shadow(0 0 20px #fbbf24)' }}/>
          <path d="M60,80 Q50,70 55,60 Q60,50 70,55 Q80,60 90,55 Q100,50 105,60 Q110,70 100,80 Q90,90 80,85 Q70,90 60,80" fill="none" stroke="#fbbf24" strokeWidth="3" opacity="0.8"/>
          <path className="animate-pulse" d="M80,30 L80,200" stroke={`url(#allElements60-${level})`} strokeWidth="5" style={{ filter: 'drop-shadow(0 0 25px currentColor)' }}/>
          <ellipse cx="80" cy="245" rx="60" ry="18" fill="none" stroke={`url(#allElements60-${level})`} strokeWidth="5" opacity="0.8" style={{ filter: 'drop-shadow(0 0 15px currentColor)' }}/>
          <path d="M0,250 Q-15,220 15,190 Q5,225 35,230 Q15,240 40,245 Q20,252 45,258 L80,268" fill={`url(#creator60-${level})`} stroke="#d97706" strokeWidth="1"/>
          <path d="M160,250 Q175,220 145,190 Q155,225 125,230 Q145,240 120,245 Q140,252 115,258 L80,268" fill={`url(#creator60-${level})`} stroke="#d97706" strokeWidth="1"/>
          <polygon points="80,242 95,260 80,282 65,260" fill="#ffffff" stroke={`url(#allElements60-${level})`} strokeWidth="3" style={{ filter: 'drop-shadow(0 0 30px currentColor)' }}/>
          <polygon className="animate-pulse" points="80,250 88,260 80,273 72,260" fill={`url(#allElements60-${level})`} opacity="0.8"/>
          <circle className="animate-pulse" cx="80" cy="260" r="5" fill="#ffffff"/>
          <circle cx="35" cy="248" r="7" fill="#ef4444" stroke="#991b1b" strokeWidth="2"/>
          <circle cx="125" cy="248" r="7" fill="#3b82f6" stroke="#1e40af" strokeWidth="2"/>
          <circle cx="50" cy="258" r="5" fill="#22c55e" stroke="#166534" strokeWidth="1"/>
          <circle cx="110" cy="258" r="5" fill="#8b5cf6" stroke="#5b21b6" strokeWidth="1"/>
          <rect x="65" y="285" width="30" height="35" rx="6" fill={`url(#divinity60-${level})`} stroke="#92400e" strokeWidth="2"/>
          <circle cx="80" cy="300" r="8" fill="#fefce8" stroke="#fbbf24" strokeWidth="2"/>
          <polygon points="80,294 83,298 88,298 84,302 86,307 80,304 74,307 76,302 72,298 77,298" fill="#fbbf24"/>
          <circle cx="80" cy="335" r="20" fill={`url(#divinity60-${level})`} stroke="#92400e" strokeWidth="3" style={{ filter: 'drop-shadow(0 0 30px #fbbf24)' }}/>
          <circle cx="80" cy="335" r="14" fill="#fefce8"/>
          <circle className="animate-pulse" cx="80" cy="335" r="8" fill={`url(#allElements60-${level})`}/>
          <circle className="animate-pulse" cx="80" cy="335" r="3" fill="#ffffff"/>
        </svg>
      );
    }

    // 기본 (0, 또는 61+ 레벨) - 간단한 회색 검
    return (
      <svg className={attackAnim} width="80" height="220" viewBox="0 0 80 220">
        <polygon points="40,10 50,30 50,125 40,140 30,125 30,30" fill="#6b7280" stroke="#4b5563" strokeWidth="1"/>
        <line x1="40" y1="20" x2="40" y2="130" stroke="#9ca3af" strokeWidth="1" opacity="0.4"/>
        <rect x="28" y="142" width="24" height="8" rx="2" fill="#4b5563" stroke="#374151" strokeWidth="1"/>
        <rect x="35" y="152" width="10" height="38" rx="2" fill="#78350f"/>
        <circle cx="40" cy="198" r="7" fill="#4b5563" stroke="#374151" strokeWidth="1"/>
      </svg>
    );
  };

  return (
    <div className={`relative w-80 h-80 flex items-center justify-center ${enhanceAnim}`}>
      <style>{`
        @keyframes slash {
          0% { transform: rotate(-45deg) translateY(0) scale(1); }
          50% { transform: rotate(45deg) translateY(20px) scale(1.1); }
          100% { transform: rotate(-45deg) translateY(0) scale(1); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes enhance-glow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @keyframes drip {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(15px); opacity: 0; }
        }
        @keyframes flicker {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; }
        }
        @keyframes glow {
          0%, 100% { filter: drop-shadow(0 0 3px currentColor); }
          50% { filter: drop-shadow(0 0 8px currentColor); }
        }
        @keyframes swing {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
        @keyframes chainMove {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(3px); }
        }
        @keyframes spark {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
        @keyframes wave {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }
        @keyframes flame {
          0%, 100% { opacity: 0.7; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.1); }
        }
        .animate-slash { animation: slash 0.15s ease-in-out; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-enhance-glow { animation: enhance-glow 1.5s ease-in-out infinite; }
        .animate-drip { animation: drip 2s ease-in infinite; }
        .animate-flicker { animation: flicker 0.5s ease-in-out infinite; }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        .animate-swing { animation: swing 2s ease-in-out infinite; }
        .animate-chain-move { animation: chainMove 1.5s ease-in-out infinite; }
        .animate-spark { animation: spark 1s ease-in-out infinite; }
        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-wave { animation: wave 2s ease-in-out infinite; }
        .animate-flame { animation: flame 1s ease-in-out infinite; }
        .animate-crystal-shine { animation: spark 1.5s ease-in-out infinite; }
        .animate-divine-light { animation: spark 2s ease-in-out infinite; }
        .animate-rotate-slow { animation: rotateSlow 20s linear infinite; }
      `}</style>

      {renderSword()}
    </div>
  );
});

ThreeDSword.displayName = 'ThreeDSword';

export default ThreeDSword;
