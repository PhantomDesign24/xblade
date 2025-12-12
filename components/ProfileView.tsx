import React, { useState } from 'react';
import { UserIcon, CheckIcon, LockClosedIcon } from '@heroicons/react/24/solid';
import * as BadgeService from '../services/badges';
import { PlayerState } from '../types';

interface ProfileViewProps {
    player: PlayerState;
    authToken: string;
    onBadgeChange: (badgeId: string | null) => void;
}

export default function ProfileView({ player, authToken, onBadgeChange }: ProfileViewProps) {
    const [isChanging, setIsChanging] = useState(false);

    const handleSelectBadge = async (badgeId: string | null) => {
        setIsChanging(true);
        try {
            const res = await fetch('/api/profile/badge', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authToken}`
                },
                body: JSON.stringify({ badgeId })
            });
            if (res.ok) {
                onBadgeChange(badgeId);
            }
        } catch (err) {
            console.error('Failed to change badge:', err);
        } finally {
            setIsChanging(false);
        }
    };

    const categories = [
        { key: 'LEVEL', name: '강화 마스터', badges: BadgeService.getBadgesByCategory('LEVEL') },
        { key: 'MONSTER', name: '몬스터 헌터', badges: BadgeService.getBadgesByCategory('MONSTER') },
        { key: 'BOSS', name: '보스 킬러', badges: BadgeService.getBadgesByCategory('BOSS') },
        { key: 'GOLD', name: '부의 화신', badges: BadgeService.getBadgesByCategory('GOLD') },
        { key: 'RUBY', name: '루비 수집가', badges: BadgeService.getBadgesByCategory('RUBY') },
        { key: 'COLLECTOR', name: '검 컬렉터', badges: BadgeService.getBadgesByCategory('COLLECTOR') },
        { key: 'ENHANCE', name: '강화 광신도', badges: BadgeService.getBadgesByCategory('ENHANCE') },
        { key: 'PLAYTIME', name: '접속의 전설', badges: BadgeService.getBadgesByCategory('PLAYTIME') },
        { key: 'SPECIAL', name: '특별 칭호', badges: BadgeService.getBadgesByCategory('SPECIAL') },
    ];

    const formatPlayTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600);
        return `${hours}시간`;
    };

    return (
        <div className="flex-1 overflow-y-auto p-6 pb-24 bg-gradient-to-b from-slate-900 via-slate-950 to-black">
            <div className="max-w-4xl mx-auto">
                <div className="mb-6">
                    <h1 className="text-3xl font-black text-white mb-2">프로필 & 칭호</h1>
                    <p className="text-slate-400 text-sm">획득한 칭호를 선택하여 장착하세요</p>
                </div>

                <div className="bg-slate-900/80 border border-white/20 rounded-2xl p-6 mb-6 backdrop-blur-sm">
                    <h3 className="text-sm font-bold text-slate-400 mb-3">현재 장착 칭호</h3>
                    {player.selectedBadge ? (
                        <div className="flex items-center gap-3">
                            <div className="text-4xl">{BadgeService.getBadgeById(player.selectedBadge)?.icon}</div>
                            <div>
                                <div className="text-xl font-bold text-white">{BadgeService.getBadgeById(player.selectedBadge)?.name}</div>
                                <div className="text-sm text-slate-400">{BadgeService.getBadgeById(player.selectedBadge)?.description}</div>
                            </div>
                            <button
                                onClick={() => handleSelectBadge(null)}
                                disabled={isChanging}
                                className="ml-auto bg-red-600/20 hover:bg-red-600/30 text-red-400 px-4 py-2 rounded-lg text-sm font-bold transition-all"
                            >
                                해제
                            </button>
                        </div>
                    ) : (
                        <div className="text-slate-500 text-center py-4">칭호를 선택해주세요</div>
                    )}
                </div>

                <div className="bg-slate-900/80 border border-white/20 rounded-2xl p-6 mb-6 backdrop-blur-sm">
                    <h3 className="text-sm font-bold text-slate-400 mb-3">통계</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                        <div><span className="text-slate-400">플레이 타임:</span> <span className="text-white font-bold">{formatPlayTime(player.stats.totalPlayTime)}</span></div>
                        <div><span className="text-slate-400">최고 레벨:</span> <span className="text-white font-bold">+{player.stats.maxLevelEverAchieved}</span></div>
                        <div><span className="text-slate-400">획득 칭호:</span> <span className="text-yellow-400 font-bold">{player.earnedBadges.length}개</span></div>
                    </div>
                </div>

                <div className="space-y-4">
                    {categories.map(category => {
                        const earnedInCategory = category.badges.filter(b => player.earnedBadges.includes(b.id));
                        return (
                            <div key={category.key} className="bg-slate-900/80 border border-white/20 rounded-2xl p-4 backdrop-blur-sm">
                                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                    {category.name}
                                    <span className="text-xs text-slate-500">({earnedInCategory.length}/{category.badges.length})</span>
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {category.badges.map(badge => {
                                        const isEarned = player.earnedBadges.includes(badge.id);
                                        const isSelected = player.selectedBadge === badge.id;
                                        return (
                                            <button
                                                key={badge.id}
                                                onClick={() => isEarned && handleSelectBadge(badge.id)}
                                                disabled={!isEarned || isChanging}
                                                className={`p-3 rounded-xl border transition-all text-left ${
                                                    isSelected
                                                        ? 'bg-blue-600/30 border-blue-400 ring-2 ring-blue-400'
                                                        : isEarned
                                                        ? 'bg-slate-800/50 border-white/10 hover:bg-slate-700 active:scale-95'
                                                        : 'bg-slate-900/30 border-slate-700 opacity-50 cursor-not-allowed'
                                                }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="text-3xl">{badge.icon}</div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2">
                                                            <span className={`font-bold ${isEarned ? 'text-white' : 'text-slate-600'}`}>
                                                                {badge.name}
                                                            </span>
                                                            {isSelected && <CheckIcon className="w-4 h-4 text-blue-400" />}
                                                            {!isEarned && <LockClosedIcon className="w-4 h-4 text-slate-600" />}
                                                        </div>
                                                        <div className={`text-xs ${isEarned ? 'text-slate-400' : 'text-slate-600'}`}>
                                                            {badge.description}
                                                        </div>
                                                    </div>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
