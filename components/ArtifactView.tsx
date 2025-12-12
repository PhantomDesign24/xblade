import React from 'react';
import { Artifact, PlayerState } from '../types';
import * as GameLogic from '../services/gameLogic';
import { BeakerIcon, FireIcon, CurrencyDollarIcon, SparklesIcon, ChevronUpIcon } from '@heroicons/react/24/solid';

interface ArtifactViewProps {
    player: PlayerState;
    onUpgrade: (artifact: Artifact, amount: number) => void;
}

export default function ArtifactView({ player, onUpgrade }: ArtifactViewProps) {
    const getIcon = (name: string) => {
        switch(name) {
            case 'FireIcon': return <FireIcon className="w-6 h-6 text-red-500"/>;
            case 'CurrencyDollarIcon': return <CurrencyDollarIcon className="w-6 h-6 text-yellow-500"/>;
            case 'SparklesIcon': return <SparklesIcon className="w-6 h-6 text-purple-500"/>;
            default: return <BeakerIcon className="w-6 h-6 text-slate-500"/>;
        }
    };

    return (
        <div className="flex-1 bg-slate-950 p-6 overflow-y-auto relative pb-24">
             {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-900/10 blur-[120px] pointer-events-none"></div>

            <h2 className="text-2xl font-black text-white mb-2 flex items-center gap-2 relative z-10">
                <BeakerIcon className="w-8 h-8 text-purple-500"/>
                ANCIENT ARTIFACTS
            </h2>
            <p className="text-slate-500 text-xs mb-6 relative z-10">
                고대 유물을 강화하여 영구적인 능력치를 획득하세요. 강화 수치는 초기화되지 않습니다.
            </p>

            <div className="space-y-4 relative z-10">
                {player.artifacts.map(art => {
                    const cost1 = GameLogic.getArtifactCost(art);
                    // Approximation for x10 cost (simple loop sum in logic, but for UI just show 1x or logic for 10x)
                    // Let's simplified display: Show 1x cost, buttons handle logic
                    const currentEffect = GameLogic.getArtifactEffectValue(art);
                    const nextEffect = (art.level + 1) * art.baseEffect;
                    
                    const canAfford1 = player.ruby >= cost1;
                    const isMax = art.level >= art.maxLevel;

                    return (
                        <div key={art.id} className="bg-slate-900/80 border border-purple-500/20 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center shadow-lg backdrop-blur-sm">
                            <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center border border-white/5 shrink-0">
                                {getIcon(art.icon)}
                            </div>
                            
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-white font-bold text-lg flex items-center justify-center md:justify-start gap-2">
                                    {art.name} <span className="text-xs bg-purple-900 text-purple-300 px-2 py-0.5 rounded-full">Lv.{art.level}</span>
                                </h3>
                                <p className="text-slate-400 text-xs mb-2">{art.description}</p>
                                <div className="text-sm font-mono text-green-400 font-bold">
                                    Current: +{currentEffect}% <span className="text-slate-600">→</span> Next: +{nextEffect}%
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 w-full md:w-auto">
                                <button 
                                    onClick={() => onUpgrade(art, 1)}
                                    disabled={!canAfford1 || isMax}
                                    className={`px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95
                                        ${isMax 
                                            ? 'bg-slate-800 text-slate-500 border border-white/5 cursor-not-allowed'
                                            : canAfford1 
                                                ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_15px_rgba(147,51,234,0.3)]' 
                                                : 'bg-slate-800 text-slate-500 border border-white/5 cursor-not-allowed'
                                        }
                                    `}
                                >
                                    {isMax ? (
                                        <span>MAX LEVEL</span>
                                    ) : (
                                        <>
                                            <ChevronUpIcon className="w-4 h-4"/>
                                            <span>Upgrade</span>
                                            <span className="text-xs font-normal opacity-70 ml-1">({cost1.toLocaleString()} Ruby)</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}