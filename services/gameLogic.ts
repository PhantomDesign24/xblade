import { Dungeon, ShopItem, Sword, Structure, BonusStat, Artifact, Skill, RAID_DUNGEON_ID } from "../types";

// --- Helpers ---
export const generateId = () => Math.random().toString(36).substr(2, 9);

// --- Stats & Transcendence ---
// 등급별 공격력 배율
export const getGradeMultiplier = (grade: string): number => {
    switch (grade) {
        case 'LEGENDARY': return 1.3;  // +30%
        case 'EPIC': return 1.2;       // +20%
        case 'RARE': return 1.1;       // +10%
        default: return 1.0;           // 보너스 없음
    }
};

export const getSwordAttack = (level: number, transcendence: number = 0, grade?: string): number => {
    // Transcendence multiplies base stats massively
    const transMult = Math.pow(2.5, transcendence); // Buffed from 2 to 2.5
    // Buffed scaling: 1.15 -> 1.25 per level.
    const baseAttack = Math.floor(10 * Math.pow(1.25, level) * transMult);

    // 등급 보너스 적용
    const gradeMult = grade ? getGradeMultiplier(grade) : 1.0;
    return Math.floor(baseAttack * gradeMult);
};

// 전투 시 랜덤 데미지 계산 (기본 공격력의 90%~110%)
export const getRandomDamage = (baseAttack: number): number => {
    const variance = 0.9 + Math.random() * 0.2; // 0.9 ~ 1.1
    return Math.floor(baseAttack * variance);
};

// 최소/최대 공격력 계산 (UI 표시용)
export const getAttackRange = (baseAttack: number): { min: number, max: number } => {
    return {
        min: Math.floor(baseAttack * 0.9),
        max: Math.floor(baseAttack * 1.1)
    };
};

export const getSwordAttackSpeed = (level: number): number => {
  // SUPER FAST SPEED
  // Base: 600ms (0.6s)
  // Max reduction: -8ms per level. 
  // Lv 0: 600ms
  // Lv 50: 200ms
  // Lv 60+: 100ms (0.1s) - Machine gun
  const speed = 600 - (level * 8); 
  return Math.max(100, speed); 
};

export const getSlotUpgradeCost = (currentSlots: number): number => {
    // Base 1000, scales exponentially
    return Math.floor(1000 * Math.pow(1.5, currentSlots - 4));
};

// Calculate level gap penalty (for underleveled swords)
export const getLevelGapPenalty = (swordLevel: number, dungeonMinLevel: number): number => {
    if (swordLevel >= dungeonMinLevel) return 1.0; // No penalty
    const levelGap = dungeonMinLevel - swordLevel;
    // 0.5^(gap/5): Every 5 level gap = 50% damage reduction
    // Gap 5: 50%, Gap 10: 25%, Gap 15: 12.5%, Gap 20: 6.25%
    return Math.pow(0.5, levelGap / 5);
};

// Calculate income per second for a dungeon
export const calculateIncomePerSecond = (
    swords: Sword[],
    structure: Structure,
    artifacts: Artifact[],
    dungeonMinLevel: number = 0
): { goldPerSecond: number; rubyPerSecond: number } => {
    if (swords.length === 0) {
        return { goldPerSecond: 0, rubyPerSecond: 0 };
    }

    // Get artifact bonuses
    const atkMult = 1 + (artifacts.find(a => a.id === 'art_atk')?.currentLevel || 0) * 0.1;
    const critRate = (artifacts.find(a => a.id === 'art_crit')?.currentLevel || 0) * 0.01;
    const critDmgAdd = (artifacts.find(a => a.id === 'art_crit_dmg')?.currentLevel || 0) * 0.01;

    // Calculate total DPS
    let totalDPS = 0;

    swords.forEach(sword => {
        const attackSpeed = getSwordAttackSpeed(sword.level);
        const attacksPerSecond = 1000 / attackSpeed;

        // Apply artifact bonus BEFORE defense reduction
        const rawAttack = sword.attack * atkMult;
        const baseDamage = Math.max(1, rawAttack - structure.def);
        const critMultiplier = critRate * (sword.critDamage + critDmgAdd);
        const avgDamagePerHit = baseDamage * (1 + critMultiplier);

        // Boss damage bonus
        let finalDamage = avgDamagePerHit;
        if (sword.bonusStat?.type === 'BOSS_DMG' && (structure.monsterType === 'BOSS' || structure.monsterType === 'RAID_BOSS')) {
            finalDamage *= (1 + sword.bonusStat.value / 100);
        }

        // Apply level gap penalty
        const levelPenalty = getLevelGapPenalty(sword.level, dungeonMinLevel);
        finalDamage *= levelPenalty;

        totalDPS += finalDamage * attacksPerSecond;
    });

    // Time to kill one monster
    const timeToKill = structure.maxHp / totalDPS; // seconds

    // Monsters killed per second
    const killsPerSecond = 1 / timeToKill;

    // Income per second
    const goldPerSecond = structure.goldReward * killsPerSecond;
    const rubyPerSecond = structure.rubyReward * killsPerSecond;

    return { goldPerSecond, rubyPerSecond };
};

