import React, { useState, useMemo, useCallback, memo } from 'react';
import { Sword, AutoSettings, INVENTORY_SLOTS, MAX_ITEM_CAP, Deployment, MAX_LEVEL, PlayerState } from '../types';
import ThreeDSword from './ThreeDSword';
import * as GameLogic from '../services/gameLogic';
import {
    BoltIcon, RectangleStackIcon,
    LockClosedIcon, LockOpenIcon, TrashIcon,
    FireIcon, ClockIcon, StarIcon, ShieldCheckIcon,
    ArrowLeftIcon, XMarkIcon, SparklesIcon, TrophyIcon, ShieldExclamationIcon, HomeIcon,
    BanknotesIcon, Cog6ToothIcon, CheckIcon, ShoppingCartIcon, MapIcon, WrenchIcon,
    PlayIcon, StopIcon, CurrencyDollarIcon
} from '@heroicons/react/24/solid';

interface InventoryViewProps {
  swords: Sword[];
  deployments: Deployment[];
  player: PlayerState;
  autoSettings: AutoSettings;
  currentEnhancingIds: string[];
  activeSwordId: string; // 대장간에서 선택된 검
  onUpdateAutoSettings: (settings: Partial<AutoSettings>) => void;
  onDeploy: (sword: Sword) => void;
  onToggleLock: (swordId: string) => void;
  onSell: (sword: Sword) => void;
  onTranscend: (sword: Sword) => void;
  onSelectSword: (sword: Sword) => void;
  onRecallAndEnhance: (swordId: string) => void; // New prop
  isDeployMode?: boolean;
  onClose: () => void;
}

type FilterType = 'ALL' | 'LEGENDARY' | 'EPIC' | 'RARE' | 'SKILL' | 'BOSS_DMG' | 'GOLD_GAIN' | 'CRIT_DMG';

// Pure functions moved outside component for better performance
const getGradeColor = (grade: Sword['grade']) => {
    switch(grade) {
        case 'LEGENDARY': return 'bg-red-500/20 border-red-500 text-red-400';
        case 'EPIC': return 'bg-purple-500/20 border-purple-500 text-purple-400';
        case 'RARE': return 'bg-blue-500/20 border-blue-500 text-blue-400';
        default: return 'bg-slate-800 border-white/10 text-slate-300';
    }
};

const getGradeBorder = (grade: Sword['grade']) => {
  switch(grade) {
      case 'LEGENDARY': return 'border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.3)]';
      case 'EPIC': return 'border-purple-500/50 shadow-[0_0_10px_rgba(168,85,247,0.3)]';
      case 'RARE': return 'border-blue-500/50';
      default: return 'border-white/10';
  }
};

