import React, { useState, useEffect } from 'react';
import ThreeDSword from './ThreeDSword';
import SkillEffects from './SkillEffects';
import { SparklesIcon, UserIcon, KeyIcon, IdentificationIcon, UsersIcon, FireIcon, TrophyIcon, BeakerIcon } from '@heroicons/react/24/solid';
import { io, Socket } from 'socket.io-client';

interface LoginViewProps {
    onLogin: (token: string, nickname: string, username: string, gameData: any) => void;
}

interface GameStats {
    totalUsers: number;
    totalSwords: number;
    onlineNow: number;
    highestCP: number;
}

interface Activity {
    username: string;
    message?: string;
    type?: 'ACTION' | 'ENHANCE';
    timestamp?: number;
}

const SKILL_NAMES = ['공허베기', '맹독구름', '대지분쇄', '썬더볼트', '버서커의 광기'];

export default function LoginView({ onLogin }: LoginViewProps) {
    const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [nickname, setNickname] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [swordLevel, setSwordLevel] = useState(1);
    const [currentSkill, setCurrentSkill] = useState('');
    const [showSkillEffect, setShowSkillEffect] = useState(false);

    // Real-time game data
    const [gameStats, setGameStats] = useState<GameStats>({
        totalUsers: 0,
        totalSwords: 0,
        onlineNow: 0,
        highestCP: 0
    });
    const [recentActivities, setRecentActivities] = useState<Activity[]>([]);
    const [socket, setSocket] = useState<Socket | null>(null);

    // Animate sword level (slower)
    useEffect(() => {
        const interval = setInterval(() => {
            setSwordLevel(prev => (prev >= 60 ? 1 : prev + 1));
        }, 500); // Slower: 500ms

        return () => clearInterval(interval);
    }, []);

    // Cycle through skill effects
    useEffect(() => {
        let skillIndex = 0;

        const showNextSkill = () => {
            setCurrentSkill(SKILL_NAMES[skillIndex]);
            setShowSkillEffect(true);
            skillIndex = (skillIndex + 1) % SKILL_NAMES.length;
        };

        // Show first skill after 1 second
        const initialTimer = setTimeout(showNextSkill, 1000);

        // Then show skills every 4 seconds
        const interval = setInterval(showNextSkill, 4000);

        return () => {
            clearTimeout(initialTimer);
            clearInterval(interval);
        };
    }, []);

    // Fetch initial game stats
    useEffect(() => {
        fetch('/api/game-stats')
            .then(res => res.json())
            .then(data => {
                if (data.stats) setGameStats(data.stats);
                if (data.activities) setRecentActivities(data.activities);
            })
            .catch(err => console.error('Failed to fetch game stats:', err));

        // Connect to socket for real-time updates
        const newSocket = io('/', { reconnection: true });

        newSocket.on('connect', () => {
            console.log('Connected to game server');
            // Register as guest (not logged in)
            newSocket.emit('guest_connected');
        });

        newSocket.on('online_count', (count: number) => {
            setGameStats(prev => ({ ...prev, onlineNow: count }));
        });

        newSocket.on('player_action', (data: { username: string; message: string; type: 'ACTION' | 'ENHANCE' }) => {
            if (data?.message && data?.username) {
                setRecentActivities(prev => [
                    { username: data.username, message: data.message, type: data.type, timestamp: Date.now() },
                    ...prev.slice(0, 19) // Keep last 20 activities
                ]);
            }
        });

        setSocket(newSocket);

        return () => {
            newSocket.disconnect();
        };
    }, []);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg("");
        setSuccessMsg("");
        setLoading(true);

        try {
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password, nickname })
            });
            const data = await res.json();

            if (res.ok) {
                setSuccessMsg("✅ 계정이 생성되었습니다! 이제 로그인해주세요.");
                setPassword("");
                setTimeout(() => {
                    setMode('LOGIN');
                    setSuccessMsg("");
                }, 2000);
            } else {
                setErrorMsg(data.error || "회원가입 실패");
            }
        } catch (err) {
            setErrorMsg("서버에 연결할 수 없습니다.");
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg("");
        setLoading(true);

        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();

            if (res.ok) {
                // Notify server that guest is now logged in
                if (socket) {
                    socket.emit('guest_disconnected');
                }
                onLogin(data.token, data.nickname, data.username, data.gameData);
            } else {
                setErrorMsg(data.error || "로그인 실패");
            }
        } catch (err) {
            setErrorMsg("서버에 연결할 수 없습니다.");
        } finally {
            setLoading(false);
        }
    };

    const formatNumber = (num: number) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-black relative overflow-y-auto overflow-x-hidden">
            {/* YouTube Background Video */}
            <div className="fixed inset-0 w-full h-full overflow-hidden">
                <iframe
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.77vh] h-[56.25vw] min-w-full min-h-full"
                    src="https://www.youtube.com/embed/9E6IxYt7Pj0?autoplay=1&mute=1&loop=1&playlist=9E6IxYt7Pj0&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1"
                    title="Background Video"
                    frameBorder="0"
                    allow="autoplay; encrypted-media"
                />
                <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]"></div>
            </div>

            {/* Particle Effect */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(50)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-blue-400 rounded-full animate-float-particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${3 + Math.random() * 4}s`,
                            opacity: 0.3 + Math.random() * 0.5
                        }}
                    />
                ))}
            </div>

            {/* Content Container - SWAPPED SIDES */}
            <div className="relative z-10 w-full min-h-screen lg:h-screen flex flex-col lg:flex-row items-center justify-center gap-4 p-4 sm:p-6 py-8 max-w-7xl mx-auto">

                {/* Mobile Stats (Above login on mobile) */}
                <div className="lg:hidden w-full max-w-md order-1 mb-6">
                    <div className="bg-black/50 backdrop-blur-2xl border border-white/30 rounded-2xl p-4 shadow-xl">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <h3 className="text-xs font-bold text-white">게임 현황</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <MobileStatCard icon={<UsersIcon className="w-4 h-4"/>} label="총 유저" value={gameStats.totalUsers} />
                            <MobileStatCard icon={<FireIcon className="w-4 h-4"/>} label="현재 접속" value={gameStats.onlineNow} color="green" pulse />
                            <MobileStatCard icon={<BeakerIcon className="w-4 h-4"/>} label="총 검" value={formatNumber(gameStats.totalSwords)} color="purple" />
                            <MobileStatCard icon={<TrophyIcon className="w-4 h-4"/>} label="최고 CP" value={formatNumber(gameStats.highestCP)} color="yellow" />
                        </div>
                    </div>
                </div>

                {/* LEFT SIDE: Login Form */}
                <div className="flex flex-col items-center justify-center gap-3 w-full lg:w-auto order-2 lg:order-1 flex-1 max-w-xl lg:h-[85vh]">
                    {/* Logo */}
                    <div className="flex flex-col items-center animate-float-smooth">
                        <div className="relative -mb-6 transform scale-[0.6] sm:scale-[0.65] md:scale-[0.7] filter drop-shadow-[0_0_60px_rgba(59,130,246,0.9)]">
                            <ThreeDSword level={swordLevel} isEnhancing={true} isAttacking={false} />
                            <div className="absolute inset-0 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
                            {/* Skill Effects */}
                            {showSkillEffect && currentSkill && (
                                <div className="absolute inset-0 transform scale-[2]">
                                    <SkillEffects
                                        skillName={currentSkill}
                                        onComplete={() => setShowSkillEffect(false)}
                                        isMobile={false}
                                    />
                                </div>
                            )}
                        </div>

                        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-blue-200 via-blue-400 to-blue-700 tracking-tighter relative">
                            Xblade
                            <div className="absolute inset-0 bg-gradient-to-b from-blue-400 to-blue-600 opacity-50 blur-3xl"></div>
                        </h1>
                        <div className="flex items-center gap-2 mt-3">
                            <SparklesIcon className="w-4 h-4 text-yellow-400 animate-pulse" />
                            <p className="text-slate-200 text-base font-semibold tracking-wide">무한한 강화의 세계</p>
                            <SparklesIcon className="w-4 h-4 text-yellow-400 animate-pulse" style={{ animationDelay: '0.5s' }} />
                        </div>
                    </div>

                    {/* Login Form */}
                    <div className="w-full max-w-md">
                        <div className="bg-black/50 border border-white/30 backdrop-blur-3xl rounded-3xl p-7 shadow-[0_0_80px_rgba(59,130,246,0.3)] min-h-[380px] flex flex-col">

                            {/* Tabs */}
                            <div className="flex mb-5 bg-black/50 rounded-xl p-1.5 border border-white/10">
                                <button
                                    onClick={() => { setMode('LOGIN'); setErrorMsg(""); setSuccessMsg(""); }}
                                    className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all duration-300 ${mode === 'LOGIN' ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-600/50 scale-105' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                                >
                                    로그인
                                </button>
                                <button
                                    onClick={() => { setMode('REGISTER'); setErrorMsg(""); setSuccessMsg(""); }}
                                    className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all duration-300 ${mode === 'REGISTER' ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white shadow-lg shadow-purple-600/50 scale-105' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                                >
                                    회원가입
                                </button>
                            </div>

                            <form onSubmit={mode === 'LOGIN' ? handleLogin : handleRegister} className="flex flex-col gap-4">
                                {/* Username */}
                                <div className="relative group">
                                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-400 transition-colors" />
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        placeholder={mode === 'LOGIN' ? "아이디" : "아이디 (영문/숫자)"}
                                        className="w-full bg-black/70 border border-white/20 rounded-xl py-4 pl-12 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all"
                                        required
                                        minLength={4}
                                    />
                                </div>

                                {/* Password */}
                                <div className="relative group">
                                    <KeyIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-400 transition-colors" />
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder={mode === 'LOGIN' ? "비밀번호" : "비밀번호 (6자 이상)"}
                                        className="w-full bg-black/70 border border-white/20 rounded-xl py-4 pl-12 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all"
                                        required
                                        minLength={mode === 'REGISTER' ? 6 : undefined}
                                    />
                                </div>

                                {/* Nickname (Register Only) */}
                                {mode === 'REGISTER' && (
                                    <div className="relative group animate-slideIn">
                                        <IdentificationIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-purple-400 transition-colors" />
                                        <input
                                            type="text"
                                            value={nickname}
                                            onChange={(e) => setNickname(e.target.value)}
                                            placeholder="닉네임 (게임 내 표시)"
                                            className="w-full bg-black/70 border border-white/20 rounded-xl py-4 pl-12 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all"
                                            maxLength={12}
                                            minLength={2}
                                            required
                                        />
                                    </div>
                                )}

                                {/* Success Message */}
                                {successMsg && (
                                    <div className="text-green-400 text-xs text-center font-bold bg-green-500/20 py-3 rounded-xl animate-slideIn border border-green-500/40">
                                        {successMsg}
                                    </div>
                                )}

                                {/* Error Message */}
                                {errorMsg && (
                                    <div className="text-red-400 text-xs text-center font-bold bg-red-500/20 py-3 rounded-xl animate-slideIn border border-red-500/40">
                                        {errorMsg}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`w-full mt-2 font-black py-4 rounded-xl shadow-2xl transition-all duration-300 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 text-base relative overflow-hidden group
                                        ${mode === 'LOGIN'
                                            ? 'bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-600/50'
                                            : 'bg-gradient-to-r from-purple-600 via-purple-500 to-pink-600 hover:from-purple-500 hover:to-pink-500 shadow-purple-600/50'}
                                        text-white
                                    `}
                                >
                                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                    <span className="relative z-10">{loading ? '처리 중...' : (mode === 'LOGIN' ? 'GAME START' : '계정 생성')}</span>
                                    {!loading && <SparklesIcon className="w-5 h-5 text-yellow-300 relative z-10 animate-pulse" />}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE: Game Activity Feed (MOVED TO RIGHT) */}
                <div className="hidden lg:flex flex-col gap-3 flex-1 max-w-md order-3 lg:order-2 h-[85vh]">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 gap-2 flex-shrink-0">
                        <StatCard icon={<UsersIcon className="w-6 h-6"/>} label="총 유저" value={gameStats.totalUsers} />
                        <StatCard icon={<BeakerIcon className="w-6 h-6"/>} label="총 검 개수" value={formatNumber(gameStats.totalSwords)} color="purple" />
                        <StatCard icon={<FireIcon className="w-6 h-6"/>} label="현재 접속" value={gameStats.onlineNow} color="green" pulse />
                        <StatCard icon={<TrophyIcon className="w-6 h-6"/>} label="최고 전투력" value={formatNumber(gameStats.highestCP)} color="yellow" />
                    </div>

                    {/* Activity Feed */}
                    <div className="flex-1 bg-black/50 backdrop-blur-2xl border border-white/20 rounded-3xl p-5 shadow-2xl flex flex-col min-h-0">
                        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2 flex-shrink-0">
                            <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-ping"></div>
                            <div className="w-2.5 h-2.5 bg-green-400 rounded-full absolute animate-pulse"></div>
                            <span className="ml-2">실시간 활동</span>
                        </h3>
                        <div className="flex-1 overflow-y-auto space-y-2 pr-2 min-h-0 custom-scrollbar">
                            {recentActivities.length === 0 ? (
                                <p className="text-slate-500 text-xs text-center py-8">활동 대기 중...</p>
                            ) : (
                                recentActivities.map((activity, idx) => (
                                    <div key={idx} className="text-xs text-slate-300 bg-white/10 rounded-xl p-3 animate-slideIn border border-white/10 hover:bg-white/15 transition-all">
                                        <span className="text-blue-400 font-bold">{activity.username}</span>
                                        <span className="text-slate-500 mx-1.5">•</span>
                                        <span className="text-slate-200">{activity.message}</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

            </div>

            <style>{`
                @keyframes float-smooth {
                    0%, 100% { transform: translateY(0) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(2deg); }
                }
                .animate-float-smooth {
                    animation: float-smooth 6s ease-in-out infinite;
                }
                @keyframes slideIn {
                    from { opacity: 0; transform: translateY(-15px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-slideIn {
                    animation: slideIn 0.4s ease-out;
                }
                @keyframes float-particle {
                    0% { transform: translateY(0) translateX(0); opacity: 0; }
                    10% { opacity: 0.5; }
                    90% { opacity: 0.5; }
                    100% { transform: translateY(-100vh) translateX(20px); opacity: 0; }
                }
                .animate-float-particle {
                    animation: float-particle 7s linear infinite;
                }

                /* Custom Scrollbar */
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(0, 0, 0, 0.2);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.2);
                    border-radius: 10px;
                    transition: background 0.3s;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(255, 255, 255, 0.4);
                }
                .custom-scrollbar {
                    scrollbar-width: thin;
                    scrollbar-color: rgba(255, 255, 255, 0.2) rgba(0, 0, 0, 0.2);
                }
            `}</style>
        </div>
    );
}

interface StatCardProps {
    icon: React.ReactNode;
    label: string;
    value: number | string;
    color?: 'blue' | 'green' | 'yellow' | 'purple';
    pulse?: boolean;
}

function StatCard({ icon, label, value, color = 'slate', pulse }: StatCardProps) {
    const colorClasses = {
        blue: 'from-blue-600/30 to-blue-900/30 border-blue-500/40 text-blue-300',
        green: 'from-green-600/30 to-green-900/30 border-green-500/40 text-green-300',
        yellow: 'from-yellow-600/30 to-yellow-900/30 border-yellow-500/40 text-yellow-300',
        purple: 'from-purple-600/30 to-purple-900/30 border-purple-500/40 text-purple-300',
        slate: 'from-slate-600/30 to-slate-900/30 border-slate-500/40 text-slate-300'
    };

    return (
        <div className={`bg-gradient-to-br ${colorClasses[color]} border backdrop-blur-2xl rounded-2xl p-4 hover:scale-105 transition-transform duration-300 shadow-xl`}>
            <div className="flex items-center gap-2 mb-2">
                <div className={pulse ? 'animate-pulse' : ''}>{icon}</div>
                <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wide">{label}</span>
            </div>
            <div className="text-3xl font-black text-white">{typeof value === 'number' ? value.toLocaleString() : value}</div>
        </div>
    );
}

function MobileStatCard({ icon, label, value, color = 'slate', pulse }: StatCardProps) {
    const colorClasses = {
        blue: 'from-blue-600/20 to-blue-900/20 border-blue-500/30',
        green: 'from-green-600/20 to-green-900/20 border-green-500/30',
        yellow: 'from-yellow-600/20 to-yellow-900/20 border-yellow-500/30',
        purple: 'from-purple-600/20 to-purple-900/20 border-purple-500/30',
        slate: 'from-slate-600/20 to-slate-900/20 border-slate-500/30'
    };

    return (
        <div className={`bg-gradient-to-br ${colorClasses[color]} border backdrop-blur-xl rounded-xl p-2.5`}>
            <div className="flex items-center gap-1.5 mb-1">
                <div className={pulse ? 'animate-pulse' : ''}>{icon}</div>
                <span className="text-[9px] text-slate-400 uppercase font-bold">{label}</span>
            </div>
            <div className="text-base font-black text-white">{typeof value === 'number' ? value.toLocaleString() : value}</div>
        </div>
    );
}