export const getCritChance = (level: number): number => {
    return Math.min(50, 5 + Math.floor(level * 0.5));
};

export const getSwordName = (level: number, transcendence: number = 0): string => {
  const names: Record<number, string> = {
    0: "부러진 나뭇가지",
    1: "녹슨 단검", 2: "철제 단검", 3: "사냥꾼의 단검", 4: "도적의 단검", 5: "부싯돌 단검",
    6: "청동 단검", 7: "독침 단검", 8: "은빛 단검", 9: "불꽃 단검", 10: "마법 단검",
    11: "해적 커틀러스", 12: "쌍날 단검", 13: "톱날 검", 14: "레이피어", 15: "클리버",
    16: "시미터", 17: "사슬 검", 18: "갈고리 검", 19: "룬 검", 20: "크리스탈 검",
    21: "플람버그", 22: "글라디우스", 23: "크리스", 24: "팔카타", 25: "즈웨이핸더",
    26: "해신의 삼지검", 27: "분리검 쌍둥이", 28: "상어이빨 대검", 29: "용린 대검", 30: "성검 엑스칼리버",
    31: "척추뼈 대검", 32: "살아있는 검", 33: "에메랄드 소드", 34: "용암 그레이트소드", 35: "빙결 크리스탈 블레이드",
    36: "번개 카타르", 37: "심연의 촉수검", 38: "영혼 포식자", 39: "드래곤 클레이모어", 40: "⭐ 성검 엑스칼리버 ⭐",
    41: "시간의 톱니검", 42: "부식의 검", 43: "달빛 초승검", 44: "태양신의 검", 45: "세계수의 가지",
    46: "심연의 칼날", 47: "천사의 깃검", 48: "지옥의 마검", 49: "우주의 심연", 50: "⭐ 창세의 신검 ⭐",
    51: "시간의 역설", 52: "무지개 프리즘", 53: "음파 공명검", 54: "중력 붕괴검", 55: "불사조의 날개",
    56: "심판자의 검", 57: "차원문의 열쇠", 58: "세계뱀 요르문간드", 59: "신들의 황혼", 60: "✨ 창조주의 신검 ✨"
  };

  let name = names[level] || `+${level} 검`;

  if (transcendence > 0) {
    return `[${transcendence}★] ${name}`;
  }

  return `+${level} ${name}`;
};

export const getSwordDescription = (level: number): string => {
  const descriptions: Record<number, string> = {
    0: "부러진 나무 조각",
    1: "버려진 창고에서 발견", 2: "기본적인 철 단검", 3: "뼈와 가죽으로 장식", 4: "어둠 속 암살자의 무기", 5: "원시적이지만 날카로움",
    6: "고대 문명의 유물", 7: "치명적인 독이 발린 검", 8: "달빛을 담은 검", 9: "🔥 화염의 정수가 깃든 검", 10: "✨ 마력이 깃든 신비한 검",
    11: "바다 위의 약탈자", 12: "위아래 모두 치명적", 13: "잔인한 상처를 남긴다", 14: "우아한 결투의 검", 15: "도축장의 무기",
    16: "사막의 전사", 17: "예측 불가능한 궤도", 18: "적을 끌어당긴다", 19: "✨ 고대 마법이 각인된 검", 20: "💎 순수한 마정석의 검",
    21: "물결치는 상처를 남긴다", 22: "로마 군단의 검", 23: "동남아의 신비한 검", 24: "이베리아의 전투검", 25: "거인의 양손 대검",
    26: "🌊 바다의 힘을 담은 검", 27: "✨ 하나이자 둘인 검", 28: "잔인한 포식자의 무기", 29: "🐉 드래곤의 비늘로 만든 검", 30: "👑 선택받은 자의 검",
    31: "거인의 척추로 만든 검", 32: "여전히 살아 숨쉬는 무기", 33: "순수한 에메랄드 결정체", 34: "🔥 균열에서 용암이 흐름", 35: "❄️ 영원히 녹지 않는 얼음",
    36: "⚡ 순수한 전격 에너지", 37: "🐙 살아있는 심해 생물", 38: "👻 영혼을 가두는 검", 39: "🐉 드래곤의 뼈와 비늘", 40: "👑 전설의 성스러운 검",
    41: "⚙️ 기어가 돌아가는 기계 검", 42: "🧪 모든 것을 녹이는 산성", 43: "🌙 달의 여신의 축복", 44: "☀️ 태양의 불꽃을 담은 검", 45: "🌿 대자연의 생명력",
    46: "🌑 빛조차 삼키는 어둠", 47: "👼 천상의 축복을 받은 검", 48: "😈 악마의 영혼이 깃든 검", 49: "🌌 은하를 품은 검", 50: "👑 세계를 창조한 신의 검",
    51: "⏳ 시간을 조종하는 검", 52: "🌈 빛을 굴절시키는 검", 53: "🔊 소리로 파괴하는 검", 54: "🌀 중력을 왜곡하는 검", 55: "🔥 재에서 부활하는 검",
    56: "⚖️ 선악을 심판하는 검", 57: "🌀 차원을 가르는 검", 58: "🐍 세계를 감싸는 뱀의 검", 59: "💀 세계의 종말을 부르는 검", 60: "👑 세계를 창조한 신의 무기"
  };

  return descriptions[level] || "강력한 검";
};

