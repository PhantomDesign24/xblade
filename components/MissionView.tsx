import React, { useState } from 'react';
import { Mission, MissionProgress, PlayerState, PlayerStats, MissionType } from '../types';
import {
  TrophyIcon,
  FireIcon,
  ShoppingBagIcon,
  CubeIcon,
  CheckCircleIcon,
  ClockIcon,
  CalendarIcon,
  StarIcon,
  SparklesIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/solid';
import { formatCurrency } from '../utils';
import * as GameLogic from '../services/gameLogic';

interface MissionViewProps {
  player: PlayerState;
  onClaimReward: (missionId: string) => void;
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'ENHANCE': return FireIcon;
    case 'COMBAT': return SparklesIcon;
    case 'COLLECT': return CubeIcon;
    case 'SHOP': return ShoppingBagIcon;
    default: return TrophyIcon;
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'ENHANCE': return 'text-orange-400 bg-orange-500/20';
    case 'COMBAT': return 'text-red-400 bg-red-500/20';
    case 'COLLECT': return 'text-purple-400 bg-purple-500/20';
    case 'SHOP': return 'text-blue-400 bg-blue-500/20';
    default: return 'text-yellow-400 bg-yellow-500/20';
  }
};

export default function MissionView({ player, onClaimReward }: MissionViewProps) {
  const [activeTab, setActiveTab] = useState<MissionType>('DAILY');

  const missions = GameLogic.MISSION_TEMPLATES.filter(m => m.type === activeTab);

  // 탭별 완료된 미션 개수 계산
  const getCompletedCount = (type: MissionType) => {
    const typeMissions = GameLogic.MISSION_TEMPLATES.filter(m => m.type === type);
    return typeMissions.filter(m => {
      const progress = player.missionProgress.find(p => p.missionId === m.id);
      return progress?.isCompleted && !progress?.isRewarded;
    }).length;
  };

  const dailyCompleted = getCompletedCount('DAILY');
  const weeklyCompleted = getCompletedCount('WEEKLY');
  const achievementCompleted = getCompletedCount('ACHIEVEMENT');

  // Sort: completed (not rewarded) first, then incomplete, then rewarded last
  const sortedMissions = [...missions].sort((a, b) => {
    const progressA = player.missionProgress.find(p => p.missionId === a.id);
    const progressB = player.missionProgress.find(p => p.missionId === b.id);

    const completedA = progressA?.isCompleted && !progressA?.isRewarded;
    const completedB = progressB?.isCompleted && !progressB?.isRewarded;
    const rewardedA = progressA?.isRewarded;
    const rewardedB = progressB?.isRewarded;

    if (completedA && !completedB) return -1;
    if (!completedA && completedB) return 1;
    if (rewardedA && !rewardedB) return 1;
    if (!rewardedA && rewardedB) return -1;
    return 0;
  });

  return (
    <div className="flex-1 bg-slate-950 flex flex-col overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-600/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-600/10 blur-[100px] pointer-events-none"></div>

      {/* Header */}
      <div className="p-6 pb-0 relative z-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <TrophyIcon className="w-8 h-8 text-yellow-500"/>
            MISSIONS
          </h2>
          <div className="flex items-center gap-2">
            {(() => {
              const completedCount = player.missionProgress.filter(p => p.isCompleted && !p.isRewarded).length;
              if (completedCount > 0) {
                return (
                  <div className="bg-slate-900 px-3 py-1 rounded-full border border-white/10 animate-pulse">
                    <span className="text-xs text-slate-300">완료: <span className="text-yellow-400 font-bold">
                      {completedCount}
                    </span></span>
                  </div>
                );
              }
              return null;
            })()}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-white/10">
          <button
            onClick={() => setActiveTab('DAILY')}
            className={`px-6 py-3 font-bold transition-all relative ${
              activeTab === 'DAILY'
                ? 'text-white'
                : 'text-slate-500 hover:text-white'
            }`}
          >
            <ClockIcon className="w-4 h-4 inline mr-1" />
            일일 미션
            {dailyCompleted > 0 && (
              <span className="ml-1 text-xs bg-red-500 text-white px-1.5 rounded-full font-bold">{dailyCompleted}</span>
            )}
            {activeTab === 'DAILY' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-yellow-500 to-orange-500"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('WEEKLY')}
            className={`px-6 py-3 font-bold transition-all relative ${
              activeTab === 'WEEKLY'
                ? 'text-white'
                : 'text-slate-500 hover:text-white'
            }`}
          >
            <CalendarIcon className="w-4 h-4 inline mr-1" />
            주간 미션
            {weeklyCompleted > 0 && (
              <span className="ml-1 text-xs bg-red-500 text-white px-1.5 rounded-full font-bold">{weeklyCompleted}</span>
            )}
            {activeTab === 'WEEKLY' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-yellow-500 to-orange-500"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('ACHIEVEMENT')}
            className={`px-6 py-3 font-bold transition-all relative ${
              activeTab === 'ACHIEVEMENT'
                ? 'text-white'
                : 'text-slate-500 hover:text-white'
            }`}
          >
            <StarIcon className="w-4 h-4 inline mr-1" />
            업적
            {achievementCompleted > 0 && (
              <span className="ml-1 text-xs bg-red-500 text-white px-1.5 rounded-full font-bold">{achievementCompleted}</span>
            )}
            {activeTab === 'ACHIEVEMENT' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-yellow-500 to-orange-500"></div>
            )}
          </button>
        </div>
      </div>

      {/* Mission List */}
      <div className="flex-1 overflow-y-auto p-6 space-y-3 scrollbar-hide">
        {sortedMissions.map(mission => {
          const progress = player.missionProgress.find(p => p.missionId === mission.id);
          const rawValue = GameLogic.getMissionProgress(mission, player.stats);
          const currentValue = Math.min(rawValue, mission.targetValue); // Cap at target
          const isCompleted = rawValue >= mission.targetValue;
          const isRewarded = progress?.isRewarded || false;
          const progressPercent = Math.min(100, (currentValue / mission.targetValue) * 100);

          const CategoryIcon = getCategoryIcon(mission.category);
          const categoryColor = getCategoryColor(mission.category);

          return (
            <div
              key={mission.id}
              className={`bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-xl p-4 transition-all ${
                isRewarded ? 'opacity-50' : 'hover:border-white/20'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Category Icon */}
                <div className={`w-12 h-12 rounded-xl ${categoryColor} flex items-center justify-center flex-shrink-0`}>
                  <CategoryIcon className="w-6 h-6" />
                </div>

                {/* Mission Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-white font-bold">{mission.name}</h3>
                      <p className="text-slate-400 text-sm">{mission.description}</p>
                    </div>
                    {isRewarded && (
                      <CheckCircleIcon className="w-6 h-6 text-green-400 flex-shrink-0" />
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span>진행도</span>
                      <span className="font-bold">
                        {formatCurrency(currentValue)} / {formatCurrency(mission.targetValue)}
                      </span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isCompleted
                            ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                            : 'bg-gradient-to-r from-blue-500 to-cyan-500'
                        }`}
                        style={{ width: `${progressPercent}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Rewards */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-sm">
                      {mission.reward.gold && (
                        <div className="flex items-center gap-1 text-yellow-400">
                          <span className="font-bold">💰 {formatCurrency(mission.reward.gold)}</span>
                        </div>
                      )}
                      {mission.reward.ruby && (
                        <div className="flex items-center gap-1 text-red-400">
                          <span className="font-bold">🔴 {formatCurrency(mission.reward.ruby)}</span>
                        </div>
                      )}
                      {mission.reward.protectionScrolls && (
                        <div className="flex items-center gap-1 text-blue-400">
                          <ShieldCheckIcon className="w-4 h-4" />
                          <span className="font-bold">{mission.reward.protectionScrolls}장</span>
                        </div>
                      )}
                    </div>

                    {/* Claim Button */}
                    {isCompleted && !isRewarded && (
                      <button
                        onClick={() => onClaimReward(mission.id)}
                        className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold rounded-lg transition-all hover:scale-105 active:scale-95"
                      >
                        보상 받기
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
