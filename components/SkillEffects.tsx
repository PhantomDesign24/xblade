import React, { useEffect, useState } from 'react';

interface SkillEffectsProps {
  skillName: string;
  onComplete: () => void;
  isMobile?: boolean;
}

export default function SkillEffects({ skillName, onComplete, isMobile = false }: SkillEffectsProps) {
  const [elements, setElements] = useState<JSX.Element[]>([]);

  useEffect(() => {
    let timers: NodeJS.Timeout[] = [];

    // 모바일에서는 파티클 개수 50% 감소
    const particleMultiplier = isMobile ? 0.5 : 1;

    // 메테오 스트라이크
    if (skillName.includes('메테오')) {
      // 운석 즉시 표시 (궤적 포함)
      setElements([
        <div key="meteor" className="meteor-strike">
          <div className="meteor-tail"></div>
        </div>
      ]);

      // 충돌 이펙트 (0.5초 후)
      const timer1 = setTimeout(() => {
        setElements(prev => [
          ...prev,
          <div key="impact" className="meteor-impact" />,
          <div key="crack" className="meteor-crack">
            <svg viewBox="0 0 150 60" width="100%" height="100%">
              <path d="M75,5 L80,20 L95,15 L90,30 L110,25 L100,40 L130,35 L115,50 L145,55" stroke="#f97316" strokeWidth="3" fill="none"/>
              <path d="M75,5 L70,20 L55,15 L60,30 L40,25 L50,40 L20,35 L35,50 L5,55" stroke="#f97316" strokeWidth="3" fill="none"/>
              <path d="M75,5 L75,55" stroke="#fbbf24" strokeWidth="2" fill="none"/>
            </svg>
          </div>,
          // 파편 20개
          ...Array.from({ length: Math.floor(20 * particleMultiplier) }, (_, i) => {
            const angle = Math.random() * Math.PI * 2;
            const dist = Math.random() * 120 + 40;
            return (
              <div
                key={`debris-${i}`}
                className="meteor-debris"
                style={{
                  position: 'absolute',
                  left: 'calc(50% - 4px)',
                  bottom: '60px',
                  width: '8px',
                  height: '8px',
                  background: 'linear-gradient(135deg, #fbbf24, #f97316)',
                  borderRadius: '2px',
                  boxShadow: '0 0 10px #f97316',
                  // @ts-ignore
                  '--dx': `${Math.cos(angle) * dist}px`,
                  '--dy': `${-Math.abs(Math.sin(angle) * dist) - 20}px`,
                  animationDelay: `${Math.random() * 0.1}s`
                }}
              />
            );
          })
        ]);
      }, 500);
      timers.push(timer1);
    }

    // 썬더 볼트
    else if (skillName.includes('썬더') || skillName.includes('볼트')) {
      // 번개 선 즉시 표시
      setElements([
        <div key="thunder-flash" className="thunder-flash active" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />,
        <div key="thunder-bolt" className="thunder-bolt active" style={{ position: 'absolute', top: 0, left: '50%' }}>
          <svg viewBox="0 0 100 300" width="100%" height="100%">
            <path d="M50,0 L55,40 L70,45 L45,100 L65,105 L40,160 L60,165 L35,220 L55,225 L50,300"
                  stroke="#fff" strokeWidth="8" fill="none"/>
            <path d="M50,0 L55,40 L70,45 L45,100 L65,105 L40,160 L60,165 L35,220 L55,225 L50,300"
                  stroke="#60a5fa" strokeWidth="4" fill="none"/>
          </svg>
        </div>
      ]);

      // 스파크 (0.15초 후)
      const timer2 = setTimeout(() => {
        setElements(prev => [
          ...prev,
          <div key="ground-e" className="ground-electric active" style={{ position: 'absolute', bottom: '30px', left: '50%' }}>
            <svg viewBox="0 0 180 80" width="100%" height="100%">
              <path d="M0,40 Q30,20 60,40 Q90,60 120,40 Q150,20 180,40" stroke="#60a5fa" strokeWidth="3" fill="none"/>
              <path d="M20,50 Q50,30 80,50 Q110,70 140,50 Q160,35 180,50" stroke="#93c5fd" strokeWidth="2" fill="none"/>
            </svg>
          </div>,
          // 전기 스파크 15개 (모바일은 8개)
          ...Array.from({ length: Math.floor(15 * particleMultiplier) }, (_, i) => (
            <div
              key={`spark-${i}`}
              className="electric-spark"
              style={{
                position: 'absolute',
                left: `calc(50% + ${(Math.random() - 0.5) * 60}px)`,
                bottom: `${40 + Math.random() * 30}px`,
                width: '6px',
                height: '6px',
                background: '#fff',
                borderRadius: '50%',
                boxShadow: '0 0 10px #60a5fa, 0 0 20px #3b82f6',
                animationDelay: `${Math.random() * 0.15}s`
              }}
            />
          ))
        ]);
      }, 150);
      timers.push(timer2);
    }

    // 빙결 폭풍
    else if (skillName.includes('빙결') || skillName.includes('얼음')) {
      // 배경 즉시 표시
      setElements([
        <div key="ice-bg" className="ice-storm-bg active" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />
      ]);

      // 얼음 파편 25개 (모바일은 13개)
      for (let i = 0; i < Math.floor(25 * particleMultiplier); i++) {
        const timer3 = setTimeout(() => {
          setElements(prev => [
            ...prev,
            <div
              key={`shard-${i}`}
              className="ice-shard"
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: `${Math.random() * 20 + 10}px`,
                height: `${Math.random() * 30 + 20}px`,
                background: 'linear-gradient(135deg, #e0f2fe, #bfdbfe, #60a5fa)',
                clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                boxShadow: '0 0 15px rgba(96,165,250,0.8)',
                // @ts-ignore
                '--startX': '0px',
                '--startY': '0px',
                '--endX': `${(Math.random() - 0.5) * 200}px`,
                '--endY': `${(Math.random() - 0.5) * 200}px`,
                animationDelay: `${Math.random() * 0.1}s`
              }}
            />
          ]);
        }, i * 30);
        timers.push(timer3);
      }

      // 링 3개
      for (let i = 0; i < 3; i++) {
        const timer4 = setTimeout(() => {
          setElements(prev => [
            ...prev,
            <div
              key={`ring-${i}`}
              className="freeze-ring"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '50px',
                height: '50px',
                border: '3px solid #93c5fd',
                borderRadius: '50%',
                boxShadow: '0 0 20px #60a5fa',
                animationDelay: '0s'
              }}
            />
          ]);
        }, i * 150);
        timers.push(timer4);
      }
    }

    // 화염 파동
    else if (skillName.includes('화염')) {
      // 화염 링 3개
      for (let i = 0; i < 3; i++) {
        const timer5 = setTimeout(() => {
          setElements(prev => [
            ...prev,
            <div
              key={`flame-ring-${i}`}
              className="flame-ring"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '60px',
                height: '60px',
                border: '4px solid #f97316',
                borderRadius: '50%',
                boxShadow: '0 0 20px #f97316, 0 0 40px #dc2626',
                animationDelay: '0s'
              }}
            />
          ]);
        }, i * 100);
        timers.push(timer5);
      }

      // 불꽃 파티클 30개 (모바일은 15개)
      for (let i = 0; i < Math.floor(30 * particleMultiplier); i++) {
        const timer6 = setTimeout(() => {
          const angle = (i / 30) * Math.PI * 2;
          const dist = Math.random() * 80 + 40;
          setElements(prev => [
            ...prev,
            <div
              key={`fire-${i}`}
              className="fire-particle"
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: '12px',
                height: '12px',
                background: 'radial-gradient(circle, #fef3c7, #fbbf24, #f97316)',
                borderRadius: '50%',
                boxShadow: '0 0 10px #f97316',
                // @ts-ignore
                '--fx': `${Math.cos(angle) * dist}px`,
                '--fy': `${Math.sin(angle) * dist}px`,
                animationDelay: `${i * 0.01}s`
              }}
            />
          ]);
        }, i * 15);
        timers.push(timer6);
      }
    }

    // 버서커의 광기
    else if (skillName.includes('버서커') || skillName.includes('광기')) {
      // 연속 슬래시 5회
      for (let i = 0; i < 5; i++) {
        const timerB = setTimeout(() => {
          const angle = (i % 2 === 0) ? -30 + i * 10 : 30 - i * 10;
          setElements(prev => [
            ...prev,
            <div key={`berserk-aura-${i}`} className="berserk-aura active" style={{ position: 'absolute' }} />,
            <div key={`berserk-slash-${i}`} className="berserk-slash active" style={{ position: 'absolute' }}>
              <svg viewBox="0 0 200 200" width="100%" height="100%">
                <path d="M30,170 Q100,100 170,30 Q140,50 100,100 Q60,150 30,170" fill={`rgba(239,68,68,0.5)`} transform={`rotate(${angle}, 100, 100)`}/>
                <path d="M40,160 Q100,100 160,40" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" transform={`rotate(${angle}, 100, 100)`}/>
              </svg>
            </div>,
            // 분노 파티클
            ...Array.from({ length: 8 }, (_, j) => (
              <div
                key={`rage-${i}-${j}`}
                className="rage-particle"
                style={{
                  position: 'absolute',
                  left: `${40 + Math.random() * 40}%`,
                  bottom: `${20 + Math.random() * 30}%`,
                  animationDelay: `${Math.random() * 0.2}s`
                }}
              />
            ))
          ]);
        }, i * 120);
        timers.push(timerB);
      }
    }

    // 대지분쇄
    else if (skillName.includes('대지') || skillName.includes('분쇄')) {
      setElements([
        <div key="earth-crack" className="earth-crack active" style={{ position: 'absolute' }}>
          <svg viewBox="0 0 250 100" width="100%" height="100%">
            <path d="M125,5 L130,30 L150,25 L145,50 L170,45 L160,70 L190,65 L175,90" stroke="#78716c" strokeWidth="4" fill="none"/>
            <path d="M125,5 L120,30 L100,25 L105,50 L80,45 L90,70 L60,65 L75,90" stroke="#78716c" strokeWidth="4" fill="none"/>
          </svg>
        </div>
      ]);

      // 바위 파편 (모바일은 8개)
      for (let i = 0; i < Math.floor(15 * particleMultiplier); i++) {
        const timerE = setTimeout(() => {
          const angle = Math.random() * Math.PI * 2;
          const dist = Math.random() * 100 + 50;
          setElements(prev => [
            ...prev,
            <div
              key={`rock-${i}`}
              className="rock-debris"
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '40px',
                width: `${Math.random() * 15 + 10}px`,
                height: `${Math.random() * 15 + 10}px`,
                background: 'linear-gradient(135deg, #a8a29e, #78716c, #57534e)',
                borderRadius: '3px',
                // @ts-ignore
                '--rx': `${Math.cos(angle) * dist}px`,
                '--ry': `${-Math.abs(Math.sin(angle) * dist)}px`,
                '--rr': `${Math.random() * 720 - 360}deg`,
                animationDelay: `${Math.random() * 0.1}s`
              }}
            />
          ]);
        }, i * 40);
        timers.push(timerE);
      }
    }

    // 맹독 구름
    else if (skillName.includes('맹독') || skillName.includes('독')) {
      // 독 구름 3개
      for (let i = 0; i < 3; i++) {
        const timerP = setTimeout(() => {
          setElements(prev => [
            ...prev,
            <div
              key={`poison-${i}`}
              className="poison-cloud"
              style={{
                position: 'absolute',
                left: `${40 + Math.random() * 20}%`,
                top: `${40 + Math.random() * 20}%`,
                width: `${100 + i * 50}px`,
                height: `${100 + i * 50}px`,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(74,222,128,0.6) 0%, rgba(34,197,94,0.3) 40%, transparent 70%)',
                filter: 'blur(8px)',
                animationDelay: `${i * 0.2}s`
              }}
            />
          ]);
        }, i * 200);
        timers.push(timerP);
      }
    }

    // 공허 베기
    else if (skillName.includes('공허') || skillName.includes('보이드')) {
      setElements([
        <div key="void-slash" className="void-slash active" style={{ position: 'absolute' }}>
          <svg viewBox="0 0 250 250" width="100%" height="100%">
            <path d="M30,220 Q125,125 220,30 Q180,60 125,125 Q70,180 30,220" fill="rgba(168,85,247,0.5)"/>
            <path d="M40,210 Q125,125 210,40" stroke="#c084fc" strokeWidth="8" fill="none"/>
          </svg>
        </div>
      ]);

      // 보라 파티클 (모바일은 10개)
      for (let i = 0; i < Math.floor(20 * particleMultiplier); i++) {
        const timerV = setTimeout(() => {
          setElements(prev => [
            ...prev,
            <div
              key={`void-${i}`}
              className="void-particle"
              style={{
                position: 'absolute',
                left: `${30 + Math.random() * 40}%`,
                top: `${30 + Math.random() * 40}%`,
                width: '10px',
                height: '10px',
                background: 'radial-gradient(circle, #a855f7, #7c3aed)',
                borderRadius: '50%',
                boxShadow: '0 0 15px #a855f7',
                // @ts-ignore
                '--vx': `${(Math.random() - 0.5) * 150}px`,
                '--vy': `${(Math.random() - 0.5) * 150}px`,
                animationDelay: `${Math.random() * 0.1}s`
              }}
            />
          ]);
        }, i * 20);
        timers.push(timerV);
      }
    }

    // 완료 타이머 (더 길게)
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3000); // 3초로 증가
    timers.push(completeTimer);

    return () => {
      timers.forEach(t => clearTimeout(t));
    };
  }, [skillName]);

  return (
    <div className="absolute inset-0 pointer-events-none z-40">
      {elements}
      <style>{`
        .meteor-strike {
          position: absolute;
          top: -80px;
          right: -80px;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, #fef3c7, #f97316, #dc2626, #7f1d1d);
          box-shadow: 0 0 30px #f97316, 0 0 60px #dc2626, 0 0 100px #7f1d1d;
          filter: blur(1px);
          animation: meteorFall 0.6s ease-in forwards;
        }
        .meteor-tail {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 200px;
          height: 30px;
          background: linear-gradient(90deg, rgba(251,191,36,0.8), rgba(249,115,22,0.5), transparent);
          transform: rotate(-45deg) translateX(30px);
          filter: blur(3px);
          pointer-events: none;
        }
        @keyframes meteorFall {
          0% { top: -80px; right: -80px; opacity: 1; transform: scale(0.5); }
          70% { opacity: 1; transform: scale(1); }
          100% { top: 200px; right: 200px; opacity: 0; transform: scale(1.2); }
        }
        .meteor-impact {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          width: 200px;
          height: 200px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,200,100,1) 0%, rgba(249,115,22,0.8) 20%, rgba(220,38,38,0.5) 40%, transparent 70%);
          opacity: 0;
          animation: meteorImpact 0.5s ease-out forwards;
        }
        @keyframes meteorImpact {
          0% { transform: translateX(-50%) scale(0.1); opacity: 1; }
          50% { transform: translateX(-50%) scale(1.5); opacity: 0.8; }
          100% { transform: translateX(-50%) scale(2); opacity: 0; }
        }
        .meteor-crack {
          position: absolute;
          bottom: 45px;
          left: 50%;
          transform: translateX(-50%);
          width: 150px;
          height: 60px;
          opacity: 0;
          animation: crackAppear 1s ease-out forwards;
        }
        .meteor-debris {
          position: absolute;
          width: 8px;
          height: 8px;
          background: linear-gradient(135deg, #fbbf24, #f97316);
          border-radius: 2px;
          box-shadow: 0 0 10px #f97316;
          animation: debrisFly 0.8s ease-out forwards;
        }
        @keyframes debrisFly {
          0% { transform: translate(0,0) rotate(0deg); opacity: 1; }
          100% { transform: translate(var(--dx), var(--dy)) rotate(720deg); opacity: 0; }
        }
        .berserk-aura {
          animation: berserkPulse 0.8s ease-out forwards;
        }
        @keyframes berserkPulse {
          0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; }
          30% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          60% { transform: translate(-50%, -50%) scale(1.5); opacity: 0.7; }
          100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
        }
        .berserk-aura.active {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 150px;
          height: 150px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(220,38,38,0.4) 0%, rgba(127,29,29,0.2) 50%, transparent 70%);
        }
        .berserk-slash.active {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 200px;
          height: 200px;
          transform: translate(-50%, -50%);
          animation: slashAppear 0.3s ease-out forwards;
        }
        @keyframes slashAppear {
          0% { opacity: 0; transform: translate(-50%, -50%) scale(0.3) rotate(-30deg); }
          30% { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(0deg); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(1.3) rotate(10deg); }
        }
        .rage-particle {
          position: absolute;
          width: 4px;
          height: 20px;
          background: linear-gradient(to top, transparent, #ef4444, #fbbf24);
          border-radius: 2px;
          animation: rageRise 0.6s ease-out forwards;
        }
        @keyframes rageRise {
          0% { transform: translateY(0) scaleY(0.5); opacity: 1; }
          100% { transform: translateY(-100px) scaleY(1.5); opacity: 0; }
        }
        .freeze-ring {
          animation: freezeRing 0.8s ease-out forwards;
        }
        @keyframes freezeRing {
          0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(3); opacity: 0; }
        }
        .flame-ring {
          animation: flameRing 0.7s ease-out forwards;
        }
        @keyframes flameRing {
          0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(3); opacity: 0; }
        }
        .poison-cloud {
          animation: poisonCloud 1.2s ease-out forwards;
        }
        @keyframes poisonCloud {
          0% { transform: scale(0); opacity: 0; }
          30% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        .void-slash.active {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 250px;
          height: 250px;
          transform: translate(-50%, -50%);
          animation: voidSlash 0.5s ease-out forwards;
        }
        @keyframes voidSlash {
          0% { opacity: 0; transform: translate(-50%, -50%) scale(0.3) rotate(-45deg); }
          30% { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(0deg); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(1.5) rotate(15deg); }
        }
        .void-particle {
          animation: voidParticle 0.8s ease-out forwards;
        }
        @keyframes voidParticle {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(var(--vx), var(--vy)) scale(0); opacity: 0; }
        }
        .rock-debris {
          animation: rockFly 0.9s ease-out forwards;
        }
        @keyframes rockFly {
          0% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
          100% { transform: translate(var(--rx), var(--ry)) rotate(var(--rr)); opacity: 0; }
        }
        .earth-crack.active {
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          width: 250px;
          height: 100px;
          animation: crackAppear 0.8s ease-out forwards;
        }
        @keyframes crackAppear {
          0% { opacity: 0; transform: translateX(-50%) scaleX(0.3); }
          30% { opacity: 1; transform: translateX(-50%) scaleX(1); }
          100% { opacity: 0; transform: translateX(-50%) scaleX(1.2); }
        }
      `}</style>
    </div>
  );
}