// --- SKILLS ---
const SKILL_TEMPLATES = [
    { type: 'METEOR', name: '메테오 스트라이크', desc: '강력한 화염 운석을 떨어뜨립니다.' },
    { type: 'RAGE', name: '버서커의 광기', desc: '공격 속도가 폭발적으로 증가합니다.' },
    { type: 'LIGHTNING', name: '썬더 볼트', desc: '전류를 방출하여 연쇄 피해를 입힙니다.' },
    { type: 'ICE_STORM', name: '빙결 폭풍', desc: '얼음 폭풍으로 광역 피해를 입힙니다.' },
    { type: 'FLAME_WAVE', name: '화염 파동', desc: '불길이 번져나가 범위 피해를 입힙니다.' },
    { type: 'POISON_CLOUD', name: '맹독 구름', desc: '독 안개가 퍼져 강력한 피해를 입힙니다.' },
    { type: 'EARTHQUAKE', name: '대지 분쇄', desc: '땅을 뒤흔들어 충격파를 발생시킵니다.' },
    { type: 'VOID_SLASH', name: '공허 베기', desc: '차원을 가르는 일격으로 거대한 피해를 입힙니다.' },
] as const;

export const generateSkill = (): Skill | undefined => {
    // 스킬 획득 확률 감소 (20%)
    if (Math.random() > 0.2) return undefined;

    const template = SKILL_TEMPLATES[Math.floor(Math.random() * SKILL_TEMPLATES.length)];
    const roll = Math.random();
    let rank: Skill['rank'] = 'D';
    let power = 2.0; // 200% dmg or effect

    // S등급 스킬 확률 감소
    if (roll < 0.01) { rank = 'S'; power = 12.0; }  // 1% (기존 5%)
    else if (roll < 0.06) { rank = 'A'; power = 7.0; }  // 5% (기존 10%)
    else if (roll < 0.2) { rank = 'B'; power = 5.0; }  // 14% (기존 15%)
    else if (roll < 0.5) { rank = 'C'; power = 3.5; }  // 30% (기존 20%)

    return {
        id: generateId(),
        type: template.type,
        name: template.name,
        rank,
        basePower: power,
        cooldown: 5000 + Math.random() * 5000, // 5~10s cooldown
        description: template.desc
    };
};

