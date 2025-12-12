import React, { useState, useEffect, useMemo, memo } from 'react';
import { Dungeon, Deployment, Sword, ZoneState, FloatingText, SessionStats, MAX_SLOTS_PER_ZONE, RAID_DUNGEON_ID, Artifact } from '../types';
import * as GameLogic from '../services/gameLogic';
import ThreeDSword from './ThreeDSword';
import MonsterVisual from './MonsterVisual';
import SkillEffects from './SkillEffects';
import { PlusIcon, XMarkIcon, BoltIcon, ArrowPathIcon, TrashIcon, InformationCircleIcon, CurrencyDollarIcon, FireIcon, StarIcon, ArchiveBoxIcon, ShieldCheckIcon, PhotoIcon, WrenchIcon, ExclamationTriangleIcon, PaintBrushIcon, SparklesIcon } from '@heroicons/react/24/solid';
import { formatCurrency } from '../utils';

interface DungeonViewProps {
  dungeon: Dungeon;
  zoneStates: ZoneState[];
  deployments: Deployment[];
  inventory: Sword[];
  artifacts: Artifact[];
  sessionStats?: SessionStats;
  onDeploy: (zoneIndex: number, swordId: string) => void;
  onRecall: (deploymentId: string) => void;
  onRecallAndEnhance: (swordId: string) => void;
  onOpenInventory: (zoneIndex: number) => void;
  onAutoDeploy: () => void;
  onUnassignAll: () => void;
  unlockedSlots: Record<string, number>;
  onUnlockSlot: (dungeonId: number, zoneIndex: number, cost: number) => void;
  generatedBackgrounds: Record<number, string>;
  onGenerateBackground: (dungeonId: number, name: string) => void;
  isRaidActive?: boolean;
  raidTimeLeft?: number;
}

