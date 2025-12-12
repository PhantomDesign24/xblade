/**
 * 게임 밸런스 시뮬레이터
 * 기존 코드를 수정하지 않고 독립적으로 실행
 *
 * 실행 방법:
 * npx tsx balance-simulator.ts
 */

import * as GameLogic from './services/gameLogic';
import { Sword, Artifact, Dungeon } from './types';

interface SimulationConfig {
    // 테스트할 파라미터
    attackScaling?: number;      // 공격력 스케일링 (기본: 1.25)
    defenseScaling?: number;     // 방어력 스케일링 (기본: 1.3)
    goldRewardScaling?: number;  // 골드 보상 스케일링 (기본: 1.5)
    enhanceCostScaling?: number; // 강화 비용 스케일링 (기본: 1.5)

    // 시뮬레이션 설정
    targetLevel: number;         // 목표 레벨
    artifactLevel: number;       // 유물 레벨
    simulationSpeed: number;     // 시뮬레이션 속도 (ms당 진행 시간)
}

interface SimulationResult {
    config: SimulationConfig;
    timeline: {
        level: number;
        timeElapsed: number;      // 걸린 시간 (초)
        totalGold: number;        // 총 골드
        enhanceAttempts: number;  // 총 강화 시도
        enhanceSuccess: number;   // 성공 횟수
        destroyed: number;        // 파괴된 검
    }[];
    dungeonProgress: {
        dungeonId: number;
        name: string;
        avgClearTime: number;     // 평균 클리어 시간 (초)
        goldPerSecond: number;    // 초당 골드
        difficulty: 'too_easy' | 'balanced' | 'too_hard';
    }[];
    finalStats: {
        totalTime: number;
        totalGoldSpent: number;
        totalEnhanceAttempts: number;
        successRate: number;
        averageProgressionRate: number; // 레벨당 걸린 시간
    };
    balanceScore: number;         // 밸런스 점수 (0-100, 높을수록 좋음)
}

class GameSimulator {
    private config: SimulationConfig;
    private sword: Sword;
    private gold: number = 0;
    private totalGoldEarned: number = 0;
    private enhanceAttempts: number = 0;
    private enhanceSuccess: number = 0;
    private destroyed: number = 0;
    private timeElapsed: number = 0;
    private timeline: any[] = [];
    private artifacts: Artifact[];

    constructor(config: SimulationConfig) {
        this.config = config;
        this.sword = GameLogic.createSword(0);
        this.artifacts = GameLogic.INITIAL_ARTIFACTS.map(a => ({ ...a, level: config.artifactLevel }));
    }

    /**
     * 던전에서 골드 획득 시뮬레이션
     */
    private simulateDungeonFarming(dungeon: Dungeon, duration: number): number {
        const structure = dungeon.structures[0]; // 첫 몹 기준

        // 유물 효과 계산
        const atkArtifact = this.artifacts.find(a => a.effectType === 'ATK_MULT');
        const goldArtifact = this.artifacts.find(a => a.effectType === 'GOLD_MULT');
        const atkMult = 1 + (atkArtifact ? GameLogic.getArtifactEffectValue(atkArtifact) / 100 : 0);
        const goldMult = 1 + (goldArtifact ? GameLogic.getArtifactEffectValue(goldArtifact) / 100 : 0);

        // 레벨 차이 페널티
        const levelPenalty = GameLogic.getLevelGapPenalty(this.sword.level, dungeon.minLevel);

        // 데미지 계산
        const rawAttack = this.sword.attack * atkMult;
        const damage = Math.max(1, rawAttack - structure.def) * levelPenalty;

        // 클리어 시간 계산
        const timeToKill = structure.maxHp / damage * this.sword.attackSpeed;
        const killsPerSecond = 1 / timeToKill;

        // 골드 획득
        const goldPerKill = structure.goldReward * goldMult;
        const goldEarned = goldPerKill * killsPerSecond * duration;

        return goldEarned;
    }

    /**
     * 최적의 던전 찾기
     */
    private findBestDungeon(): { dungeon: Dungeon; goldPerSecond: number } {
        let bestDungeon = GameLogic.DUNGEONS[0];
        let bestGoldPerSec = 0;

        for (const dungeon of GameLogic.DUNGEONS) {
            if (this.sword.level < dungeon.minLevel - 5) continue; // 너무 어려운 던전은 스킵

            const goldPerSec = this.simulateDungeonFarming(dungeon, 1);
            if (goldPerSec > bestGoldPerSec) {
                bestGoldPerSec = goldPerSec;
                bestDungeon = dungeon;
            }
        }

        return { dungeon: bestDungeon, goldPerSecond: bestGoldPerSec };
    }

    /**
     * 강화 시뮬레이션
     */
    private attemptEnhance(): boolean {
        const cost = GameLogic.getUpgradeCost(this.sword.level);

        if (this.gold < cost) return false;

        this.gold -= cost;
        this.enhanceAttempts++;

        const result = GameLogic.attemptEnhance(this.sword, false);

        if (result.destroyed) {
            this.destroyed++;
            this.sword = GameLogic.createSword(0); // 새 검 생성
            return false;
        }

        if (result.success) {
            this.sword = result.newSword;
            this.enhanceSuccess++;
            return true;
        }

        this.sword = result.newSword;
        return false;
    }