export const generateBonusStat = (level: number): { grade: Sword['grade'], stat?: BonusStat } => {
    const roll = Math.random();
    let grade: Sword['grade'] = 'NORMAL';
    let stat: BonusStat | undefined = undefined;

    // 등급 확률 극도로 희귀하게 (로또 수준)
    if (roll < 0.002) {  // 0.2% - 500개 중 1개 (로또급!)
        grade = 'LEGENDARY';
        const legendaryOptions = [
            { type: 'BOSS_DMG', value: 30 + Math.floor(Math.random() * 40), label: '보스 피해량' }, // 30-70%
            { type: 'PENETRATION', value: 25 + Math.floor(Math.random() * 35), label: '방어 관통' }, // 25-60%
            { type: 'RUBY_GAIN', value: 50 + Math.floor(Math.random() * 100), label: '루비 획득' }, // 50-150%
        ];
        stat = legendaryOptions[Math.floor(Math.random() * legendaryOptions.length)] as BonusStat;
    } else if (roll < 0.012) {  // 1% (0.002 + 0.01)
        grade = 'EPIC';
        const epicOptions = [
            { type: 'CRIT_DMG', value: 20 + Math.floor(Math.random() * 30), label: '치명타 피해' }, // 20-50%
            { type: 'PENETRATION', value: 15 + Math.floor(Math.random() * 25), label: '방어 관통' }, // 15-40%
            { type: 'CRIT_RATE', value: 5 + Math.floor(Math.random() * 15), label: '치명타 확률' }, // 5-20%
        ];
        stat = epicOptions[Math.floor(Math.random() * epicOptions.length)] as BonusStat;
    } else if (roll < 0.062) {  // 5% (0.012 + 0.05)
        grade = 'RARE';
        const rareOptions = [
            { type: 'GOLD_GAIN', value: 10 + Math.floor(Math.random() * 25), label: '골드 획득' }, // 10-35%
            { type: 'RUBY_GAIN', value: 10 + Math.floor(Math.random() * 20), label: '루비 획득' }, // 10-30%
            { type: 'CRIT_RATE', value: 3 + Math.floor(Math.random() * 10), label: '치명타 확률' }, // 3-13%
        ];
        stat = rareOptions[Math.floor(Math.random() * rareOptions.length)] as BonusStat;
    } else {  // 93.8% - 대부분 NORMAL
        grade = 'NORMAL';
        if (Math.random() < 0.08) {  // NORMAL 중 8%만 옵션
             const normalOptions = [
                 { type: 'ATK_SPD', value: 1 + Math.floor(Math.random() * 5), label: '공격 속도' }, // 1-6%
                 { type: 'GOLD_GAIN', value: 3 + Math.floor(Math.random() * 8), label: '골드 획득' }, // 3-11%
             ];
             stat = normalOptions[Math.floor(Math.random() * normalOptions.length)] as BonusStat;
        }
    }

    return { grade, stat };
};

export const createSword = (level: number): Sword => {
  const { grade, stat } = generateBonusStat(level);
  return {
    id: generateId(),
    level,
    transcendence: 0,
    maxLevelAchieved: level, // 생성 시 현재 레벨이 최고 레벨
    name: getSwordName(level),
    description: getSwordDescription(level),
    attack: getSwordAttack(level, 0, grade), // 기본 공격력 (전투 시 ±10% 랜덤)
    attackSpeed: getSwordAttackSpeed(level),
    critChance: getCritChance(level),
    critDamage: 1.5,
    isLocked: false,
    grade,
    bonusStat: stat,
    skill: generateSkill()
  };
};

export const getSellPrice = (sword: Sword): number => Math.floor(getUpgradeCost(sword.level) * 0.8 * (sword.transcendence + 1));

export const getUpgradeCost = (level: number): number => Math.floor(50 * Math.pow(1.2, level));

export const getSuccessRate = (level: number): number => {
  if (level < 5) return 100;
  if (level < 10) return 90;
  if (level < 20) return 70;
  if (level < 30) return 50;
  if (level < 40) return 35;
  if (level < 50) return 15;
  return 3;
};

export const getDestroyChanceOnFail = (level: number): number => {
    if (level >= 20) return 0.1; 
    return 0;
};

export const attemptEnhance = (sword: Sword, hasProtection: boolean): { success: boolean, destroyed: boolean, protected: boolean, newSword: Sword } => {
  const rate = getSuccessRate(sword.level);
  const roll = Math.random() * 100;

  const createNextSword = (lvl: number, tsc: number) => {
      const s = createSword(lvl);
      s.id = sword.id;
      s.transcendence = tsc;
      s.grade = sword.grade;
      s.bonusStat = sword.bonusStat;
      s.skill = sword.skill;
      s.name = getSwordName(lvl, tsc);
      s.description = getSwordDescription(lvl);
      s.attack = getSwordAttack(lvl, tsc, sword.grade);
      s.attackSpeed = getSwordAttackSpeed(lvl);
      s.critChance = getCritChance(lvl);
      // 최대 레벨 추적: 기존 최대값과 현재 레벨 중 큰 값
      s.maxLevelAchieved = Math.max(sword.maxLevelAchieved || 0, lvl);
      return s;
  };

  if (roll < rate) {
    return {
      success: true, destroyed: false, protected: false,
      newSword: createNextSword(sword.level + 1, sword.transcendence)
    };
  } else {
    let newLevel = sword.level;
    let destroyed = false;
    let protectionUsed = false;

    if (sword.level >= 10) {
        newLevel = Math.max(0, sword.level - 1);
        const destroyChance = getDestroyChanceOnFail(sword.level);
        if (Math.random() < destroyChance) {
            if (hasProtection) {
                destroyed = false;
                protectionUsed = true;
                newLevel = sword.level;
            } else {
                destroyed = true;
            }
        }
    }

    return {
      success: false,
      destroyed,
      protected: protectionUsed,
      newSword: destroyed ? createSword(0) : createNextSword(newLevel, sword.transcendence)
    };
  }
};