export default function DungeonView({ dungeon, zoneStates, deployments, inventory, artifacts, sessionStats, onDeploy, onRecall, onRecallAndEnhance, onOpenInventory, onAutoDeploy, onUnassignAll, unlockedSlots, onUnlockSlot, generatedBackgrounds, onGenerateBackground, isRaidActive, raidTimeLeft }: DungeonViewProps) {
  const [now, setNow] = useState(Date.now());
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeSkills, setActiveSkills] = useState<Map<number, { name: string, timestamp: number }>>(new Map());

  // 모바일 감지
  const isMobile = useMemo(() => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;
  }, []);

  // Use simplified mode (모바일 최적화)
  const totalDeployedSwords = useMemo(() => {
    return deployments.filter(d => d.dungeonId === dungeon.id).length;
  }, [deployments, dungeon.id]);
  const useSimpleMode = isMobile ? totalDeployedSwords > 3 : totalDeployedSwords > 50; // 모바일은 3개부터 간소화

  useEffect(() => {
    // 모바일은 더 느린 업데이트 (성능 최적화)
    const interval = isMobile ? 800 : 500;
    const timer = setInterval(() => setNow(Date.now()), interval);
    return () => clearInterval(timer);
  }, [isMobile]);

  // Check and Trigger AI Generation
  useEffect(() => {
    if (!generatedBackgrounds[dungeon.id] && !isGenerating) {
        setIsGenerating(true);
        // Add slight delay to not block render
        setTimeout(() => {
            onGenerateBackground(dungeon.id, dungeon.name);
            // We assume generation might take a few seconds. 
            // The prop will update when done.
            // Reset generating state after a timeout to allow retry if failed/stuck (basic logic)
            setTimeout(() => setIsGenerating(false), 8000); 
        }, 100);
    } else if (generatedBackgrounds[dungeon.id]) {
        setIsGenerating(false);
    }
  }, [dungeon.id, generatedBackgrounds, isGenerating, onGenerateBackground, dungeon.name]);

  // Calculate Team Combat Power (CP) for THIS dungeon (memoized)
  const teamCP = useMemo(() => {
    return deployments
      .filter(d => d.dungeonId === dungeon.id)
      .reduce((acc, d) => {
          const s = inventory.find(i => i.id === d.swordId);
          return acc + (s ? s.attack : 0);
      }, 0);
  }, [deployments, dungeon.id, inventory]);

  // Fallback Gradient Logic based on Dungeon ID/Index (Used while generating)
  const getFallbackGradient = (id: number) => {
      const idx = (id - 1) % 10;
      if (id === RAID_DUNGEON_ID) return 'bg-gradient-to-br from-red-900 via-red-950 to-black'; // Raid Red
      if (idx === 0) return 'bg-gradient-to-br from-green-900 via-slate-900 to-black'; // Forest
      if (idx === 1) return 'bg-gradient-to-br from-stone-800 via-slate-900 to-black'; // Ruins
      if (idx === 2) return 'bg-gradient-to-br from-emerald-950 via-green-950 to-black'; // Dark Forest
      if (idx === 3) return 'bg-gradient-to-br from-orange-950 via-stone-900 to-black'; // Canyon
      if (idx === 6) return 'bg-gradient-to-br from-cyan-950 via-blue-950 to-black'; // Ice
      if (idx === 8 || idx === 9) return 'bg-gradient-to-br from-red-950 via-orange-950 to-black'; // Fire/Lava
      return 'bg-gradient-to-br from-slate-900 via-slate-950 to-black'; // Default
  };

  const bgImage = generatedBackgrounds[dungeon.id];

  return (
    <div className="flex-1 relative flex flex-col overflow-x-hidden overflow-y-hidden min-h-0">
      {/* Background Layer */}
      <div className={`absolute inset-0 z-0 ${!bgImage ? getFallbackGradient(dungeon.id) : 'bg-black'}`}>
         {bgImage ? (
             <img 
                key={dungeon.id} 
                src={bgImage} 
                alt="AI Generated Dungeon Background"
                className="w-full h-full object-cover transition-opacity duration-1000 opacity-60 animate-fadeIn"
             />
         ) : (
             <div className="w-full h-full flex flex-col items-center justify-center opacity-40">
                 <div className="animate-pulse flex flex-col items-center gap-4">
                     <PaintBrushIcon className="w-16 h-16 text-white/50" />
                     <div className="text-white/70 font-mono text-sm tracking-wider flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
                        AI가 던전을 그리는 중...
                     </div>
                 </div>
             </div>
         )}
         {/* Lighter Gradient Overlay for Readability */}
         <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-transparent to-black/90"></div>
      </div>

      {/* Content Container - Ensure Z-Index is higher than background */}
      <div className="absolute inset-0 z-10 flex flex-col min-h-0">
          
          {/* Dungeon INFO BAR */}
          <div className="flex-shrink-0 bg-slate-900/90 border-b border-white/10 backdrop-blur-sm px-4 py-2 flex justify-between items-center shadow-lg relative z-50">
                <div className="flex items-center gap-4">
                    <div className="flex flex-col">
                        <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                            {dungeon.name}
                            {isRaidActive && raidTimeLeft !== undefined && (
                                <span className="text-red-500 font-black animate-pulse text-lg">
                                    ⏱️ {raidTimeLeft}s
                                </span>
                            )}
                        </h2>
                        <div className="flex gap-2 text-[10px] text-slate-300">
                             <span>난이도 Lv.{dungeon.minLevel}+</span>
                        </div>
                    </div>

                    {/* Stats Summary - Clarified Labels */}
                    <div className="hidden sm:flex items-center gap-3 bg-black/40 px-3 py-1 rounded-lg border border-white/5">
                        <div className="flex flex-col items-center">
                            <span className="text-[9px] text-slate-400 font-bold uppercase" title="이 수치만큼 데미지가 감소합니다">몬스터 방어력</span>
                            <span className="text-xs font-mono font-bold text-red-300">{dungeon.structures[0].def.toLocaleString()}</span>
                        </div>
                        <div className="w-px h-6 bg-white/10"></div>
                        <div className="flex flex-col items-center">
                            <span className="text-[9px] text-slate-400 font-bold uppercase">처치 골드 (기본)</span>
                            <span className="text-xs font-mono font-bold text-yellow-400">+{dungeon.structures[0].goldReward}</span>
                        </div>
                        <div className="w-px h-6 bg-white/10"></div>
                        <div className="flex flex-col items-center text-red-400">
                            <span className="text-[9px] font-bold uppercase">BOSS 보상</span>
                            <span className="text-xs font-mono font-bold">~4x Gold & Ruby</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                     <div className="flex flex-col items-end">
                         <span className="text-[9px] text-slate-400 font-bold uppercase flex items-center gap-1">
                             <StarIcon className="w-3 h-3 text-orange-400"/> Team CP (Attack)
                         </span>
                         <span className="text-sm font-mono font-bold text-white">{teamCP.toLocaleString()}</span>
                     </div>
                </div>
          </div>

          {/* Auto Deploy Controls */}
          <div className="relative z-20 px-4 pt-2 flex justify-end gap-2">
            <button 
                onClick={onUnassignAll}
                className="bg-slate-800/80 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg shadow border border-white/10 flex items-center gap-2 text-xs font-bold transition-all active:scale-95 backdrop-blur-md"
            >
                <TrashIcon className="w-3 h-3" />
                전체 해제
            </button>
            <button 
                onClick={onAutoDeploy}
                className="bg-blue-600/90 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg shadow-lg border border-white/20 flex items-center gap-2 text-xs font-bold transition-all active:scale-95 backdrop-blur-md"
            >
                <BoltIcon className="w-3 h-3 text-yellow-300" />
                자동 배치
            </button>
          </div>

          {/* Zones Container */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 space-y-6 scrollbar-hide pb-20 min-h-0">
            {Array.from({ length: dungeon.zoneCount }).map((_, zIdx) => {
                const zState = zoneStates.find(z => z.dungeonId === dungeon.id && z.zoneIndex === zIdx);
                const zoneDeployments = deployments.filter(d => d.dungeonId === dungeon.id && d.zoneIndex === zIdx);
                const slotKey = `${dungeon.id}_${zIdx}`;
                const savedSlots = unlockedSlots[slotKey];
                // 저장된 값이 기본값보다 작으면 기본값 사용 (밸런스 패치 대응)
                const unlockedCount = savedSlots ? Math.max(savedSlots, dungeon.defaultSwordsPerZone) : dungeon.defaultSwordsPerZone;
                const slotUpgradeCost = GameLogic.getSlotUpgradeCost(unlockedCount);

                // If no state yet, initialize with default monster
                if (!zState) {
                    const defaultMonster = dungeon.structures[0];
                    const tempZState = {
                        dungeonId: dungeon.id,
                        zoneIndex: zIdx,
                        currentHp: defaultMonster.maxHp,
                        maxHp: defaultMonster.maxHp,
                        monsterName: defaultMonster.name,
                        monsterColor: defaultMonster.color,
                        monsterType: defaultMonster.monsterType,
                        structureIndex: 0,
                        lastHitTime: 0,
                        floatingTexts: []
                    };

                    // 레이드나 배치가 있으면 간단한 UI 표시
                    const isHit = false;
                    const isBoss = defaultMonster.monsterType === 'BOSS' || defaultMonster.monsterType === 'RAID_BOSS';
                    const deployedSwords = zoneDeployments.map(d => inventory.find(s => s.id === d.swordId)).filter(s => s !== undefined) as Sword[];
                    const structure = dungeon.structures[zIdx];
                    const zoneIncome = (deployedSwords.length > 0 && structure) ? GameLogic.calculateIncomePerSecond(deployedSwords, structure, artifacts, dungeon.minLevel) : { goldPerSecond: 0, rubyPerSecond: 0 };

                    return (
                        <div key={zIdx} className="bg-slate-900/40 border border-white/10 rounded-3xl p-6 shadow-2xl backdrop-blur-sm relative group/zone overflow-hidden">
                            <div className="text-center mb-4">
                                <div className="text-lg font-black text-white uppercase">
                                    {defaultMonster.name}
                                </div>
                                <div className="text-sm text-slate-400 mt-2">
                                    {dungeon.id === RAID_DUNGEON_ID ? '레이드를 시작하세요' : '배치 후 전투 시작'}
                                </div>
                            </div>

                            {/* 슬롯 정보 */}
                            <div className="flex items-center justify-center gap-2 mb-2 px-2">
                                <div className="text-xs font-bold text-slate-400 bg-slate-800/50 px-3 py-1.5 rounded-full border border-white/10">
                                    배치: <span className="text-white">{zoneDeployments.length}</span> / <span className="text-blue-400">{unlockedCount}</span>
                                    <span className="text-[8px] text-slate-500 ml-1">(key: {slotKey}, saved: {savedSlots})</span>
                                </div>
                            </div>

                            {/* 검 슬롯 표시 */}
                            <div className="px-2 relative z-10">
                                {zoneDeployments.length === 0 ? (
                                    <div className="flex justify-center">
                                        <button
                                            onClick={() => onOpenInventory(zIdx)}
                                            className="bg-white/5 hover:bg-white/10 border-2 border-dashed border-white/10 rounded-lg px-6 py-4 text-sm text-white/50 hover:text-white/80 transition-all active:scale-95"
                                        >
                                            <PlusIcon className="w-6 h-6 inline mr-1"/>
                                            검 배치하기
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        {/* 배치된 검들 표시 */}
                                        <div className="flex flex-wrap gap-2 justify-center mb-2">
                                            {zoneDeployments.map(dep => {
                                                const sword = inventory.find(s => s.id === dep.swordId);
                                                if (!sword) return null;

                                                const level = sword.level;
                                                let bgColor = 'from-slate-700 to-slate-800';
                                                let borderColor = 'border-slate-600';

                                                if (level >= 50) {
                                                    bgColor = 'from-red-600 to-red-800';
                                                    borderColor = 'border-red-500';
                                                } else if (level >= 40) {
                                                    bgColor = 'from-purple-600 to-purple-800';
                                                    borderColor = 'border-purple-500';
                                                } else if (level >= 30) {
                                                    bgColor = 'from-yellow-600 to-yellow-800';
                                                    borderColor = 'border-yellow-500';
                                                } else if (level >= 20) {
                                                    bgColor = 'from-green-600 to-green-800';
                                                    borderColor = 'border-green-500';
                                                } else if (level >= 10) {
                                                    bgColor = 'from-blue-600 to-blue-800';
                                                    borderColor = 'border-blue-500';
                                                }

                                                return (
                                                    <div key={dep.id} className="w-16 h-20 sm:w-20 sm:h-24 relative group">
                                                        <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${bgColor} rounded-lg border-2 ${borderColor}`}>
                                                            <div className="text-3xl">⚔</div>
                                                        </div>
                                                        <div className="absolute top-0 right-0 bg-black/80 text-[9px] text-white px-1.5 py-0.5 rounded-bl border-b border-l border-white/10 font-mono font-bold">
                                                            +{sword.level}
                                                        </div>
                                                        <button
                                                            onClick={() => onRecall(dep.id)}
                                                            className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-red-500/80 rounded-lg flex items-center justify-center transition-opacity"
                                                        >
                                                            <XMarkIcon className="w-6 h-6 text-white"/>
                                                        </button>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        {/* 추가 배치 버튼 */}
                                        {zoneDeployments.length < unlockedCount && (
                                            <div className="flex justify-center">
                                                <button
                                                    onClick={() => onOpenInventory(zIdx)}
                                                    className="bg-white/5 hover:bg-white/10 border-2 border-dashed border-white/10 rounded-lg px-4 py-2 text-xs text-white/50 hover:text-white/80 transition-all active:scale-95"
                                                >
                                                    <PlusIcon className="w-4 h-4 inline mr-1"/>
                                                    검 추가
                                                </button>
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    );
                }

                // Damage flash (피격 효과)
                const isHit = zState.lastHitTime && (now - zState.lastHitTime < 150);
                const isBoss = zState.monsterType === 'BOSS' || zState.monsterType === 'RAID_BOSS';

                // Calculate income for this zone
                const deployedSwords = zoneDeployments.map(d => inventory.find(s => s.id === d.swordId)).filter(s => s !== undefined) as Sword[];
                const structure = dungeon.structures[zIdx];
                const zoneIncome = (deployedSwords.length > 0 && structure) ? GameLogic.calculateIncomePerSecond(deployedSwords, structure, artifacts, dungeon.minLevel) : { goldPerSecond: 0, rubyPerSecond: 0 };

                return (
                    <div key={zIdx} className="bg-slate-900/40 border border-white/10 rounded-3xl p-6 shadow-2xl backdrop-blur-sm relative group/zone overflow-hidden">
                        {/* Visual Floor/Perspective */}
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent -z-10 rounded-3xl"></div>

                        {/* Damage Numbers Overlay - 검 위치에서 왼쪽/오른쪽 번갈아가며 표시 */}
                        <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
                            {zState.floatingTexts.slice(-6).map((ft, idx) => {
                                const age = now - ft.timestamp;
                                if (age > 800) return null;

                                // 인덱스에 따라 왼쪽/오른쪽 번갈아가며 표시
                                const isLeft = idx % 2 === 0;
                                const xPos = isLeft ? 43 : 50; // 왼쪽 43%, 오른쪽 50%
                                const yPos = isLeft ? 59 : 55; // 왼쪽이 우측보다 4% 아래

                                return (
                                    <div
                                        key={ft.id}
                                        className={`absolute damage-text text-2xl ${ft.type === 'CRIT' ? 'crit' : ft.type === 'SKILL' ? 'skill' : ''}`}
                                        style={{
                                            left: `${xPos}%`,
                                            top: `${yPos}%`,
                                            color: ft.type === 'NORMAL' ? '#fff' : undefined
                                        }}
                                    >
                                        {ft.text}
                                    </div>
                                );
                            })}
                        </div>
                        
                        {/* --- Monster Section (Top Center) --- */}
                        <div className="flex flex-col items-center mb-12 relative z-10">
                            {/* HP Bar */}
                            <div className="w-full max-w-lg mb-2">
                                <div className="relative h-6 bg-slate-950/80 rounded-full border border-white/20 overflow-hidden shadow-inner mb-1">
                                     <div
                                        className={`h-full bg-gradient-to-r from-red-600 to-red-500 ${isHit ? 'brightness-150' : ''}`}
                                        style={{width: `${Math.max(0, (zState.currentHp / zState.maxHp) * 100)}%`}}
                                     ></div>
                                     <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold font-mono text-white drop-shadow-md">
                                         {zState.currentHp.toLocaleString()} / {zState.maxHp.toLocaleString()}
                                     </div>

                                     {/* Monster Type Indicator Badge */}
                                     {isBoss && (
                                         <div className="absolute top-1/2 -left-3 -translate-y-1/2 -translate-x-full bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow">
                                             BOSS
                                         </div>
                                     )}
                                </div>
                                {/* 구역 표시 */}
                                <div className="text-center">
                                    <span className="text-xs text-slate-500 font-bold">{zIdx + 1}번 구역</span>
                                </div>
                            </div>

                            {/* Procedural Monster */}
                            <div className={`relative ${isHit ? 'critical-flash' : ''}`}>
                                {/* Hit Flash Effect */}
                                {isHit && (
                                    <div className="hit-flash" />
                                )}

                                {/* Skill Effects */}
                                {zState.floatingTexts.slice(-1).map(ft => {
                                    if (ft.type !== 'SKILL') return null;
                                    const age = now - ft.timestamp;
                                    if (age > 3500) return null; // 3.5초로 증가

                                    return (
                                        <SkillEffects
                                            key={ft.id}
                                            skillName={ft.text}
                                            onComplete={() => {}}
                                            isMobile={isMobile}
                                        />
                                    );
                                })}

                                <MonsterVisual
                                    type={zState.monsterType || 'SLIME'}
                                    color={zState.monsterColor}
                                    isHit={!!isHit}
                                    dungeonId={dungeon.id}
                                    monsterName={zState.monsterName}
                                />
                                {/* Level Badge */}
                                <div className="absolute -top-3 -right-3 bg-gradient-to-br from-yellow-500 to-orange-600 border-2 border-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg z-20">
                                    <span className="text-sm font-black text-white">{zIdx + 1}</span>
                                </div>
                            </div>

                            <div className="mt-2 text-center">
                                <div className={`text-lg font-black text-white uppercase tracking-widest drop-shadow-lg mb-1 ${isBoss ? 'text-red-400' : ''}`}>
                                    {zState.monsterName}
                                </div>

                                {/* Income Display - 레이드가 아닐 때만 표시 */}
                                {dungeon.id !== RAID_DUNGEON_ID && (zoneIncome.goldPerSecond > 0 || zoneIncome.rubyPerSecond > 0) && (
                                    <div className="mt-2 flex items-center justify-center gap-2 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                                        <span className="text-[9px] text-slate-400 font-bold uppercase">수익/초</span>
                                        <div className="flex gap-2 items-baseline">
                                            {zoneIncome.goldPerSecond > 0 && (
                                                <span className="text-yellow-400 font-mono font-bold text-xs flex items-center gap-1">
                                                    <CurrencyDollarIcon className="w-3 h-3" />
                                                    {zoneIncome.goldPerSecond >= 1 ? formatCurrency(Math.floor(zoneIncome.goldPerSecond)) : zoneIncome.goldPerSecond.toFixed(1)}
                                                </span>
                                            )}
                                            {zoneIncome.rubyPerSecond > 0 && (
                                                <span className="text-rose-400 font-mono font-bold text-xs flex items-center gap-1">
                                                    <SparklesIcon className="w-3 h-3" />
                                                    {zoneIncome.rubyPerSecond >= 0.01 ? zoneIncome.rubyPerSecond.toFixed(2) : zoneIncome.rubyPerSecond.toFixed(3)}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* --- Slot Info Header --- */}
                        <div className="flex items-center justify-center gap-2 mb-2 px-2">
                            <div className="text-xs font-bold text-slate-400 bg-slate-800/50 px-3 py-1.5 rounded-full border border-white/10">
                                배치: <span className="text-white">{zoneDeployments.length}</span> / <span className="text-blue-400">{unlockedCount}</span>
                            </div>
                        </div>

                        {/* --- Swords Section --- */}
                        <div className="px-2 relative z-10">
                            {(() => {
                                if (zoneDeployments.length === 0) {
                                    return (
                                        <div className="flex justify-center">
                                            <button
                                                onClick={() => onOpenInventory(zIdx)}
                                                className="w-20 h-24 rounded-xl border-2 border-dashed border-white/10 bg-white/5 hover:bg-white/10 flex flex-col items-center justify-center transition-all active:scale-95 opacity-50 hover:opacity-100"
                                            >
                                                <PlusIcon className="w-6 h-6 text-white/50"/>
                                                <span className="text-xs text-white/50 mt-1">배치</span>
                                            </button>
                                        </div>
                                    );
                                }

                                // Group deployments by level and transcendence
                                const groups = new Map<string, typeof zoneDeployments>();
                                zoneDeployments.forEach(dep => {
                                    const sword = inventory.find(s => s.id === dep.swordId);
                                    if (sword) {
                                        const key = `${sword.level}-${sword.transcendence}`;
                                        if (!groups.has(key)) {
                                            groups.set(key, []);
                                        }
                                        groups.get(key)!.push(dep);
                                    }
                                });

                                // Sort groups by level (highest first)
                                const sortedGroups = Array.from(groups.entries()).sort((a, b) => {
                                    const swordA = inventory.find(s => s.id === a[1][0].swordId)!;
                                    const swordB = inventory.find(s => s.id === b[1][0].swordId)!;
                                    if (swordB.level !== swordA.level) return swordB.level - swordA.level;
                                    return swordB.transcendence - swordA.transcendence;
                                });

                                // Get the highest level group
                                const topGroup = sortedGroups[0];
                                const topDeployment = topGroup[1][0];
                                const topSword = inventory.find(s => s.id === topDeployment.swordId)!;

                                // Calculate progress for top sword
                                const timeSince = now - topDeployment.lastAttackTime;
                                const progress = Math.min(100, (timeSince / topSword.attackSpeed) * 100);
                                const isAttacking = timeSince < 150;
                                const barColor = isAttacking ? 'bg-white' : progress > 90 ? 'bg-yellow-400' : 'bg-orange-600';

                                return (
                                    <div className="flex flex-col gap-2">
                                        {/* Top Sword - Large Display (항상 원래 검 이미지) */}
                                        <div className="flex justify-center">
                                            <div className="w-20 h-24 sm:w-24 sm:h-32 relative flex flex-col justify-end">
                                                <div className="w-full h-full relative group perspective-500">
                                                    {/* Afterimage (잔상) */}
                                                    {isAttacking && (
                                                        <div className="absolute inset-0 opacity-50" style={{ animation: 'afterimageFade 0.3s ease-out forwards' }}>
                                                            <div className="transform scale-[0.4] sm:scale-[0.5] blur-sm brightness-150">
                                                                <ThreeDSword level={topSword.level} isEnhancing={false} isAttacking={false} />
                                                            </div>
                                                        </div>
                                                    )}
                                                    <div className={`w-full h-full flex items-center justify-center transition-transform duration-100 ease-in-out origin-bottom ${isAttacking ? '-translate-y-6 scale-110 rotate-x-10 attack-flash' : 'translate-y-0'}`}>
                                                        <div className="transform scale-[0.4] sm:scale-[0.5]">
                                                            <ThreeDSword level={topSword.level} isEnhancing={false} isAttacking={isAttacking} />
                                                        </div>
                                                    </div>

                                                    <div className="absolute top-0 right-0 bg-black/80 text-xs text-white px-2 py-1 rounded-bl border-b border-l border-white/10 font-mono font-bold">
                                                        +{topSword.level}
                                                        {topSword.transcendence > 0 && <span className="text-yellow-400 ml-0.5">★{topSword.transcendence}</span>}
                                                    </div>

                                                    {topGroup[1].length > 1 && (
                                                        <div className="absolute top-0 left-0 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-br border-b border-r border-white/10">
                                                            x{topGroup[1].length}
                                                        </div>
                                                    )}

                                                    <div className="absolute bottom-0 inset-x-0 h-1.5 bg-gray-800 rounded-full overflow-hidden mb-1 mx-2 border border-white/10">
                                                        <div className={`h-full ${barColor} transition-all duration-100`} style={{ width: `${progress}%` }}></div>
                                                    </div>

                                                    {/* Hover Actions */}
                                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity z-20 flex bg-black/50 backdrop-blur-[2px] rounded-lg">
                                                        <button
                                                            onClick={() => {
                                                                topGroup[1].forEach(dep => onRecall(dep.id));
                                                            }}
                                                            className="flex-1 hover:bg-red-500/80 flex flex-col items-center justify-center transition-colors border-r border-white/10"
                                                        >
                                                            <XMarkIcon className="w-5 h-5 text-white"/>
                                                            {topGroup[1].length > 1 && <span className="text-[8px] text-white">전체</span>}
                                                        </button>
                                                        <button
                                                            onClick={() => onRecallAndEnhance(topSword.id)}
                                                            className="flex-1 hover:bg-blue-500/80 flex items-center justify-center transition-colors"
                                                        >
                                                            <WrenchIcon className="w-4 h-4 text-white"/>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Other Swords - List */}
                                        {sortedGroups.length > 1 && (
                                            <div className="flex flex-wrap gap-1.5 justify-center px-2">
                                                {sortedGroups.slice(1).map(([key, deps]) => {
                                                    const sword = inventory.find(s => s.id === deps[0].swordId)!;
                                                    return (
                                                        <button
                                                            key={key}
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                e.stopPropagation();
                                                                deps.forEach(dep => onRecall(dep.id));
                                                            }}
                                                            onTouchEnd={(e) => {
                                                                e.preventDefault();
                                                                e.stopPropagation();
                                                                deps.forEach(dep => onRecall(dep.id));
                                                            }}
                                                            className="bg-slate-800/50 hover:bg-slate-700 border border-white/10 rounded-lg px-3 py-2 text-sm font-bold text-white transition-all active:scale-95 touch-manipulation"
                                                            style={{ touchAction: 'manipulation', WebkitTapHighlightColor: 'rgba(255,255,255,0.1)' }}
                                                        >
                                                            +{sword.level}
                                                            {sword.transcendence > 0 && <span className="text-yellow-400">★{sword.transcendence}</span>}
                                                            {deps.length > 1 && <span className="text-blue-400 ml-1">x{deps.length}</span>}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                );
                            })()}
                        </div>

                        {/* Empty slot button moved below */}
                        {zoneDeployments.length > 0 && zoneDeployments.length < unlockedCount && (
                            <div className="flex justify-center mt-2 px-2">
                                <button
                                    onClick={() => onOpenInventory(zIdx)}
                                    className="bg-white/5 hover:bg-white/10 border-2 border-dashed border-white/10 rounded-lg px-4 py-2 text-xs text-white/50 hover:text-white/80 transition-all active:scale-95"
                                >
                                    <PlusIcon className="w-4 h-4 inline mr-1"/>
                                    검 추가
                                </button>
                            </div>
                        )}

                        {/* Unlock Slot Button */}
                        {unlockedCount < MAX_SLOTS_PER_ZONE && (
                            <div className="flex justify-center mt-2 px-2 relative z-10">
                                <button
                                    onClick={() => onUnlockSlot(dungeon.id, zIdx, slotUpgradeCost)}
                                    className="bg-yellow-500/10 hover:bg-yellow-500/20 border border-yellow-500/30 rounded-lg px-4 py-2 flex items-center gap-2 transition-all active:scale-95 group/unlock backdrop-blur-sm relative z-20"
                                >
                                    <div className="bg-yellow-500 text-black p-1 rounded-full group-hover/unlock:scale-110 transition-transform">
                                        <PlusIcon className="w-4 h-4"/>
                                    </div>
                                    <div className="text-xs font-bold text-yellow-500 flex items-center gap-1">
                                        <span>슬롯 +1</span>
                                        <span className="text-yellow-400">•</span>
                                        <span className="font-mono text-[10px]">{formatCurrency(slotUpgradeCost)} G</span>
                                    </div>
                                </button>
                            </div>
                        )}
                    </div>
                );
            })}
          </div>
      </div>
      
      <style>{`
        @keyframes float-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        .animate-float-slow {
            animation: float-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}