    /**
     * 타임라인 기록
     */
    private recordTimeline() {
        this.timeline.push({
            level: this.sword.level,
            timeElapsed: this.timeElapsed,
            totalGold: this.totalGoldEarned,
            enhanceAttempts: this.enhanceAttempts,
            enhanceSuccess: this.enhanceSuccess,
            destroyed: this.destroyed
        });
    }

    /**
     * 메인 시뮬레이션 루프
     */
    public async simulate(): Promise<SimulationResult> {
        console.log('\n🎮 게임 밸런스 시뮬레이션 시작...\n');
        console.log(`목표 레벨: ${this.config.targetLevel}`);
        console.log(`유물 레벨: ${this.config.artifactLevel}\n`);

        const dungeonStats = new Map<number, { totalTime: number; totalGold: number; count: number }>();

        // 초기 골드 지급
        this.gold = 10000;

        while (this.sword.level < this.config.targetLevel) {
            // 최적 던전 찾기
            const { dungeon, goldPerSecond } = this.findBestDungeon();

            // 던전 통계 기록
            if (!dungeonStats.has(dungeon.id)) {
                dungeonStats.set(dungeon.id, { totalTime: 0, totalGold: 0, count: 0 });
            }

            // 강화 비용 계산
            const upgradeCost = GameLogic.getUpgradeCost(this.sword.level);

            // 필요한 골드 모으기
            if (this.gold < upgradeCost) {
                const needed = upgradeCost - this.gold;
                const farmTime = needed / goldPerSecond;

                this.timeElapsed += farmTime;
                const goldEarned = this.simulateDungeonFarming(dungeon, farmTime);
                this.gold += goldEarned;
                this.totalGoldEarned += goldEarned;

                const stats = dungeonStats.get(dungeon.id)!;
                stats.totalTime += farmTime;
                stats.totalGold += goldEarned;
                stats.count++;
            }

            // 강화 시도
            const beforeLevel = this.sword.level;
            this.attemptEnhance();

            // 레벨업 시 기록
            if (this.sword.level > beforeLevel) {
                this.recordTimeline();

                if (this.sword.level % 10 === 0) {
                    console.log(`✅ 레벨 ${this.sword.level} 달성! (${Math.floor(this.timeElapsed / 60)}분 ${Math.floor(this.timeElapsed % 60)}초 경과)`);
                }
            }
        }

        console.log(`\n🎉 시뮬레이션 완료! 총 ${Math.floor(this.timeElapsed / 60)}분 소요\n`);

        // 던전별 분석
        const dungeonProgress = Array.from(dungeonStats.entries()).map(([dungeonId, stats]) => {
            const dungeon = GameLogic.DUNGEONS.find(d => d.id === dungeonId)!;
            const avgClearTime = stats.count > 0 ? stats.totalTime / stats.count : 0;
            const goldPerSecond = stats.totalTime > 0 ? stats.totalGold / stats.totalTime : 0;

            // 난이도 판단
            let difficulty: 'too_easy' | 'balanced' | 'too_hard' = 'balanced';
            if (goldPerSecond > 10000) difficulty = 'too_easy';
            if (goldPerSecond < 100) difficulty = 'too_hard';

            return {
                dungeonId,
                name: dungeon.name,
                avgClearTime,
                goldPerSecond,
                difficulty
            };
        });

        // 최종 통계
        const finalStats = {
            totalTime: this.timeElapsed,
            totalGoldSpent: this.totalGoldEarned - this.gold,
            totalEnhanceAttempts: this.enhanceAttempts,
            successRate: this.enhanceAttempts > 0 ? (this.enhanceSuccess / this.enhanceAttempts) * 100 : 0,
            averageProgressionRate: this.timeElapsed / this.config.targetLevel
        };

        // 밸런스 점수 계산
        const balanceScore = this.calculateBalanceScore(dungeonProgress, finalStats);

        return {
            config: this.config,
            timeline: this.timeline,
            dungeonProgress,
            finalStats,
            balanceScore
        };
    }

    /**
     * 밸런스 점수 계산 (0-100)
     */
    private calculateBalanceScore(dungeonProgress: any[], finalStats: any): number {
        let score = 100;

        // 1. 난이도 곡선 평가 (40점)
        const tooEasy = dungeonProgress.filter(d => d.difficulty === 'too_easy').length;
        const tooHard = dungeonProgress.filter(d => d.difficulty === 'too_hard').length;
        score -= (tooEasy + tooHard) * 5;

        // 2. 진행 속도 평가 (30점)
        const targetTime = this.config.targetLevel * 60; // 레벨당 1분 목표
        const timeDiff = Math.abs(finalStats.totalTime - targetTime);
        const timeScore = Math.max(0, 30 - (timeDiff / targetTime) * 30);
        score -= (30 - timeScore);

        // 3. 강화 성공률 평가 (30점)
        const idealSuccessRate = 70; // 70% 목표
        const successDiff = Math.abs(finalStats.successRate - idealSuccessRate);
        const successScore = Math.max(0, 30 - successDiff / 2);
        score -= (30 - successScore);

        return Math.max(0, Math.min(100, score));
    }
}