export const attemptTranscendence = (sword: Sword): Sword => {
    // 초월 시 레벨 유지! (기존처럼 0으로 리셋하지 않음)
    const s = createSword(sword.level);
    s.id = sword.id;
    s.grade = sword.grade;
    s.bonusStat = sword.bonusStat;
    s.skill = sword.skill;
    s.transcendence = sword.transcendence + 1;
    s.maxLevelAchieved = sword.maxLevelAchieved; // 최대 레벨 기록 유지
    s.name = getSwordName(sword.level, s.transcendence);
    s.attack = getSwordAttack(sword.level, s.transcendence, sword.grade);
    s.attackSpeed = getSwordAttackSpeed(sword.level);
    s.critChance = getCritChance(sword.level);
    return s;
};

// --- ARTIFACTS (Same as before) ---
export const INITIAL_ARTIFACTS: Artifact[] = [
    {
        id: 'art_atk',
        name: "전쟁신의 분노",
        effectType: 'ATK_MULT',
        baseEffect: 10,
        level: 0,
        maxLevel: 100,
        costBase: 100,
        costScale: 1.5,
        description: "모든 무기의 공격력이 증가합니다.",
        icon: "FireIcon"
    },
    {
        id: 'art_gold',
        name: "미다스의 손",
        effectType: 'GOLD_MULT',
        baseEffect: 10,
        level: 0,
        maxLevel: 100,
        costBase: 100,
        costScale: 1.5,
        description: "전투 시 골드 획득량이 증가합니다.",
        icon: "CurrencyDollarIcon"
    },
    {
        id: 'art_crit',
        name: "암살자의 비급",
        effectType: 'CRIT_DMG_ADD',
        baseEffect: 20,
        level: 0,
        maxLevel: 50,
        costBase: 200,
        costScale: 1.6,
        description: "치명타 피해량이 증가합니다.",
        icon: "SparklesIcon"
    }
];

export const getArtifactCost = (artifact: Artifact): number => Math.floor(artifact.costBase * Math.pow(artifact.costScale, artifact.level));
export const getArtifactEffectValue = (artifact: Artifact): number => artifact.level * artifact.baseEffect;

// --- Dungeons & Raid ---
const DUNGEON_NAMES = [
    "시작의 숲", "오래된 폐허", "고블린 부락", "바위 협곡", "지하 묘지",
    "잊혀진 광산", "얼음 수정 동굴", "오염된 늪지", "화산 입구", "용암 심장부",
    "고대 신전", "하늘 정원", "폭풍의 탑", "차원의 틈", "심연의 입구",
    "공허의 바다", "별들의 무덤", "신들의 전쟁터", "혼돈의 중심", "창조의 끝"
];
const COLORS = ["#84cc16", "#78716c", "#10b981", "#06b6d4", "#6366f1", "#8b5cf6", "#d946ef", "#f43f5e", "#f97316", "#ef4444"];
const MONSTER_TYPES: Structure['monsterType'][] = ['SLIME', 'EYE', 'GHOST', 'ELEMENTAL', 'BOSS'];

// REMOVED STATIC URLs -> Will be populated by AI on runtime
const BG_URLS: string[] = [];

