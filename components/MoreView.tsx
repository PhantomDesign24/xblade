import React from 'react';
import {
    ShoppingBagIcon,
    BeakerIcon,
    TrophyIcon,
    ArrowRightOnRectangleIcon,
    ShieldExclamationIcon,
    ArrowDownTrayIcon,
    UserIcon
} from '@heroicons/react/24/solid';

interface MoreViewProps {
    onNavigate: (location: 'ARTIFACT' | 'MISSION' | 'ADMIN' | 'PROFILE') => void;
    onLogout: () => void;
    onSave: () => Promise<void>;
    isAdmin: boolean;
    missionBadgeCount: number;
    isSaving: boolean;
}

export default function MoreView({ onNavigate, onLogout, onSave, isAdmin, missionBadgeCount, isSaving }: MoreViewProps) {
    return (
        <div className="flex-1 overflow-y-auto p-6 pb-24">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-black text-white mb-6 text-center">더보기</h1>

                <div className="grid grid-cols-1 gap-4">
                    {/* 프로필 */}
                    <MenuButton
                        icon={<UserIcon className="w-8 h-8"/>}
                        title="프로필 & 칭호"
                        description="칭호를 확인하고 변경하세요"
                        onClick={() => onNavigate('PROFILE')}
                        color="blue"
                    />

                    {/* 유물 */}
                    <MenuButton
                        icon={<BeakerIcon className="w-8 h-8"/>}
                        title="유물"
                        description="강력한 유물로 능력치를 강화하세요"
                        onClick={() => onNavigate('ARTIFACT')}
                        color="purple"
                    />

                    {/* 미션 */}
                    <MenuButton
                        icon={<TrophyIcon className={`w-8 h-8 ${missionBadgeCount > 0 ? 'text-yellow-400' : ''}`}/>}
                        title="미션"
                        description="일일/주간 미션을 완료하고 보상을 받으세요"
                        onClick={() => onNavigate('MISSION')}
                        color="yellow"
                        badge={missionBadgeCount}
                    />

                    {/* 관리자 (관리자만) */}
                    {isAdmin && (
                        <MenuButton
                            icon={<ShieldExclamationIcon className="w-8 h-8"/>}
                            title="관리자"
                            description="게임 관리 및 설정"
                            onClick={() => onNavigate('ADMIN')}
                            color="red"
                        />
                    )}

                    {/* 구분선 */}
                    <div className="border-t border-white/10 my-2"></div>

                    {/* 수동 저장 */}
                    <MenuButton
                        icon={<ArrowDownTrayIcon className={`w-8 h-8 ${isSaving ? 'animate-bounce' : ''}`}/>}
                        title={isSaving ? "저장 중..." : "수동 저장"}
                        description="현재 게임 진행 상황을 즉시 저장합니다"
                        onClick={onSave}
                        color="green"
                        disabled={isSaving}
                    />

                    {/* 로그아웃 */}
                    <MenuButton
                        icon={<ArrowRightOnRectangleIcon className="w-8 h-8"/>}
                        title="로그아웃"
                        description="게임을 종료하고 로그아웃합니다"
                        onClick={onLogout}
                        color="gray"
                    />
                </div>
            </div>
        </div>
    );
}

interface MenuButtonProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    onClick: () => void;
    color: 'blue' | 'purple' | 'yellow' | 'red' | 'gray' | 'green';
    badge?: number;
    disabled?: boolean;
}

function MenuButton({ icon, title, description, onClick, color, badge, disabled }: MenuButtonProps) {
    const colorClasses = {
        blue: 'from-blue-600/20 to-blue-900/20 border-blue-500/30 hover:border-blue-400/50',
        purple: 'from-purple-600/20 to-purple-900/20 border-purple-500/30 hover:border-purple-400/50',
        yellow: 'from-yellow-600/20 to-yellow-900/20 border-yellow-500/30 hover:border-yellow-400/50',
        red: 'from-red-600/20 to-red-900/20 border-red-500/30 hover:border-red-400/50',
        gray: 'from-slate-600/20 to-slate-900/20 border-slate-500/30 hover:border-slate-400/50',
        green: 'from-green-600/20 to-green-900/20 border-green-500/30 hover:border-green-400/50'
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`relative bg-gradient-to-br ${colorClasses[color]} border backdrop-blur-sm rounded-2xl p-6 transition-all hover:scale-[1.02] active:scale-95 flex items-center gap-4 text-left group disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100`}
        >
            <div className="text-white/80 group-hover:text-white transition-colors">
                {icon}
            </div>
            <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
                <p className="text-sm text-slate-400">{description}</p>
            </div>
            {badge !== undefined && badge > 0 && (
                <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
                    {badge}
                </div>
            )}
        </button>
    );
}