/**
 * 여러 설정을 테스트하고 최적값 찾기
 */
async function runBalanceTests() {
    console.log('═══════════════════════════════════════════════');
    console.log('    🎯 게임 밸런스 자동 테스트 시스템');
    console.log('═══════════════════════════════════════════════\n');

    const baseConfig: SimulationConfig = {
        targetLevel: 30,
        artifactLevel: 5,
        simulationSpeed: 1
    };

    const results: SimulationResult[] = [];

    // 기본 설정 테스트
    console.log('📊 기본 설정 테스트 중...\n');
    const simulator = new GameSimulator(baseConfig);
    const result = await simulator.simulate();
    results.push(result);

    // 결과 출력
    console.log('\n═══════════════════════════════════════════════');
    console.log('📈 시뮬레이션 결과');
    console.log('═══════════════════════════════════════════════\n');

    console.log(`⏱️  총 소요 시간: ${Math.floor(result.finalStats.totalTime / 60)}분 ${Math.floor(result.finalStats.totalTime % 60)}초`);
    console.log(`💰 총 골드 획득: ${result.finalStats.totalGoldSpent.toLocaleString()}`);
    console.log(`🔨 강화 시도: ${result.finalStats.totalEnhanceAttempts}회`);
    console.log(`✅ 성공률: ${result.finalStats.successRate.toFixed(1)}%`);
    console.log(`⭐ 밸런스 점수: ${result.balanceScore.toFixed(1)}/100\n`);

    console.log('🗺️  던전별 분석:');
    console.log('─────────────────────────────────────────────\n');

    result.dungeonProgress
        .sort((a, b) => a.dungeonId - b.dungeonId)
        .forEach(d => {
            const diffIcon = d.difficulty === 'too_easy' ? '😴' : d.difficulty === 'too_hard' ? '😰' : '✅';
            console.log(`${diffIcon} [${d.dungeonId}] ${d.name}`);
            console.log(`   초당 골드: ${d.goldPerSecond.toFixed(0)}`);
            console.log(`   난이도: ${d.difficulty}\n`);
        });

    console.log('─────────────────────────────────────────────');
    console.log('\n📊 레벨별 진행 상황:\n');

    result.timeline
        .filter((_, idx) => idx % 5 === 0 || idx === result.timeline.length - 1)
        .forEach(t => {
            const minutes = Math.floor(t.timeElapsed / 60);
            const seconds = Math.floor(t.timeElapsed % 60);
            console.log(`레벨 ${t.level.toString().padStart(2)}: ${minutes}분 ${seconds}초 경과 | 강화 ${t.enhanceAttempts}회 (성공 ${t.enhanceSuccess}회, 파괴 ${t.destroyed}회)`);
        });

    console.log('\n═══════════════════════════════════════════════');
    console.log('💡 밸런스 제안');
    console.log('═══════════════════════════════════════════════\n');

    if (result.balanceScore >= 80) {
        console.log('✅ 현재 밸런스가 매우 좋습니다!');
    } else if (result.balanceScore >= 60) {
        console.log('⚠️  일부 조정이 필요합니다.');

        const tooEasy = result.dungeonProgress.filter(d => d.difficulty === 'too_easy');
        const tooHard = result.dungeonProgress.filter(d => d.difficulty === 'too_hard');

        if (tooEasy.length > 0) {
            console.log(`\n📉 너무 쉬운 던전: ${tooEasy.map(d => d.name).join(', ')}`);
            console.log('   → 몬스터 방어력을 높이거나 보상을 줄이세요');
        }

        if (tooHard.length > 0) {
            console.log(`\n📈 너무 어려운 던전: ${tooHard.map(d => d.name).join(', ')}`);
            console.log('   → 몬스터 방어력을 낮추거나 보상을 늘리세요');
        }
    } else {
        console.log('❌ 밸런스 조정이 크게 필요합니다!');
        console.log('\n권장 사항:');

        if (result.finalStats.successRate < 50) {
            console.log('• 강화 성공률이 너무 낮습니다 → 강화 확률을 높이세요');
        } else if (result.finalStats.successRate > 85) {
            console.log('• 강화 성공률이 너무 높습니다 → 강화 확률을 낮추세요');
        }

        if (result.finalStats.averageProgressionRate > 120) {
            console.log('• 진행 속도가 너무 느립니다 → 골드 보상을 늘리거나 강화 비용을 줄이세요');
        } else if (result.finalStats.averageProgressionRate < 30) {
            console.log('• 진행 속도가 너무 빠릅니다 → 골드 보상을 줄이거나 강화 비용을 늘리세요');
        }
    }

    console.log('\n═══════════════════════════════════════════════\n');
}

// 실행
runBalanceTests().catch(console.error);