export const DUNGEONS: Dungeon[] = DUNGEON_NAMES.map((name, i) => {
    const minLevel = i * 3;

    // Balanced Scaling
    const hpMultiplier = Math.pow(1.5, i);
    const goldMultiplier = Math.pow(1.6, i);

    // 시작의 숲은 특별 구조 (5개 영역)
    const zoneCount = i === 0 ? 5 : 2 + Math.floor(i / 5);
    const defaultSwords = i === 0 ? 3 : 3 + Math.floor(i / 4); // 시작의 숲도 3개부터 시작

    const mType1 = MONSTER_TYPES[i % 4];
    const mType2 = i % 5 === 4 ? 'BOSS' : MONSTER_TYPES[(i + 1) % 4];

    // Use uploaded images (all images now available)
    const dungeonId = i + 1;
    const bgUrl = `/images/dungeon_${dungeonId}.png`;

    // Increased defense scaling for harder endgame
    const baseDef = Math.floor(10 * Math.pow(1.3, i));

    // 시작의 숲은 5개 영역, 각 영역마다 일반→보스 순환
    let structures;
    if (i === 0) {
        // 시작의 숲: 각 영역마다 일반 몬스터 + 보스 (총 10개)
        structures = [
            // Zone 1: 나무의 정령
            { name: "나무의 정령", maxHp: 200, def: 5, goldReward: 50, rubyReward: 0, color: "#84cc16", monsterType: 'SLIME' as const },
            { name: "포레스트 가디언", maxHp: 500, def: 10, goldReward: 150, rubyReward: 1, color: "#84cc16", monsterType: 'BOSS' as const },
            // Zone 2: 덩굴조개
            { name: "덩굴조개", maxHp: 400, def: 10, goldReward: 100, rubyReward: 0, color: "#10b981", monsterType: 'EYE' as const },
            { name: "포도나무 여왕", maxHp: 800, def: 15, goldReward: 250, rubyReward: 2, color: "#10b981", monsterType: 'BOSS' as const },
            // Zone 3: 모스 골렘
            { name: "모스 골렘", maxHp: 800, def: 15, goldReward: 200, rubyReward: 1, color: "#78716c", monsterType: 'ELEMENTAL' as const },
            { name: "고대 모스 골렘", maxHp: 1500, def: 25, goldReward: 400, rubyReward: 3, color: "#78716c", monsterType: 'BOSS' as const },
            // Zone 4: 숲의 늑대
            { name: "숲의 늑대", maxHp: 1500, def: 25, goldReward: 400, rubyReward: 2, color: "#6366f1", monsterType: 'GHOST' as const },
            { name: "크리스탈 늑대", maxHp: 2500, def: 35, goldReward: 600, rubyReward: 4, color: "#6366f1", monsterType: 'BOSS' as const },
            // Zone 5: 숲의 마녀
            { name: "숲의 마녀", maxHp: 3000, def: 40, goldReward: 800, rubyReward: 5, color: "#8b5cf6", monsterType: 'SLIME' as const },
            { name: "고대의 숲의 마녀", maxHp: 5000, def: 60, goldReward: 1500, rubyReward: 10, color: "#8b5cf6", monsterType: 'BOSS' as const }
        ];
    } else {
        structures = [
            {
                name: `${name}의 하수인`,
                maxHp: Math.floor(300 * hpMultiplier),
                def: baseDef,
                goldReward: Math.floor(80 * goldMultiplier),
                rubyReward: 0,
                color: COLORS[i % COLORS.length],
                monsterType: mType1
            },
            {
                name: `${name}의 대장`,
                maxHp: Math.floor(1000 * hpMultiplier),
                def: Math.floor(baseDef * 1.5),
                goldReward: Math.floor(300 * goldMultiplier),
                rubyReward: 1 + Math.floor(i/3),
                color: COLORS[(i + 1) % COLORS.length],
                monsterType: mType2
            }
        ];
    }

    return {
        id: i + 1,
        name: name,
        minLevel: minLevel,
        bgUrl: bgUrl,
        zoneCount: zoneCount,
        defaultSwordsPerZone: defaultSwords,
        structures
    };
});

// Define Raid
export const RAID_DUNGEON: Dungeon = {
    id: RAID_DUNGEON_ID,
    name: "심연의 지배자 [RAID]",
    minLevel: 0,
    bgUrl: "/images/dungeon_999.png",
    zoneCount: 1,
    defaultSwordsPerZone: 30,  // 최대 30개 배치 가능
    structures: [{
        name: "World Eater",
        maxHp: 2000000000,  // 20억 HP (기존 1억에서 20배 증가)
        def: 50000,  // 방어력 10배 증가
        goldReward: 500000,  // 보상 5배 증가
        rubyReward: 2000,  // 보상 4배 증가
        color: "#ef4444",
        monsterType: 'RAID_BOSS'
    }]
};

export const SHOP_ITEMS: ShopItem[] = [
  { id: 'buy_sword_0', name: "수련용 목검", type: 'SWORD', price: 100, currency: 'GOLD', baseLevel: 0, desc: "가장 기초적인 검입니다." },
  { id: 'buy_sword_10', name: "강철의 검 (+10)", type: 'SWORD', price: 100000, currency: 'GOLD', baseLevel: 10, desc: "+10강 상태로 지급됩니다." },
  { id: 'buy_sword_20', name: "미스릴 검 (+20)", type: 'SWORD', price: 500, currency: 'RUBY', baseLevel: 20, desc: "숙련된 용사의 검입니다." },
  { id: 'protection_scroll', name: "파괴 방지 주문서", type: 'CONSUMABLE', price: 100, currency: 'RUBY', desc: "강화 실패 시 무기 파괴를 1회 막아줍니다." },
  { id: 'protection_scroll_100', name: "파괴 방지 주문서 (100개)", type: 'CONSUMABLE', price: 9000, currency: 'RUBY', desc: "파괴 방지 주문서 100개를 한 번에 구매합니다. (10% 할인)" },
  { id: 'up_auto_enhance', name: "자동 강화 가속", type: 'UPGRADE', price: 50, currency: 'RUBY', desc: "자동 강화 딜레이가 10% 감소합니다. (30개 시 최대 속도)", maxLevel: 30 },
  { id: 'up_auto_buy', name: "자동 구매 가속", type: 'UPGRADE', price: 50, currency: 'RUBY', desc: "자동 구매 딜레이가 10% 감소합니다. (30개 시 최대 속도)", maxLevel: 30 },
  { id: 'up_parallel_enhance', name: "병렬 강화 슬롯 확장", type: 'UPGRADE', price: 1000, currency: 'RUBY', desc: "동시 강화 가능 개수를 늘립니다. (Max 3)", maxLevel: 2 },
];

