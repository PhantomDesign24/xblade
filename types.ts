
export interface BonusStat {
  type: 'GOLD_GAIN' | 'BOSS_DMG' | 'CRIT_DMG' | 'ATK_SPD' | 'RUBY_GAIN' | 'PENETRATION' | 'CRIT_RATE';
  value: number; // percentage
  label: string;
}

export interface Skill {
    id: string;
    type: 'METEOR' | 'RAGE' | 'LIGHTNING' | 'ICE_STORM' | 'FLAME_WAVE' | 'POISON_CLOUD' | 'EARTHQUAKE' | 'VOID_SLASH';
    name: string;
    rank: 'D' | 'C' | 'B' | 'A' | 'S';
    basePower: number; // Damage multiplier or effect value
    cooldown: number; // in ms
    description: string;
}

export interface Sword {
  id: string; // Unique Instance ID (UUID)
  level: number;
  transcendence: number; // Stars (0 = normal)
  maxLevelAchieved?: number; // 이 검이 역사상 도달했던 최고 레벨
  name: string;
  description?: string; // 검 설명
  attack: number; // 기본 공격력 (전투 시 ±10% 랜덤 적용)
  attackSpeed: number; // ms per attack
  critChance: number; // percentage 0-100
  critDamage: number; // multiplier (e.g. 1.5)
  isLocked: boolean;

  grade: 'NORMAL' | 'RARE' | 'EPIC' | 'LEGENDARY';
  bonusStat?: BonusStat;
  skill?: Skill;
}

export interface Artifact {
  id: string;
  name: string;
  effectType: 'ATK_MULT' | 'GOLD_MULT' | 'CRIT_DMG_ADD';
  baseEffect: number; // e.g. 10 (%)
  level: number;
  maxLevel: number;
  costBase: number;
  costScale: number;
  description: string;
  icon: string; // Heroicon name or identifier
}

export interface PlayerState {
  username: string; // New
  isAdmin: boolean; // New
  gold: number;
  ruby: number;
  protectionScrolls: number;
  artifacts: Artifact[];
  unlockedSlots: Record<string, number>; // Key: "dungeonId_zoneIndex", Value: count
  maxConcurrentSlots: number; // Max number of parallel enhances allowed (purchased)
  stats: PlayerStats; // Mission system statistics
  missionProgress: MissionProgress[]; // Mission progress tracking
  earnedBadges: string[]; // 획득한 칭호 ID 배열
  selectedBadge: string | null; // 장착 중인 칭호 ID
  profileImage: string | null; // 프로필 이미지 URL
}

export interface Structure {
  name: string;
  maxHp: number;
  def: number;
  goldReward: number;
  rubyReward: number;
  color: string;
  monsterType: 'SLIME' | 'EYE' | 'GHOST' | 'ELEMENTAL' | 'BOSS' | 'RAID_BOSS';
}

export interface Dungeon {
  id: number;
  name: string;
  minLevel: number;
  structures: Structure[]; 
  bgUrl: string; // Changed from bgTheme to bgUrl for real images
  zoneCount: number; 
  defaultSwordsPerZone: number; // Renamed from maxSwordsPerZone to imply it's expandable
}

export interface FloatingText {
  id: string;
  text: string;
  x: number; // % position in zone
  y: number; // % position in zone
  type: 'NORMAL' | 'CRIT' | 'MISS' | 'SKILL';
  timestamp: number;
}

// Tracks the LIVE state of a monster in a specific zone
export interface ZoneState {
  dungeonId: number;
  zoneIndex: number;
  currentHp: number;
  maxHp: number;
  monsterName: string;
  monsterColor: string;
  monsterType: string;
  structureIndex: number; 
  lastHitTime?: number; // Visual feedback for taking damage
  floatingTexts: FloatingText[];
  raidTimeLeft?: number; // Only for Raid
}

// Tracks which sword is where
export interface Deployment {
  id: string;
  dungeonId: number;
  zoneIndex: number;
  swordId: string;
  lastAttackTime: number;
  lastSkillTime: number; // Track individual skill cooldowns
}

export interface ShopItem {
  id: string;
  name: string;
  type: 'SWORD' | 'UPGRADE' | 'CONSUMABLE';
  price: number;
  currency: 'GOLD' | 'RUBY';
  baseLevel?: number;
  maxLevel?: number; // Cap for upgrades
  desc: string;
}

