import React, { memo } from 'react';

interface MonsterVisualProps {
    type: string;
    color: string;
    isHit: boolean;
    dungeonId?: number;
    monsterName?: string;
}

const MonsterVisual = memo(({ type, color, isHit, dungeonId, monsterName }: MonsterVisualProps) => {
    const hitClass = isHit ? 'brightness-200 scale-95' : 'animate-float-slow';

    // 시작의 숲 (ID: 1) - 실제 이미지 사용
    if (dungeonId === 1 && monsterName) {
        const imageMap: Record<string, string> = {
            // 일반 몬스터
            '나무의 정령': 'tree-spirit.png',
            '덩굴조개': 'vine-shell.png',
            '모스 골렘': 'moss-golem.png',
            '숲의 늑대': 'forest-wolf.png',
            '숲의 마녀': 'forest-witch.png',
            // 보스 몬스터
            '포레스트 가디언': 'forest-guardian-boss.png',
            '포도나무 여왕': 'vine-queen-boss.png',
            '고대 모스 골렘': 'ancient-moss-golem-boss.png',
            '크리스탈 늑대': 'crystal-wolf-boss.png',
            '고대의 숲의 마녀': 'ancient-witch-boss.png'
        };

        const fileName = imageMap[monsterName];

        if (fileName) {
            const imagePath = `/img/forest/${fileName}`;

            return (
                <div className={`transition-all duration-100 ${hitClass}`}>
                    <img
                        src={imagePath}
                        alt={monsterName}
                        className="w-32 h-32 object-contain drop-shadow-2xl"
                    />
                </div>
            );
        }

    }

    const renderBody = () => {
        switch(type) {
            case 'SLIME':
                return (
                    <svg viewBox="0 0 100 100" className="w-24 h-24 drop-shadow-lg">
                        <path d="M20,80 Q10,50 30,30 Q50,10 70,30 Q90,50 80,80 Q50,90 20,80" fill={color} className="opacity-90"/>
                        <circle cx="35" cy="45" r="5" fill="black" fillOpacity="0.7"/>
                        <circle cx="65" cy="45" r="5" fill="black" fillOpacity="0.7"/>
                        <path d="M40,60 Q50,65 60,60" stroke="black" strokeWidth="3" fill="none" strokeOpacity="0.5"/>
                    </svg>
                );
            case 'EYE':
                 return (
                    <svg viewBox="0 0 100 100" className="w-24 h-24 drop-shadow-lg">
                        <circle cx="50" cy="50" r="40" fill="#eee" />
                        <circle cx="50" cy="50" r="25" fill={color} />
                        <circle cx="50" cy="50" r="12" fill="black" />
                        <circle cx="55" cy="45" r="5" fill="white" />
                        {/* Veins */}
                        <path d="M15,50 Q30,50 35,55" stroke="red" strokeWidth="2" fill="none" opacity="0.4"/>
                        <path d="M85,50 Q70,50 65,45" stroke="red" strokeWidth="2" fill="none" opacity="0.4"/>
                    </svg>
                 );
            case 'GHOST':
                return (
                    <svg viewBox="0 0 100 100" className="w-24 h-24 drop-shadow-lg opacity-80">
                         <path d="M20,100 L20,40 Q20,10 50,10 Q80,10 80,40 L80,100 L70,90 L60,100 L50,90 L40,100 L30,90 L20,100" fill={color} />
                         <circle cx="35" cy="40" r="6" fill="black" />
                         <circle cx="65" cy="40" r="6" fill="black" />
                         <ellipse cx="50" cy="55" rx="5" ry="8" fill="black" />
                    </svg>
                );
            case 'ELEMENTAL':
                return (
                    <svg viewBox="0 0 100 100" className="w-24 h-24 drop-shadow-lg">
                        <g className="animate-spin-slow origin-center">
                            <rect x="25" y="25" width="50" height="50" rx="10" fill={color} transform="rotate(45 50 50)" opacity="0.7"/>
                            <rect x="30" y="30" width="40" height="40" rx="5" fill={color} opacity="0.9"/>
                        </g>
                        <circle cx="50" cy="50" r="10" fill="white" className="animate-pulse"/>
                    </svg>
                );
            case 'BOSS':
                return (
                     <svg viewBox="0 0 100 100" className="w-32 h-32 drop-shadow-2xl">
                        <defs>
                            <linearGradient id="bossGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor={color} />
                                <stop offset="100%" stopColor="black" />
                            </linearGradient>
                        </defs>
                        <path d="M50,10 L80,30 L90,60 L70,90 L30,90 L10,60 L20,30 Z" fill="url(#bossGrad)" stroke="white" strokeWidth="2"/>
                        <path d="M30,40 L40,50 L30,60" fill="white"/>
                        <path d="M70,40 L60,50 L70,60" fill="white"/>
                        <path d="M40,75 Q50,65 60,75" stroke="red" strokeWidth="3" fill="none"/>
                        <path d="M50,10 L50,30" stroke="white" strokeWidth="2"/>
                        <path d="M20,30 L30,40" stroke="white" strokeWidth="2"/>
                        <path d="M80,30 L70,40" stroke="white" strokeWidth="2"/>
                     </svg>
                );
            case 'RAID_BOSS':
                return (
                    <svg viewBox="0 0 200 200" className="w-48 h-48 drop-shadow-[0_0_30px_rgba(255,0,0,0.6)]">
                         <defs>
                            <radialGradient id="raidGrad" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stopColor="#450a0a" />
                                <stop offset="60%" stopColor="black" />
                                <stop offset="100%" stopColor="#7f1d1d" />
                            </radialGradient>
                            <filter id="glow">
                                <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                                <feMerge>
                                    <feMergeNode in="coloredBlur"/>
                                    <feMergeNode in="SourceGraphic"/>
                                </feMerge>
                            </filter>
                        </defs>
                        
                        {/* Aura */}
                        <circle cx="100" cy="100" r="90" fill="url(#raidGrad)" opacity="0.8" className="animate-pulse" />
                        
                        {/* Main Body - Void Entity */}
                        <path d="M100,20 Q150,20 170,80 Q190,140 100,180 Q10,140 30,80 Q50,20 100,20" fill="#0f172a" stroke="#ef4444" strokeWidth="2"/>
                        
                        {/* Eyes */}
                        <g filter="url(#glow)">
                            <ellipse cx="70" cy="70" rx="15" ry="25" fill="#fca5a5" className="animate-pulse"/>
                            <ellipse cx="70" cy="70" rx="5" ry="15" fill="black" />
                            
                            <ellipse cx="130" cy="70" rx="15" ry="25" fill="#fca5a5" className="animate-pulse"/>
                            <ellipse cx="130" cy="70" rx="5" ry="15" fill="black" />
                            
                            {/* Third Eye */}
                            <ellipse cx="100" cy="40" rx="8" ry="12" fill="#ef4444" />
                            <ellipse cx="100" cy="40" rx="2" ry="6" fill="black" />
                        </g>

                        {/* Maw */}
                        <path d="M60,130 Q100,160 140,130 Q100,140 60,130" fill="#7f1d1d" />
                        <path d="M60,130 L70,140 L80,130 L90,140 L100,130 L110,140 L120,130 L130,140 L140,130" stroke="white" strokeWidth="2" fill="none"/>
                    </svg>
                );
            default: return null;
        }
    }

    return (
        <div className={`transition-all duration-100 ${hitClass}`}>
            {renderBody()}
        </div>
    );
});

MonsterVisual.displayName = 'MonsterVisual';

export default MonsterVisual;