// === MISSION SYSTEM ===

import { Mission, PlayerStats, MissionProgress } from '../types';

// 초기 통계 생성
export const createInitialStats = (): PlayerStats => ({
  enhanceCount: 0,
  enhanceSuccess: 0,
  maxLevelEverAchieved: 0,
  monsterKills: 0,
  bossKills: 0,
  totalGoldEarned: 0,
  totalRubyEarned: 0,
  totalSwordsCollected: 0,
  shopPurchases: 0,
  exchangeUses: 0,
  totalPlayTime: 0,
  sessionStartTime: Date.now(),
  lastDailyReset: Date.now(),
  lastWeeklyReset: Date.now()
});

// 미션 진행률 계산
export const getMissionProgress = (mission: Mission, stats: PlayerStats): number => {
  switch (mission.conditionType) {
    case 'ENHANCE_COUNT':
      return stats.enhanceCount;
    case 'ENHANCE_SUCCESS':
      return stats.enhanceSuccess;
    case 'ENHANCE_REACH_LEVEL':
      return stats.maxLevelEverAchieved;
    case 'MONSTER_KILL':
      return stats.monsterKills;
    case 'BOSS_KILL':
      return stats.bossKills;
    case 'GOLD_EARNED':
      return stats.totalGoldEarned;
    case 'RUBY_EARNED':
      return stats.totalRubyEarned;
    case 'SWORD_COLLECT':
      return stats.totalSwordsCollected;
    case 'SHOP_BUY':
      return stats.shopPurchases;
    case 'EXCHANGE_USE':
      return stats.exchangeUses;
    default:
      return 0;
  }
};

// 미션 완료 여부 확인
export const isMissionCompleted = (mission: Mission, stats: PlayerStats): boolean => {
  return getMissionProgress(mission, stats) >= mission.targetValue;
};

// 일일 리셋 필요 여부
export const needsDailyReset = (lastReset: number): boolean => {
  const now = new Date();
  const last = new Date(lastReset);
  return now.getDate() !== last.getDate() ||
         now.getMonth() !== last.getMonth() ||
         now.getFullYear() !== last.getFullYear();
};

// 주간 리셋 필요 여부 (월요일 기준)
export const needsWeeklyReset = (lastReset: number): boolean => {
  const now = new Date();
  const last = new Date(lastReset);
  const daysSince = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
  // 월요일 기준 리셋 (0: 일요일, 1: 월요일)
  return daysSince >= 7 || (now.getDay() === 1 && last.getDay() !== 1);
};

// 미션 진행 상황 리셋
export const resetMissionProgress = (
  progress: MissionProgress[],
  missions: Mission[],
  type: 'DAILY' | 'WEEKLY'
): MissionProgress[] => {
  return progress.map(p => {
    const mission = missions.find(m => m.id === p.missionId);
    if (mission?.type === type) {
      return {
        missionId: p.missionId,
        currentValue: 0,
        isCompleted: false,
        isRewarded: false
      };
    }
    return p;
  });
};