export interface AutoSettings {
  isAutoBuying: boolean;
  targetBuyId: string | null;
  enhanceSpeed: number;
  buySpeed: number;
  enhanceSpeedLevel: number;
  buySpeedLevel: number;
  concurrentEnhanceLevel: number; // Current active setting (user chosen)

  // Advanced Auto Enhance Settings
  autoEnhanceEnabled: boolean;
  autoMinLevel: number; // Only enhance swords at or above this level
  autoTargetLevel: number; // Stop at this level
  includeGrades: ('NORMAL' | 'RARE' | 'EPIC' | 'LEGENDARY')[]; // Only enhance these grades (OR condition)
  includeSkilled: 'ALL' | 'SKILLED_ONLY' | 'NO_SKILL'; // Skill filter
  useProtectionScrolls: boolean; // Use scrolls if available
  stopWhenScrollsOut: boolean; // Stop auto enhance when protection scrolls run out

  // Sell filter preset
  savedSellFilter: {
    minLevel: number;
    maxLevel: number;
    grades: ('NORMAL' | 'RARE' | 'EPIC' | 'LEGENDARY')[];
    skillFilter: 'ALL' | 'SKILLED_ONLY' | 'NO_SKILL';
  } | null;

  activeTargetLevel: number | null; // For Single Sword Target Enhance in Forge (Manual Overlay)
}

export interface SessionStats {
    goldGained: number;
    rubyGained: number;
    itemsFound: number;
    startTime: number;
}

export interface Announcement {
    id: string;
    type: 'ACTION' | 'NOTICE' | 'GUIDE' | 'ENHANCE';
    message: string;
    timestamp: number;
    from?: string; // username for ACTION/ENHANCE type
}

export const MAX_LEVEL = 60;
export const INVENTORY_SLOTS = 50;
export const MAX_ITEM_CAP = 1000;
export const RAID_DUNGEON_ID = 999;
export const MAX_SLOTS_PER_ZONE = 30;

// Mission System Types
export type MissionType = 'DAILY' | 'WEEKLY' | 'ACHIEVEMENT';
export type MissionCategory = 'ENHANCE' | 'COMBAT' | 'COLLECT' | 'SHOP';
export type MissionConditionType =
  | 'ENHANCE_COUNT'           // 강화 시도 횟수
  | 'ENHANCE_SUCCESS'         // 강화 성공 횟수
  | 'ENHANCE_REACH_LEVEL'     // 특정 레벨 달성
  | 'MONSTER_KILL'            // 몬스터 처치
  | 'BOSS_KILL'               // 보스 처치
  | 'GOLD_EARNED'             // 골드 획득
  | 'RUBY_EARNED'             // 루비 획득
  | 'SWORD_COLLECT'           // 검 보유 수
  | 'SHOP_BUY'                // 상점 구매
  | 'EXCHANGE_USE';           // 교환소 이용

export interface MissionReward {
  gold?: number;
  ruby?: number;
  protectionScrolls?: number;
}

export interface Mission {
  id: string;
  type: MissionType;
  category: MissionCategory;
  name: string;
  description: string;
  conditionType: MissionConditionType;
  targetValue: number;
  reward: MissionReward;
}

export interface MissionProgress {
  missionId: string;
  currentValue: number;
  isCompleted: boolean;
  isRewarded: boolean;
  completedAt?: number;
}

export interface PlayerStats {
  // 강화 관련
  enhanceCount: number;
  enhanceSuccess: number;
  maxLevelEverAchieved: number;

  // 전투 관련
  monsterKills: number;
  bossKills: number;
  totalGoldEarned: number;
  totalRubyEarned: number;

  // 수집 관련
  totalSwordsCollected: number;

  // 상점 관련
  shopPurchases: number;
  exchangeUses: number;

  // 플레이 시간
  totalPlayTime: number; // 총 접속 시간 (초 단위)
  sessionStartTime: number; // 현재 세션 시작 시간

  // 리셋 추적
  lastDailyReset: number;
  lastWeeklyReset: number;
}

// 칭호 시스템
export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  category: 'LEVEL' | 'MONSTER' | 'BOSS' | 'GOLD' | 'RUBY' | 'COLLECTOR' | 'RAID' | 'ENHANCE' | 'PLAYTIME' | 'SPECIAL';
  requirement: {
    stat: keyof PlayerStats | 'hasLevelSword'; // 통계 또는 특수 조건
    value: number;
    operator?: '>=' | '>' | '==' | '%'; // 기본 >=
  };
}