// 강화 중 애니메이션 효과 컴포넌트 - 펄스 링
const EnhancingEffects = memo(({ isEnhancing }: { isEnhancing: boolean }) => {
    return (
        <div className={`transition-opacity duration-300 ${isEnhancing ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            {/* 테두리 글로우 */}
            <div className="absolute inset-0 rounded-xl pointer-events-none z-0">
                <div className="absolute inset-0 border-2 border-emerald-400/40 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.4)]"></div>
            </div>

            {/* 펄스 링 - 중앙에서 퍼져나가는 파동 */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-visible rounded-xl flex items-center justify-center">
                <style>{`
                    @keyframes pulse-ring {
                        0% {
                            transform: scale(0.5);
                            opacity: 0;
                        }
                        10% {
                            opacity: 0.6;
                        }
                        80% {
                            opacity: 0.3;
                        }
                        100% {
                            transform: scale(1.8);
                            opacity: 0;
                        }
                    }
                `}</style>

                {/* 여러 링이 순차적으로 퍼져나감 */}
                {[0, 1, 2].map((i) => (
                    <div
                        key={i}
                        className="absolute w-full h-full"
                        style={{
                            animation: `pulse-ring 2s ease-out ${i * 0.6}s infinite`,
                            willChange: 'transform, opacity'
                        }}
                    >
                        <div
                            className="absolute inset-0 rounded-xl border-2 border-emerald-400"
                            style={{
                                boxShadow: '0 0 10px rgba(16,185,129,0.6), inset 0 0 10px rgba(16,185,129,0.3)'
                            }}
                        ></div>
                    </div>
                ))}

                {/* 중앙 빛나는 점 */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-emerald-400 rounded-full animate-pulse"
                     style={{
                         boxShadow: '0 0 12px rgba(16,185,129,0.8), 0 0 20px rgba(16,185,129,0.5)',
                         willChange: 'opacity'
                     }}>
                </div>
            </div>

            {/* 외부 글로우 */}
            <div className="absolute inset-0 shadow-[0_0_25px_rgba(34,197,94,0.4)] rounded-xl pointer-events-none z-0"></div>
        </div>
    );
});

// 강화중 오버레이 배너 컴포넌트 - 항상 DOM에 유지하고 opacity로만 제어
const EnhancingBanner = memo(({ isEnhancing }: { isEnhancing: boolean }) => {
    return (
        <div className={`absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 pointer-events-none transition-opacity duration-300 ${isEnhancing ? 'opacity-100' : 'opacity-0'}`}>
            <div className="relative bg-black/80 py-1.5 px-3 sm:py-1 sm:px-2 mx-2 backdrop-blur-sm overflow-hidden">
                {/* 사선 패턴 배경 */}
                <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(255,255,255,0.3) 4px, rgba(255,255,255,0.3) 8px)'
                }}></div>
                {/* 텍스트 */}
                <div className="relative flex items-center justify-center gap-1">
                    <WrenchIcon className="w-4 h-4 sm:w-3 sm:h-3 text-white animate-spin" style={{ animationDuration: '2s', willChange: 'transform' }}/>
                    <span className="text-white font-bold text-sm sm:text-xs tracking-wider">강화중</span>
                </div>
            </div>
        </div>
    );
});

const InventoryView = memo(({ swords, deployments, player, autoSettings, currentEnhancingIds, activeSwordId, onUpdateAutoSettings, onToggleLock, onSell, onTranscend, onSelectSword, onRecallAndEnhance, isDeployMode, onDeploy, onClose }: InventoryViewProps) => {
  const [selectedSwordId, setSelectedSwordId] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>('ALL');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [showDeployed, setShowDeployed] = useState(false);
  const [showBulkSell, setShowBulkSell] = useState(false);
  const [sellMinLevel, setSellMinLevel] = useState(1);
  const [sellMaxLevel, setSellMaxLevel] = useState(15);
  const [sellGrades, setSellGrades] = useState<Set<string>>(new Set(['NORMAL']));
  const [sellSkillRanks, setSellSkillRanks] = useState<Set<string>>(new Set(['NONE', 'D', 'C']));
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [showFilterPanel, setShowFilterPanel] = useState(true);

  // Filter Logic
  const filteredSwords = useMemo(() => {
      return swords.filter(s => {
          // 강화 중인 검은 항상 표시 (배치 여부 무시)
          const isEnhancing = currentEnhancingIds.includes(s.id);

          // Logic for deployed items
          const isDeployed = deployments.some(d => d.swordId === s.id);
          if (isDeployed && !showDeployed && !isEnhancing) return false;

          if (filter === 'ALL') return true;
          if (filter === 'SKILL') return !!s.skill;
          if (filter === 'BOSS_DMG') return s.bonusStat?.type === 'BOSS_DMG';
          if (filter === 'GOLD_GAIN') return s.bonusStat?.type === 'GOLD_GAIN';
          if (filter === 'CRIT_DMG') return s.bonusStat?.type === 'CRIT_DMG';
          return s.grade === filter;
      });
  }, [swords, filter, deployments, showDeployed, currentEnhancingIds]);

  // Group Logic
  const groupedInventory = useMemo(() => {
      return filteredSwords.reduce((acc, sword) => {
        const skillRank = sword.skill ? sword.skill.rank : 'NONE';
        const bonusType = sword.bonusStat ? sword.bonusStat.type : 'NONE';
        const isEnhancing = currentEnhancingIds.includes(sword.id);
        // 강화 중인 검은 별도 키로 분리 (움직임 방지)
        const key = isEnhancing
            ? `ENHANCING_${sword.id}`
            : `L${sword.level}_T${sword.transcendence}_G${sword.grade}_B${bonusType}_S${skillRank}`;

        if (!acc[key]) acc[key] = [];
        acc[key].push(sword);
        return acc;
      }, {} as Record<string, Sword[]>);
  }, [filteredSwords, currentEnhancingIds]);

  // Sort Keys - 강화 중인 검을 맨 위로! (레벨 우선 정렬)
  const sortedKeys = useMemo(() => {
      return Object.keys(groupedInventory).sort((a, b) => {
          const groupA = groupedInventory[a];
          const groupB = groupedInventory[b];

          // Check if ANY sword in the group is being enhanced
          const isAutoEnhancingA = groupA.some(s => currentEnhancingIds.includes(s.id));
          const isAutoEnhancingB = groupB.some(s => currentEnhancingIds.includes(s.id));

          // 강화 중인 검이 항상 맨 위로!
          if (isAutoEnhancingA !== isAutoEnhancingB) {
              return isAutoEnhancingA ? -1 : 1;  // A가 강화중이면 A를 앞으로
          }

          const swordA = groupA[0];
          const swordB = groupB[0];

          // 레벨 우선 정렬 (높은 레벨이 위로)
          if (swordB.level !== swordA.level) return swordB.level - swordA.level;

          // 같은 레벨이면 초월 순
          if (swordB.transcendence !== swordA.transcendence) return swordB.transcendence - swordA.transcendence;

          // 스킬 순
          const getSkillScore = (s?: { rank: string }) => {
              if (!s) return 0;
              const ranks = { 'S': 5, 'A': 4, 'B': 3, 'C': 2, 'D': 1 };
              return ranks[s.rank as keyof typeof ranks] || 0;
          };
          const skillA = getSkillScore(swordA.skill);
          const skillB = getSkillScore(swordB.skill);
          if (skillB !== skillA) return skillB - skillA;

          // 등급 순
          const gradeScore = (g: string) => {
              if (g === 'LEGENDARY') return 4;
              if (g === 'EPIC') return 3;
              if (g === 'RARE') return 2;
              return 1;
          };
          if (gradeScore(swordB.grade) !== gradeScore(swordA.grade)) {
              return gradeScore(swordB.grade) - gradeScore(swordA.grade);
          }

          // 모든 속성이 같으면 ID로 안정 정렬 (위치 고정)
          return swordA.id.localeCompare(swordB.id);
      });
  }, [groupedInventory, currentEnhancingIds]);

  // Count actually used slots (undeployed items)
  const usedSlots = new Set(filteredSwords.map(s => `L${s.level}_T${s.transcendence}_G${s.grade}_B${s.bonusStat?.type}_S${s.skill?.rank}`)).size;
  const selectedSword = selectedSwordId ? swords.find(s => s.id === selectedSwordId) : null;
  const isSelectedDeployed = selectedSword ? deployments.some(d => d.swordId === selectedSword.id) : false;

  const filters: {key: FilterType, label: string, icon?: React.ReactNode}[] = [
      { key: 'ALL', label: '전체' },
      { key: 'LEGENDARY', label: '전설' },
      { key: 'EPIC', label: '에픽' },
      { key: 'RARE', label: '레어' },
      { key: 'SKILL', label: '스킬', icon: <SparklesIcon className="w-3 h-3 text-indigo-400"/> },
      { key: 'BOSS_DMG', label: '보스공격', icon: <FireIcon className="w-3 h-3 text-red-400"/> },
      { key: 'GOLD_GAIN', label: '골드획득', icon: <BanknotesIcon className="w-3 h-3 text-yellow-400"/> },
      { key: 'CRIT_DMG', label: '치명타', icon: <ShieldExclamationIcon className="w-3 h-3 text-purple-400"/> },
  ];

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-slate-950 overflow-hidden relative">
        {/* --- LEFT: GRID --- */}
        <div className="flex-1 flex flex-col overflow-hidden border-r border-white/10 relative">
            {/* Header */}
            <div className="bg-slate-900 border-b border-white/10 shadow-lg z-10 flex-shrink-0">
                {/* Top Bar */}
                <div className="p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <button onClick={onClose} className="p-1.5 rounded-full hover:bg-white/10 active:scale-95 transition-all">
                            <ArrowLeftIcon className="w-5 h-5 text-white"/>
                        </button>
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            <RectangleStackIcon className="w-5 h-5 text-blue-500"/>
                            {isDeployMode ? '무기 배치' : '인벤토리'}
                        </h2>
                    </div>

                    {/* Quick Controls */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => onUpdateAutoSettings({ autoEnhanceEnabled: !autoSettings.autoEnhanceEnabled })}
                            className={`flex items-center justify-center w-8 h-8 rounded-full border transition-all ${
                                autoSettings.autoEnhanceEnabled
                                ? 'bg-green-500 text-white border-green-400 shadow-[0_0_10px_rgba(34,197,94,0.5)]'
                                : 'bg-slate-800 text-slate-500 border-slate-600'
                            }`}
                            title="자동 강화 켜기/끄기"
                        >
                            {autoSettings.autoEnhanceEnabled ? <PlayIcon className="w-4 h-4"/> : <StopIcon className="w-4 h-4"/>}
                        </button>
                        <button
                            onClick={() => setShowBulkSell(true)}
                            className="flex items-center justify-center px-3 h-8 rounded-full border bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 text-white border-yellow-500/50 text-xs font-bold shadow-lg"
                            title="대량 판매"
                        >
                            <CurrencyDollarIcon className="w-4 h-4 mr-1"/>
                            판매
                        </button>
                        <button
                            onClick={() => setIsSettingsOpen(true)}
                            className="flex items-center justify-center w-8 h-8 rounded-full border bg-slate-800 text-slate-400 border-slate-600"
                            title="설정"
                        >
                            <Cog6ToothIcon className="w-5 h-5"/>
                        </button>
                    </div>
                </div>

                {/* Filters & Stats */}
                <div className="px-3 pb-3 flex flex-col gap-2">
                    {/* Filter Tabs */}
                    <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
                        {filters.map(f => (
                            <button
                                key={f.key}
                                onClick={() => setFilter(f.key)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border whitespace-nowrap flex items-center gap-1 flex-shrink-0
                                    ${filter === f.key
                                        ? 'bg-blue-600 text-white border-blue-500'
                                        : 'bg-slate-800/50 text-slate-400 border-slate-700'
                                    }
                                `}
                            >
                                {f.icon}
                                <span className="hidden sm:inline">{f.label}</span>
                                <span className="sm:hidden">{f.label.substring(0, 2)}</span>
                            </button>
                        ))}
                    </div>

                    {/* Compact Stats */}
                    <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-3">
                            <span className="text-slate-500">보관 <span className="text-white font-bold">{filteredSwords.length}</span></span>
                            <span className="text-slate-500">슬롯 <span className="text-white font-bold">{usedSlots}/{INVENTORY_SLOTS}</span></span>
                            <div className="flex items-center gap-1 bg-blue-500/10 px-2 py-1 rounded border border-blue-500/30">
                                <ShieldCheckIcon className="w-3 h-3 text-blue-400"/>
                                <span className="text-[10px] text-slate-400">파괴방지:</span>
                                <span className="font-bold text-blue-300">{player.protectionScrolls || 0}</span>
                            </div>
                        </div>
                        <button
                            onClick={() => setShowDeployed(!showDeployed)}
                            className={`px-2 py-1 rounded text-xs font-bold transition-all flex items-center gap-1
                                ${showDeployed ? 'text-blue-400' : 'text-slate-500'}
                            `}
                        >
                            <MapIcon className="w-3 h-3"/>
                            배치{showDeployed ? '숨김' : '표시'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Grid Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] scrollbar-hide">
                {filteredSwords.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center">
                        <RectangleStackIcon className="w-12 h-12 mb-2 opacity-20"/>
                        <p>보관 중인 아이템이 없습니다.</p>
                        <p className="text-xs text-slate-600 mt-1">{showDeployed ? "" : "(배치된 장비는 숨겨져 있습니다)"}</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-2 pb-32 md:pb-20">
                        {sortedKeys.map(key => {
                            const group = groupedInventory[key];
                            const rep = group[0]; 
                            const level = rep.level;
                            const count = group.length;
                            const isSelected = selectedSword?.id === rep.id;

                            // Check deployed status for this representative item (approximate for group)
                            const isRepDeployed = deployments.some(d => d.swordId === rep.id);

                            // Check if this sword is actually being enhanced (use tracking array)
                            const isBeingAutoEnhanced = currentEnhancingIds.includes(rep.id);

                            // 강화 중인 검은 ID 기반 key 사용 (리마운트 방지), 아니면 그룹 key 사용
                            const itemKey = isBeingAutoEnhanced ? `enhancing-${rep.id}` : key;

                            return (
                                <div key={itemKey} className="relative group/item">
                                    <button 
                                        onClick={() => setSelectedSwordId(rep.id)}
                                        className={`w-full aspect-square rounded-xl border-2 relative overflow-hidden transition-all active:scale-95 bg-slate-900 hover:bg-slate-800
                                            ${isSelected ? 'border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.4)]' : getGradeBorder(rep.grade)}
                                        `}
                                    >
                                        {/* Level Badge with Animation - pulse 제거하고 scale만 유지 */}
                                        <div className={`absolute top-1 left-1 bg-black/80 px-2 py-1 rounded text-xs sm:text-[10px] text-white font-mono font-bold flex flex-col gap-0.5 transition-all duration-300 z-20 ${isBeingAutoEnhanced ? 'scale-110' : ''}`}>
                                            <div className="flex gap-1 items-center">
                                                <span className="transition-all duration-500">{level < 10 ? `+${level}` : level}</span>
                                                {rep.transcendence > 0 && <span className="text-yellow-400 text-[10px] sm:text-[8px]">★{rep.transcendence}</span>}
                                            </div>
                                            {rep.maxLevelAchieved && rep.maxLevelAchieved > rep.level && (
                                                <span className="text-[9px] sm:text-[8px] text-red-400 opacity-70">최고:{rep.maxLevelAchieved}</span>
                                            )}
                                        </div>

                                        {/* Count Badge */}
                                        <div className="absolute bottom-1 right-1 bg-slate-700/90 px-2 py-0.5 rounded text-xs sm:text-[10px] text-white font-mono border border-white/10 z-20">
                                            x{count}
                                        </div>

                                        {/* Bottom Status Badge */}
                                        {!isBeingAutoEnhanced && isRepDeployed && (
                                            <div className="absolute bottom-1 left-1 bg-blue-600/90 px-2 py-0.5 rounded text-[10px] sm:text-[8px] text-white font-bold border border-blue-400 flex items-center gap-1 z-20">
                                                <MapIcon className="w-3 h-3 sm:w-2 sm:h-2"/> <span className="hidden xs:inline">배치</span>
                                            </div>
                                        )}

                                        {/* Skill/Grade/Bonus Indicators - 우측 상단 */}
                                        <div className="absolute top-1 right-1 flex flex-col items-end gap-0.5 z-20">
                                            {rep.skill && (
                                                <div className="text-[9px] sm:text-[8px] bg-indigo-600 text-white px-1.5 py-0.5 rounded shadow-sm font-bold">
                                                    {rep.skill.rank}
                                                </div>
                                            )}
                                            {rep.bonusStat && (
                                                <div className="text-[9px] sm:text-[8px] bg-green-600 text-white px-1.5 py-0.5 rounded shadow-sm font-bold">
                                                    OPT
                                                </div>
                                            )}
                                            {/* Smithy Badge - 스킬/옵션 아래로 이동 */}
                                            {rep.id === activeSwordId && (
                                                <div className="bg-orange-500/90 px-1.5 py-0.5 rounded text-[9px] sm:text-[8px] text-white font-bold border border-orange-400 flex items-center gap-0.5">
                                                    <WrenchIcon className="w-3 h-3 sm:w-2 sm:h-2"/> <span className="hidden xs:inline">대장간</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* 검 이미지 */}
                                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                                            <div className="transform scale-[0.35] sm:scale-[0.3]" style={{ willChange: 'transform' }}>
                                                <ThreeDSword level={rep.level} isEnhancing={isBeingAutoEnhanced} isAttacking={false} />
                                            </div>
                                        </div>

                                        {/* 강화 중 이펙트 - 최적화된 컴포넌트 (검 뒤로) - key로 리마운트 방지 */}
                                        <EnhancingEffects key={`effect-${rep.id}`} isEnhancing={isBeingAutoEnhanced} />

                                        {/* 강화중 오버레이 배너 - 최적화된 컴포넌트 - key로 리마운트 방지 */}
                                        <EnhancingBanner key={`banner-${rep.id}`} isEnhancing={isBeingAutoEnhanced} />
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Bulk Sell Modal */}
            {showBulkSell && (() => {
                const toSell = swords.filter(s => {
                    if (s.isLocked) return false;
                    if (currentEnhancingIds.includes(s.id)) return false;
                    if (deployments.some(d => d.swordId === s.id)) return false;

                    // 레벨 범위
                    if (s.level < sellMinLevel || s.level > sellMaxLevel) return false;

                    // 등급 필터
                    if (!sellGrades.has(s.grade)) return false;

                    // 스킬 필터
                    const skillRank = s.skill ? s.skill.rank : 'NONE';
                    if (!sellSkillRanks.has(skillRank)) return false;

                    return true;
                });
                const totalGold = toSell.reduce((sum, s) => sum + GameLogic.getSellPrice(s), 0);

                // 프리셋 적용 함수
                const applyPreset = (key: string) => {
                    if (key === 'low') {
                        setSellMinLevel(1); setSellMaxLevel(15);
                        setSellGrades(new Set(['NORMAL']));
                        setSellSkillRanks(new Set(['NONE', 'D', 'C', 'B', 'A', 'S']));
                    } else if (key === 'normal') {
                        setSellMinLevel(1); setSellMaxLevel(60);
                        setSellGrades(new Set(['NORMAL']));
                        setSellSkillRanks(new Set(['NONE', 'D', 'C', 'B', 'A', 'S']));
                    } else if (key === 'noSkill') {
                        setSellMinLevel(1); setSellMaxLevel(60);
                        setSellGrades(new Set(['NORMAL', 'RARE', 'EPIC', 'LEGENDARY']));
                        setSellSkillRanks(new Set(['NONE']));
                    } else if (key === 'under30') {
                        setSellMinLevel(1); setSellMaxLevel(30);
                        setSellGrades(new Set(['NORMAL', 'RARE', 'EPIC', 'LEGENDARY']));
                        setSellSkillRanks(new Set(['NONE', 'D', 'C', 'B', 'A', 'S']));
                    }
                };

                return (
                    <div className="absolute inset-0 z-50 bg-slate-950 flex flex-col">
                        <div className="bg-slate-900 border-b border-white/10 p-4 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-white">대량 판매</h3>
                            <button onClick={() => setShowBulkSell(false)}>
                                <XMarkIcon className="w-6 h-6 text-white"/>
                            </button>
                        </div>

                        {/* 분할 화면: 모바일은 상하, PC는 좌우 */}
                        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
                            {/* 필터 패널 */}
                            <div className={`w-full md:w-72 bg-slate-900 border-b md:border-b-0 md:border-r border-white/10 transition-all ${showFilterPanel ? 'max-h-[40vh] md:max-h-full' : 'max-h-0 md:max-h-full overflow-hidden'}`}>
                                <div className="p-3 overflow-y-auto h-full">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="text-white font-bold text-sm flex items-center gap-2">
                                            <TrashIcon className="w-4 h-4 text-orange-400"/>
                                            판매 필터
                                        </h3>
                                        <button
                                            onClick={() => setShowFilterPanel(!showFilterPanel)}
                                            className="md:hidden text-slate-400 hover:text-white"
                                        >
                                            {showFilterPanel ? '▲' : '▼'}
                                        </button>
                                    </div>

                                {/* 프리셋 버튼 */}
                                <div className="grid grid-cols-2 gap-2 mb-3">
                                    {[
                                        { key: 'low', name: '저급', icon: '🗑️' },
                                        { key: 'normal', name: '일반', icon: '⚪' },
                                        { key: 'noSkill', name: '스킬X', icon: '🚫' },
                                        { key: 'under30', name: '30↓', icon: '⬇️' }
                                    ].map(p => (
                                        <button
                                            key={p.key}
                                            onClick={() => applyPreset(p.key)}
                                            className="bg-slate-800 hover:bg-slate-700 border border-white/10 rounded-lg p-2 flex items-center gap-1 text-left transition-all"
                                        >
                                            <span className="text-sm">{p.icon}</span>
                                            <span className="text-white text-xs font-bold">{p.name}</span>
                                        </button>
                                    ))}
                                </div>

                                {/* 필터 저장/불러오기 */}
                                <div className="grid grid-cols-2 gap-2 mb-3">
                                    <button
                                        onClick={() => {
                                            onUpdateAutoSettings({
                                                savedSellFilter: {
                                                    minLevel: sellMinLevel,
                                                    maxLevel: sellMaxLevel,
                                                    grades: Array.from(sellGrades) as any,
                                                    skillFilter: sellSkillRanks.has('NONE') && sellSkillRanks.size === 1 ? 'NO_SKILL' :
                                                                 !sellSkillRanks.has('NONE') ? 'SKILLED_ONLY' : 'ALL'
                                                }
                                            });
                                            alert('필터가 저장되었습니다.');
                                        }}
                                        className="bg-blue-600 hover:bg-blue-500 border border-blue-400/30 rounded-lg p-2 flex items-center justify-center gap-1 transition-all"
                                    >
                                        <span className="text-sm">💾</span>
                                        <span className="text-white text-xs font-bold">저장</span>
                                    </button>
                                    <button
                                        onClick={() => {
                                            if (autoSettings.savedSellFilter) {
                                                setSellMinLevel(autoSettings.savedSellFilter.minLevel);
                                                setSellMaxLevel(autoSettings.savedSellFilter.maxLevel);
                                                setSellGrades(new Set(autoSettings.savedSellFilter.grades));
                                                // skillFilter를 skillRanks로 변환
                                                if (autoSettings.savedSellFilter.skillFilter === 'NO_SKILL') {
                                                    setSellSkillRanks(new Set(['NONE']));
                                                } else if (autoSettings.savedSellFilter.skillFilter === 'SKILLED_ONLY') {
                                                    setSellSkillRanks(new Set(['D', 'C', 'B', 'A', 'S']));
                                                } else {
                                                    setSellSkillRanks(new Set(['NONE', 'D', 'C', 'B', 'A', 'S']));
                                                }
                                            } else {
                                                alert('저장된 필터가 없습니다.');
                                            }
                                        }}
                                        disabled={!autoSettings.savedSellFilter}
                                        className={`border rounded-lg p-2 flex items-center justify-center gap-1 transition-all ${autoSettings.savedSellFilter ? 'bg-green-600 hover:bg-green-500 border-green-400/30' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'}`}
                                    >
                                        <span className="text-sm">📂</span>
                                        <span className="text-white text-xs font-bold">불러오기</span>
                                    </button>
                                </div>

                                <div className="border-t border-white/10 my-2"></div>

                                {/* 레벨 범위 */}
                                <div className="mb-2">
                                    <button
                                        onClick={() => setExpandedSection(expandedSection === 'level' ? null : 'level')}
                                        className="w-full bg-slate-800 hover:bg-slate-700 border border-white/10 rounded p-2 flex justify-between items-center transition-all"
                                    >
                                        <span className="text-white text-sm font-bold">레벨</span>
                                        <span className="text-slate-400 text-xs">{sellMinLevel}~{sellMaxLevel}</span>
                                    </button>
                                    {expandedSection === 'level' && (
                                        <div className="bg-slate-800 rounded p-2 mt-1 border border-white/10 grid grid-cols-2 gap-2">
                                            <div>
                                                <label className="text-[10px] text-slate-400 block mb-1">최소</label>
                                                <input type="number" min="1" max="60" value={sellMinLevel} onChange={(e) => setSellMinLevel(parseInt(e.target.value) || 1)} className="w-full bg-slate-900 border border-white/10 rounded px-2 py-1 text-white text-sm"/>
                                            </div>
                                            <div>
                                                <label className="text-[10px] text-slate-400 block mb-1">최대</label>
                                                <input type="number" min="1" max="60" value={sellMaxLevel} onChange={(e) => setSellMaxLevel(parseInt(e.target.value) || 60)} className="w-full bg-slate-900 border border-white/10 rounded px-2 py-1 text-white text-sm"/>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* 등급 */}
                                <div className="mb-2">
                                    <button
                                        onClick={() => setExpandedSection(expandedSection === 'grade' ? null : 'grade')}
                                        className="w-full bg-slate-800 hover:bg-slate-700 border border-white/10 rounded p-2 flex justify-between items-center transition-all"
                                    >
                                        <span className="text-white text-sm font-bold">등급</span>
                                        <span className="text-slate-400 text-xs truncate max-w-[120px]">{Array.from(sellGrades).join(', ')}</span>
                                    </button>
                                    {expandedSection === 'grade' && (
                                        <div className="bg-slate-800 rounded p-2 mt-1 border border-white/10 grid grid-cols-2 gap-1">
                                            {['NORMAL', 'RARE', 'EPIC', 'LEGENDARY'].map(grade => (
                                                <label key={grade} className="flex items-center gap-2 text-xs cursor-pointer hover:bg-slate-700 p-1.5 rounded">
                                                    <input type="checkbox" checked={sellGrades.has(grade)} onChange={(e) => { const newSet = new Set(sellGrades); if (e.target.checked) newSet.add(grade); else newSet.delete(grade); setSellGrades(newSet); }} className="w-3 h-3"/>
                                                    <span className={grade === 'LEGENDARY' ? 'text-red-400' : grade === 'EPIC' ? 'text-purple-400' : grade === 'RARE' ? 'text-blue-400' : 'text-slate-300'}>{grade}</span>
                                                </label>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* 스킬 등급 */}
                                <div className="mb-2">
                                    <button
                                        onClick={() => setExpandedSection(expandedSection === 'skill' ? null : 'skill')}
                                        className="w-full bg-slate-800 hover:bg-slate-700 border border-white/10 rounded p-2 flex justify-between items-center transition-all"
                                    >
                                        <span className="text-white text-sm font-bold">스킬</span>
                                        <span className="text-slate-400 text-xs truncate max-w-[120px]">{Array.from(sellSkillRanks).map(r => r === 'NONE' ? 'X' : r).join(',')}</span>
                                    </button>
                                    {expandedSection === 'skill' && (
                                        <div className="bg-slate-800 rounded p-2 mt-1 border border-white/10 grid grid-cols-3 gap-1">
                                            {['NONE', 'D', 'C', 'B', 'A', 'S'].map(rank => (
                                                <label key={rank} className="flex items-center gap-1 text-xs cursor-pointer hover:bg-slate-700 p-1.5 rounded">
                                                    <input type="checkbox" checked={sellSkillRanks.has(rank)} onChange={(e) => { const newSet = new Set(sellSkillRanks); if (e.target.checked) newSet.add(rank); else newSet.delete(rank); setSellSkillRanks(newSet); }} className="w-3 h-3"/>
                                                    <span className={rank === 'S' ? 'text-red-400' : rank === 'A' ? 'text-purple-400' : rank === 'NONE' ? 'text-slate-500' : 'text-slate-300'}>{rank === 'NONE' ? 'X' : rank}</span>
                                                </label>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                </div>
                            </div>

                            {/* 오른쪽 검 목록 패널 */}
                            <div className="flex-1 flex flex-col bg-slate-950">
                                {/* 상단 통계 */}
                                <div className="bg-slate-900 border-b border-white/10 p-3">
                                    <div className="flex justify-between items-center mb-2 md:hidden">
                                        <button
                                            onClick={() => setShowFilterPanel(!showFilterPanel)}
                                            className="text-xs bg-slate-800 px-3 py-1 rounded text-white flex items-center gap-1"
                                        >
                                            {showFilterPanel ? '▲ 필터 숨기기' : '▼ 필터 보기'}
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="text-center">
                                            <div className="text-2xl font-black text-orange-400">{toSell.length}</div>
                                            <div className="text-[10px] text-slate-400">판매 예정</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-2xl font-black text-yellow-400">+{totalGold.toLocaleString()}</div>
                                            <div className="text-[10px] text-slate-400">획득 골드</div>
                                        </div>
                                    </div>
                                </div>

                                {/* 검 목록 */}
                                <div className="flex-1 overflow-y-auto p-2">
                                    <div className="space-y-1">
                                        {toSell.map(s => (
                                            <div key={s.id} className="bg-slate-800/50 hover:bg-slate-700/50 border border-white/5 rounded p-2 flex justify-between items-center transition-all">
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-1.5 mb-0.5">
                                                        <span className="text-white font-bold text-sm">+{s.level}</span>
                                                        <span className="text-slate-300 text-xs truncate">{s.name}</span>
                                                        {s.transcendence > 0 && <span className="text-yellow-400 text-[10px]">★{s.transcendence}</span>}
                                                    </div>
                                                    <div className="flex items-center gap-1 flex-wrap">
                                                        <span className={`text-[10px] px-1.5 py-0.5 rounded ${s.grade === 'LEGENDARY' ? 'bg-red-500/20 text-red-400' : s.grade === 'EPIC' ? 'bg-purple-500/20 text-purple-400' : s.grade === 'RARE' ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-700 text-slate-400'}`}>
                                                            {s.grade}
                                                        </span>
                                                        {s.skill && <span className="text-[10px] bg-indigo-600 text-white px-1.5 py-0.5 rounded">{s.skill.rank}</span>}
                                                        {s.bonusStat && <span className="text-[10px] bg-green-600 text-white px-1.5 py-0.5 rounded">OPT</span>}
                                                    </div>
                                                </div>
                                                <div className="text-right flex-shrink-0 ml-2">
                                                    <div className="text-sm font-bold text-yellow-400">{GameLogic.getSellPrice(s).toLocaleString()}</div>
                                                    <div className="text-[9px] text-slate-500">골드</div>
                                                </div>
                                            </div>
                                        ))}
                                        {toSell.length === 0 && (
                                            <div className="text-center text-slate-500 py-8">
                                                <TrashIcon className="w-12 h-12 mx-auto mb-2 opacity-30"/>
                                                <div className="text-sm">조건에 맞는 검이 없습니다</div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 하단 버튼 */}
                        <div className="p-3 border-t border-white/10 bg-slate-900">
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setShowBulkSell(false)}
                                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg font-bold text-sm"
                                >
                                    취소
                                </button>
                                <button
                                    onClick={() => {
                                        if (toSell.length === 0) return alert('판매할 검이 없습니다.');
                                        toSell.forEach(s => onSell(s));
                                        setShowBulkSell(false);
                                    }}
                                    disabled={toSell.length === 0}
                                    className="flex-1 bg-orange-600 hover:bg-orange-500 text-white py-2 rounded-lg font-bold text-sm disabled:opacity-50"
                                >
                                    {toSell.length}개 판매 ({totalGold.toLocaleString()}G)
                                </button>
                            </div>
                        </div>
                    </div>
                );
            })()}

            {/* ... (Auto Settings Modal) ... */}
            {isSettingsOpen && (
                <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-sm p-6 flex flex-col animate-fadeIn">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <Cog6ToothIcon className="w-6 h-6 text-green-400"/>
                            자동 강화 설정
                        </h2>
                        <button onClick={() => setIsSettingsOpen(false)} className="p-2 bg-slate-800 rounded-full hover:bg-slate-700">
                            <XMarkIcon className="w-6 h-6 text-white"/>
                        </button>
                    </div>

                    <div className="flex-1 space-y-6 overflow-y-auto">
                        {/* Toggle Main Switch */}
                        <div className="bg-slate-800 p-4 rounded-xl flex items-center justify-between border border-white/10">
                            <div>
                                <div className="font-bold text-white">자동 강화 활성화</div>
                                <div className="text-xs text-slate-400">조건에 맞는 무기를 자동으로 강화합니다.</div>
                            </div>
                            <button 
                                onClick={() => onUpdateAutoSettings({ autoEnhanceEnabled: !autoSettings.autoEnhanceEnabled })}
                                className={`w-14 h-8 rounded-full transition-colors relative ${autoSettings.autoEnhanceEnabled ? 'bg-green-600' : 'bg-slate-600'}`}
                            >
                                <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform ${autoSettings.autoEnhanceEnabled ? 'left-7' : 'left-1'}`}></div>
                            </button>
                        </div>
                        
                        {/* Concurrent Enhance Level Config */}
                         <div className="bg-slate-800 p-4 rounded-xl border border-white/10 space-y-3">
                            <div className="flex items-center gap-3">
                                <BoltIcon className="w-6 h-6 text-yellow-400"/>
                                <div>
                                    <div className="font-bold text-white">병렬 강화 설정 (Parallel)</div>
                                    <div className="text-xs text-slate-400">
                                        한 번에 강화할 무기 개수를 설정합니다.
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-between bg-black/30 p-2 rounded-lg">
                                <span className="text-xs font-bold text-slate-400">현재 설정: <span className="text-yellow-400 text-lg">{autoSettings.concurrentEnhanceLevel}</span> 개</span>
                                <span className="text-[10px] text-slate-500">최대 가능: {player.maxConcurrentSlots}개</span>
                            </div>

                            <input 
                                type="range" 
                                min="1" 
                                max={player.maxConcurrentSlots} 
                                value={autoSettings.concurrentEnhanceLevel}
                                onChange={(e) => onUpdateAutoSettings({ concurrentEnhanceLevel: parseInt(e.target.value) })}
                                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                            />
                            <div className="text-[10px] text-slate-500 text-center">
                                상점에서 '병렬 강화 슬롯 확장'을 구매하여 최대치를 늘릴 수 있습니다.
                            </div>
                        </div>

                        {/* Enhance Speed Control */}
                        {autoSettings.enhanceSpeedLevel > 1 && (() => {
                            const minSpeed = Math.max(10, Math.floor(2000 * Math.pow(0.9, autoSettings.enhanceSpeedLevel)));
                            return (
                                <div className="bg-slate-800 p-4 rounded-xl border border-white/10 space-y-3">
                                    <div className="flex items-center gap-3">
                                        <BoltIcon className="w-6 h-6 text-purple-400"/>
                                        <div>
                                            <div className="font-bold text-white">자동 강화 속도 조절</div>
                                            <div className="text-xs text-slate-400">
                                                구매 레벨 {autoSettings.enhanceSpeedLevel}/30 (최고 속도: {minSpeed}ms)
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between bg-black/30 p-3 rounded-lg">
                                        <span className="text-sm font-bold text-slate-300">현재 속도</span>
                                        <span className="text-2xl font-black text-purple-400">{autoSettings.enhanceSpeed}ms</span>
                                    </div>

                                    <input
                                        type="range"
                                        min={minSpeed}
                                        max="2000"
                                        step="1"
                                        value={Math.max(minSpeed, autoSettings.enhanceSpeed)}
                                        onChange={(e) => onUpdateAutoSettings({ enhanceSpeed: parseInt(e.target.value) })}
                                        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                                    />
                                    <div className="flex justify-between text-[10px] text-slate-500">
                                        <span>최고 속도 ({minSpeed}ms)</span>
                                        <span>느림 (2000ms)</span>
                                    </div>
                                </div>
                            );
                        })()}

                        {/* Buy Speed Control */}
                        {autoSettings.buySpeedLevel > 1 && (() => {
                            const minSpeed = Math.max(10, Math.floor(3000 * Math.pow(0.9, autoSettings.buySpeedLevel)));
                            return (
                                <div className="bg-slate-800 p-4 rounded-xl border border-white/10 space-y-3">
                                    <div className="flex items-center gap-3">
                                        <ShoppingCartIcon className="w-6 h-6 text-blue-400"/>
                                        <div>
                                            <div className="font-bold text-white">자동 구매 속도 조절</div>
                                            <div className="text-xs text-slate-400">
                                                구매 레벨 {autoSettings.buySpeedLevel}/30 (최고 속도: {minSpeed}ms)
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between bg-black/30 p-3 rounded-lg">
                                        <span className="text-sm font-bold text-slate-300">현재 속도</span>
                                        <span className="text-2xl font-black text-blue-400">{autoSettings.buySpeed}ms</span>
                                    </div>

                                    <input
                                        type="range"
                                        min={minSpeed}
                                        max="3000"
                                        step="1"
                                        value={Math.max(minSpeed, autoSettings.buySpeed)}
                                        onChange={(e) => onUpdateAutoSettings({ buySpeed: parseInt(e.target.value) })}
                                        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                                    />
                                    <div className="flex justify-between text-[10px] text-slate-500">
                                        <span>최고 속도 ({minSpeed}ms)</span>
                                        <span>느림 (3000ms)</span>
                                    </div>
                                </div>
                            );
                        })()}

                        {/* Level Range */}
                        <div className="space-y-3 bg-slate-800 p-4 rounded-xl border border-white/10">
                             <div className="font-bold text-white flex items-center gap-2">
                                <BoltIcon className="w-5 h-5 text-green-400"/>
                                강화 레벨 범위
                             </div>
                             <div className="text-xs text-slate-400 mb-2">
                                최소 레벨 이상인 검만 최대 레벨까지 강화합니다.
                             </div>

                             {/* Min Level */}
                             <div className="space-y-1">
                                <div className="flex justify-between text-sm text-slate-300">
                                    <span>최소 레벨</span>
                                    <span className="text-yellow-400 font-bold">+{autoSettings.autoMinLevel}</span>
                                </div>
                                <input
                                    type="range"
                                    min="0" max={MAX_LEVEL - 1}
                                    value={autoSettings.autoMinLevel}
                                    onChange={(e) => {
                                        const newMin = parseInt(e.target.value);
                                        if (newMin < autoSettings.autoTargetLevel) {
                                            onUpdateAutoSettings({ autoMinLevel: newMin });
                                        }
                                    }}
                                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                                />
                             </div>

                             {/* Max Level */}
                             <div className="space-y-1">
                                <div className="flex justify-between text-sm text-slate-300">
                                    <span>최대 레벨 (목표)</span>
                                    <span className="text-green-400 font-bold">+{autoSettings.autoTargetLevel}</span>
                                </div>
                                <input
                                    type="range"
                                    min="1" max={MAX_LEVEL}
                                    value={autoSettings.autoTargetLevel}
                                    onChange={(e) => {
                                        const newMax = parseInt(e.target.value);
                                        if (newMax > autoSettings.autoMinLevel) {
                                            onUpdateAutoSettings({ autoTargetLevel: newMax });
                                        }
                                    }}
                                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-green-500"
                                />
                             </div>

                             <div className="text-xs text-slate-500 bg-black/30 p-2 rounded">
                                예: +{autoSettings.autoMinLevel}강 이상 ~ +{autoSettings.autoTargetLevel}강까지 강화
                             </div>
                        </div>

                        {/* Protection Scrolls */}
                        <div className="space-y-2">
                            <div
                                onClick={() => onUpdateAutoSettings({ useProtectionScrolls: !autoSettings.useProtectionScrolls })}
                                className={`p-4 rounded-xl border flex items-center gap-4 cursor-pointer transition-all ${autoSettings.useProtectionScrolls ? 'bg-blue-600/20 border-blue-500' : 'bg-slate-800 border-white/10'}`}
                            >
                                <div className={`w-6 h-6 rounded border flex items-center justify-center ${autoSettings.useProtectionScrolls ? 'bg-blue-500 border-blue-500' : 'border-slate-500'}`}>
                                    {autoSettings.useProtectionScrolls && <CheckIcon className="w-4 h-4 text-white"/>}
                                </div>
                                <div>
                                    <div className="font-bold text-white flex items-center gap-2">
                                        <ShieldCheckIcon className="w-4 h-4 text-blue-400"/> 파괴 방지 주문서 사용
                                    </div>
                                    <div className="text-xs text-slate-400">강화 실패 시 주문서가 있다면 자동으로 사용합니다.</div>
                                </div>
                            </div>

                            {/* Stop when scrolls out (only visible when useProtectionScrolls is ON) */}
                            {autoSettings.useProtectionScrolls && (
                                <div
                                    onClick={() => onUpdateAutoSettings({ stopWhenScrollsOut: !autoSettings.stopWhenScrollsOut })}
                                    className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ml-8 ${autoSettings.stopWhenScrollsOut ? 'bg-orange-600/20 border-orange-500' : 'bg-slate-800/50 border-white/10'}`}
                                >
                                    <div className={`w-5 h-5 rounded border flex items-center justify-center ${autoSettings.stopWhenScrollsOut ? 'bg-orange-500 border-orange-500' : 'border-slate-500'}`}>
                                        {autoSettings.stopWhenScrollsOut && <CheckIcon className="w-3 h-3 text-white"/>}
                                    </div>
                                    <div className="text-xs text-slate-300">
                                        주문서 소진 시 자동 강화 종료
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Include Filters (OR condition) */}
                        <div className="space-y-3">
                            <div className="text-sm font-bold text-slate-300">강화 대상 필터 (OR 조건)</div>

                            {/* Grade Filter */}
                            <div className="bg-slate-800 p-3 rounded-lg">
                                <div className="text-xs text-slate-400 mb-2">강화할 등급 선택 (복수 선택 가능)</div>
                                <div className="grid grid-cols-2 gap-2">
                                    {['NORMAL', 'RARE', 'EPIC', 'LEGENDARY'].map((grade) => {
                                        const isIncluded = autoSettings.includeGrades.includes(grade as any);
                                        return (
                                            <button
                                                key={grade}
                                                onClick={() => {
                                                    const newGrades = isIncluded
                                                        ? autoSettings.includeGrades.filter(g => g !== grade)
                                                        : [...autoSettings.includeGrades, grade as any];
                                                    onUpdateAutoSettings({ includeGrades: newGrades });
                                                }}
                                                className={`py-2 px-3 text-xs rounded border transition-all font-bold ${
                                                    isIncluded
                                                        ? 'bg-blue-500 text-white border-blue-400'
                                                        : 'bg-slate-900 text-slate-500 border-slate-700 hover:border-slate-500'
                                                }`}
                                            >
                                                {isIncluded && '✓ '}
                                                {grade}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Skill Filter */}
                            <div className="bg-slate-800 p-3 rounded-lg">
                                <div className="text-xs text-slate-400 mb-2">스킬 보유 여부</div>
                                <div className="grid grid-cols-3 gap-2">
                                    {[
                                        { value: 'ALL', label: '전체' },
                                        { value: 'SKILLED_ONLY', label: '스킬만' },
                                        { value: 'NO_SKILL', label: '무스킬만' }
                                    ].map((option) => (
                                        <button
                                            key={option.value}
                                            onClick={() => onUpdateAutoSettings({ includeSkilled: option.value as any })}
                                            className={`py-2 px-3 text-xs rounded border transition-all font-bold ${
                                                autoSettings.includeSkilled === option.value
                                                    ? 'bg-purple-500 text-white border-purple-400'
                                                    : 'bg-slate-900 text-slate-500 border-slate-700 hover:border-slate-500'
                                            }`}
                                        >
                                            {option.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>

        {/* --- RIGHT: DETAILS PANEL --- */}
        <div className={`
            fixed inset-x-0 bottom-0 top-[30%] bg-slate-900 border-t border-white/20 p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] z-40 transition-transform duration-300 flex flex-col
            md:relative md:inset-auto md:w-96 md:border-t-0 md:border-l md:h-full md:top-0
            ${selectedSword ? 'translate-y-0' : 'translate-y-full md:translate-y-0'}
        `}>
            {/* Mobile Close Button */}
            <button 
                onClick={() => setSelectedSwordId(null)}
                className="md:hidden absolute top-4 right-4 p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white z-50"
            >
                <XMarkIcon className="w-6 h-6"/>
            </button>

            {selectedSword ? (
                <div className="h-full flex flex-col overflow-y-auto pb-20 md:pb-0 scrollbar-hide">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4 pr-10 md:pr-0">
                        <div>
                            <div className="flex flex-col gap-1 mb-2">
                                <div className={`text-[10px] font-bold px-2 py-0.5 rounded border inline-block ${getGradeColor(selectedSword.grade)}`}>
                                    {selectedSword.grade} GRADE
                                </div>
                                <div className="text-[9px] text-slate-400">
                                    {selectedSword.grade === 'LEGENDARY' && '✨ 공격력 +30% 보너스'}
                                    {selectedSword.grade === 'EPIC' && '⭐ 공격력 +20% 보너스'}
                                    {selectedSword.grade === 'RARE' && '💎 공격력 +10% 보너스'}
                                    {selectedSword.grade === 'NORMAL' && '기본 등급'}
                                </div>
                            </div>
                            <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 uppercase leading-none">
                                {selectedSword.name}
                            </h3>
                            {selectedSword.transcendence > 0 && (
                                <div className="text-yellow-400 text-sm font-bold flex items-center gap-1 mt-1">
                                    <StarIcon className="w-4 h-4"/> 초월 {selectedSword.transcendence}단계
                                </div>
                            )}
                        </div>
                        <div className="flex gap-2">
                             <button 
                                onClick={() => onToggleLock(selectedSword.id)}
                                className={`p-2 rounded-full border ${selectedSword.isLocked ? 'text-yellow-400 border-yellow-400 bg-yellow-400/10' : 'text-slate-500 border-slate-700'}`}
                             >
                                {selectedSword.isLocked ? <LockClosedIcon className="w-5 h-5"/> : <LockOpenIcon className="w-5 h-5"/>}
                             </button>
                             <button 
                                onClick={() => {
                                    if(window.confirm("정말 판매하시겠습니까?")) {
                                        onSell(selectedSword);
                                        setSelectedSwordId(null);
                                    }
                                }}
                                disabled={selectedSword.isLocked || isSelectedDeployed}
                                className="p-2 rounded-full border border-slate-700 text-slate-500 hover:text-red-500 hover:border-red-500 disabled:opacity-30"
                             >
                                <TrashIcon className="w-5 h-5"/>
                             </button>
                        </div>
                    </div>

                    {/* 3D Preview */}
                    <div className="flex-1 min-h-[140px] max-h-[180px] bg-slate-950/50 rounded-xl border border-white/5 relative flex items-center justify-center mb-3 overflow-hidden flex-shrink-0">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent"></div>
                         <div className="transform scale-50 md:scale-55 pointer-events-none">
                            <ThreeDSword level={selectedSword.level} isEnhancing={false} isAttacking={false} />
                         </div>
                    </div>

                    {/* Description */}
                    {selectedSword.description && (
                        <div className="bg-slate-800/50 rounded-lg p-2 mb-3 border border-white/10 flex-shrink-0">
                            <p className="text-xs text-slate-300 text-center italic leading-relaxed">{selectedSword.description}</p>
                        </div>
                    )}

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-3 mb-4 flex-shrink-0">
                        <StatBox
                            icon={<FireIcon className="w-4 h-4 text-orange-500"/>}
                            label="공격력"
                            value={(() => {
                                const range = GameLogic.getAttackRange(selectedSword.attack);
                                return `${range.min.toLocaleString()}~${range.max.toLocaleString()}`;
                            })()}
                        />
                        <StatBox icon={<ClockIcon className="w-4 h-4 text-blue-500"/>} label="공격 속도" value={`${(selectedSword.attackSpeed/1000).toFixed(2)}s`} />
                        <StatBox icon={<StarIcon className="w-4 h-4 text-yellow-500"/>} label="치명타 확률" value={`${selectedSword.critChance}%`} />
                        <StatBox icon={<ShieldCheckIcon className="w-4 h-4 text-purple-500"/>} label="치명타 피해" value={`${(selectedSword.critDamage * 100).toFixed(0)}%`} />
                    </div>

                    {/* Enhancement Probability */}
                    {(() => {
                        const successRate = GameLogic.getSuccessRate(selectedSword.level);
                        const failRate = 100 - successRate;
                        const destroyChanceOnFail = GameLogic.getDestroyChanceOnFail(selectedSword.level) * 100;
                        const actualDestroyChance = (failRate * destroyChanceOnFail) / 100;

                        return (
                            <div className="bg-slate-800/50 rounded-xl p-3 border border-white/10 mb-4 flex-shrink-0">
                                <div className="text-[10px] text-slate-400 uppercase tracking-widest mb-2 font-bold">강화 확률</div>
                                <div className="grid grid-cols-3 gap-2">
                                    <div className="flex flex-col items-center">
                                        <span className="text-[9px] text-slate-500 uppercase mb-1">성공</span>
                                        <span className={`text-sm font-black ${successRate > 50 ? 'text-green-400' : successRate > 20 ? 'text-yellow-400' : 'text-red-400'}`}>
                                            {successRate}%
                                        </span>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <span className="text-[9px] text-slate-500 uppercase mb-1">실패</span>
                                        <span className={`text-sm font-black ${failRate < 50 ? 'text-green-400' : failRate < 80 ? 'text-yellow-400' : 'text-red-400'}`}>
                                            {failRate}%
                                        </span>
                                    </div>
                                    <div className="flex flex-col items-center relative">
                                        <span className="text-[9px] text-slate-500 uppercase mb-1">파괴</span>
                                        <span className={`text-sm font-black ${actualDestroyChance > 0 ? 'text-red-500' : 'text-slate-500'}`}>
                                            {actualDestroyChance.toFixed(1)}%
                                        </span>
                                        {actualDestroyChance > 0 && player.protectionScrolls > 0 && (
                                            <div className="absolute inset-0 bg-green-500/20 rounded flex items-center justify-center">
                                                <ShieldCheckIcon className="w-4 h-4 text-green-400"/>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })()}

                    {/* Skills & Options */}
                    <div className="space-y-2 mb-4">
                        {/* Bonus */}
                        <div className="bg-slate-800 rounded-xl p-3 border border-white/10 flex-shrink-0">
                            <div className="text-[10px] text-slate-400 uppercase tracking-widest mb-1 font-bold">Additional Potential</div>
                            {selectedSword.bonusStat ? (
                                <div className="flex items-center gap-2 text-green-400 font-bold">
                                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                    {selectedSword.bonusStat.label} +{selectedSword.bonusStat.value}%
                                </div>
                            ) : (
                                <div className="text-slate-600 text-sm">추가 옵션 없음</div>
                            )}
                        </div>

                        {/* Skill */}
                        <div className={`rounded-xl p-3 border flex-shrink-0 ${selectedSword.skill ? 'bg-indigo-900/20 border-indigo-500/30' : 'bg-slate-800 border-white/10'}`}>
                            <div className="text-[10px] text-indigo-400 uppercase tracking-widest mb-1 font-bold flex justify-between">
                                <span>Soul Skill</span>
                                {selectedSword.skill && <span className="bg-indigo-600 text-white px-1.5 rounded text-[9px]">{selectedSword.skill.rank} RANK</span>}
                            </div>
                            {selectedSword.skill ? (
                                <div>
                                    <div className="text-indigo-300 font-bold flex items-center gap-1">
                                        <SparklesIcon className="w-4 h-4"/> {selectedSword.skill.name}
                                    </div>
                                    <div className="text-xs text-slate-400 mt-1">{selectedSword.skill.description}</div>
                                </div>
                            ) : (
                                <div className="text-slate-600 text-sm">스킬 없음</div>
                            )}
                        </div>
                    </div>
                    
                    {/* Primary Actions */}
                    <div className="space-y-2 mb-4">
                        {!isDeployMode && (
                             <>
                                {isSelectedDeployed ? (
                                    <button 
                                        onClick={() => onRecallAndEnhance(selectedSword.id)}
                                        className="w-full bg-red-900/50 hover:bg-red-800 text-white font-bold py-3 rounded-xl shadow-lg border border-red-500/50 flex items-center justify-center gap-2 active:scale-95 transition-all"
                                    >
                                        <WrenchIcon className="w-5 h-5 text-red-200" />
                                        배치 해제 및 강화하러 가기
                                    </button>
                                ) : (
                                    <button 
                                        onClick={() => onSelectSword(selectedSword)}
                                        className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-xl shadow-lg border border-white/10 flex items-center justify-center gap-2 active:scale-95 transition-all"
                                    >
                                        <HomeIcon className="w-5 h-5 text-blue-400" />
                                        이 무기 강화하러 가기
                                    </button>
                                )}
                             </>
                        )}

                        {isDeployMode && (
                            <button 
                                onClick={() => onDeploy(selectedSword)}
                                disabled={isSelectedDeployed} // Cannot deploy if already deployed (double check logic)
                                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex-shrink-0 disabled:bg-slate-700 disabled:text-slate-500"
                            >
                                {isSelectedDeployed ? '이미 배치됨' : '이 무기 배치하기'}
                            </button>
                        )}
                    </div>
                    
                    {/* Transcendence Button */}
                    {selectedSword.level >= MAX_LEVEL && (
                        <button
                            onClick={() => onTranscend(selectedSword)}
                            className="w-full bg-gradient-to-r from-yellow-600 to-yellow-800 text-white font-black py-4 rounded-xl shadow-lg border border-yellow-400/30 hover:scale-[1.02] transition-transform relative overflow-hidden group mb-4"
                        >
                             <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                             <div className="relative flex items-center justify-center gap-2">
                                <TrophyIcon className="w-6 h-6 text-yellow-200" />
                                <span>초월 진행 (Transcendence)</span>
                             </div>
                             <div className="text-xs text-yellow-200 font-normal mt-1">레벨이 초기화되지만 기본 능력치가 대폭 상승합니다.</div>
                        </button>
                    )}
                </div>
            ) : (
                <div className="hidden md:flex h-full items-center justify-center text-slate-600">
                    아이템을 선택하여 상세 정보를 확인하세요.
                </div>
            )}
        </div>
    </div>
  );
});

InventoryView.displayName = 'InventoryView';

const StatBox = ({ icon, label, value }: any) => (
    <div className="bg-slate-800/50 p-2 rounded-lg border border-white/5 flex flex-col">
        <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
            {icon} {label}
        </div>
        <div className="text-white font-mono font-bold">{value}</div>
    </div>
);

export default InventoryView;