// 미션 템플릿 정의
export const MISSION_TEMPLATES: Mission[] = [
  // === 일일 미션 ===
  {
    id: 'daily_enhance_10',
    type: 'DAILY',
    category: 'ENHANCE',
    name: '검 강화 10회',
    description: '검을 10번 강화하세요',
    conditionType: 'ENHANCE_COUNT',
    targetValue: 10,
    reward: { gold: 5000, protectionScrolls: 1 }
  },
  {
    id: 'daily_enhance_success_5',
    type: 'DAILY',
    category: 'ENHANCE',
    name: '강화 성공 5회',
    description: '강화에 5번 성공하세요',
    conditionType: 'ENHANCE_SUCCESS',
    targetValue: 5,
    reward: { gold: 8000, ruby: 1 }
  },
  {
    id: 'daily_monster_50',
    type: 'DAILY',
    category: 'COMBAT',
    name: '몬스터 처치 50마리',
    description: '몬스터를 50마리 처치하세요',
    conditionType: 'MONSTER_KILL',
    targetValue: 50,
    reward: { gold: 10000 }
  },
  {
    id: 'daily_boss_3',
    type: 'DAILY',
    category: 'COMBAT',
    name: '보스 처치 3회',
    description: '보스를 3번 처치하세요',
    conditionType: 'BOSS_KILL',
    targetValue: 3,
    reward: { gold: 15000, ruby: 2 }
  },
  {
    id: 'daily_gold_100k',
    type: 'DAILY',
    category: 'COMBAT',
    name: '골드 10만 획득',
    description: '전투로 골드 100,000을 획득하세요',
    conditionType: 'GOLD_EARNED',
    targetValue: 100000,
    reward: { ruby: 3 }
  },
  {
    id: 'daily_shop_5',
    type: 'DAILY',
    category: 'SHOP',
    name: '상점 이용 5회',
    description: '상점에서 아이템을 5번 구매하세요',
    conditionType: 'SHOP_BUY',
    targetValue: 5,
    reward: { gold: 5000 }
  },

  // === 주간 미션 ===
  {
    id: 'weekly_enhance_100',
    type: 'WEEKLY',
    category: 'ENHANCE',
    name: '검 강화 100회',
    description: '이번 주에 검을 100번 강화하세요',
    conditionType: 'ENHANCE_COUNT',
    targetValue: 100,
    reward: { gold: 50000, ruby: 10, protectionScrolls: 5 }
  },
  {
    id: 'weekly_monster_500',
    type: 'WEEKLY',
    category: 'COMBAT',
    name: '몬스터 처치 500마리',
    description: '이번 주에 몬스터를 500마리 처치하세요',
    conditionType: 'MONSTER_KILL',
    targetValue: 500,
    reward: { gold: 100000, ruby: 15 }
  },
  {
    id: 'weekly_gold_1m',
    type: 'WEEKLY',
    category: 'COMBAT',
    name: '골드 100만 획득',
    description: '이번 주에 골드 1,000,000을 획득하세요',
    conditionType: 'GOLD_EARNED',
    targetValue: 1000000,
    reward: { ruby: 20, protectionScrolls: 3 }
  },

  // === 영구 업적 ===
  {
    id: 'achieve_level_30',
    type: 'ACHIEVEMENT',
    category: 'ENHANCE',
    name: '+30 검 제작',
    description: '검을 +30까지 강화하세요',
    conditionType: 'ENHANCE_REACH_LEVEL',
    targetValue: 30,
    reward: { ruby: 50, protectionScrolls: 10 }
  },
  {
    id: 'achieve_level_50',
    type: 'ACHIEVEMENT',
    category: 'ENHANCE',
    name: '+50 검 제작',
    description: '검을 +50까지 강화하세요',
    conditionType: 'ENHANCE_REACH_LEVEL',
    targetValue: 50,
    reward: { ruby: 200, protectionScrolls: 30 }
  },
  {
    id: 'achieve_level_60',
    type: 'ACHIEVEMENT',
    category: 'ENHANCE',
    name: '최고 레벨 달성',
    description: '검을 +60(MAX)까지 강화하세요',
    conditionType: 'ENHANCE_REACH_LEVEL',
    targetValue: 60,
    reward: { ruby: 500, protectionScrolls: 100 }
  },
  {
    id: 'achieve_monster_1000',
    type: 'ACHIEVEMENT',
    category: 'COMBAT',
    name: '몬스터 학살자',
    description: '몬스터를 1000마리 처치하세요',
    conditionType: 'MONSTER_KILL',
    targetValue: 1000,
    reward: { ruby: 100 }
  },
  {
    id: 'achieve_boss_100',
    type: 'ACHIEVEMENT',
    category: 'COMBAT',
    name: '보스 헌터',
    description: '보스를 100번 처치하세요',
    conditionType: 'BOSS_KILL',
    targetValue: 100,
    reward: { ruby: 150, protectionScrolls: 20 }
  },
  {
    id: 'achieve_collect_100',
    type: 'ACHIEVEMENT',
    category: 'COLLECT',
    name: '검 수집가',
    description: '검을 총 100개 획득하세요',
    conditionType: 'SWORD_COLLECT',
    targetValue: 100,
    reward: { ruby: 50 }
  }
];

/**
 * Initialize mission progress for all mission templates
 */
export const initializeMissionProgress = (): MissionProgress[] => {
  return MISSION_TEMPLATES.map(mission => ({
    missionId: mission.id,
    currentValue: 0,
    isCompleted: false,
    isRewarded: false
  }));
};