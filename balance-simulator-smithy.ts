/**
 * 대장간 시스템 밸런스 시뮬레이터
 * - 40강까지 강화 가능
 * - 동시에 여러 검 강화 (대장간 시스템)
 *
 * 실행 방법:
 * npx tsx balance-simulator-smithy.ts
 */

import * as GameLogic from './services/gameLogic';
import { Sword, Artifact, Dungeon, Deployment, ZoneState } from './types';

interface SimConfig {
    targetLevel: number;
    maxSimulationTime: number; // seconds
    concurrentEnhanceSlots: number; // 동시 강화 슬롯 개수
}

interface SimState {
    swords: Sword[];
    gold: number;
    ruby: number;
    protectionScrolls: number;
    artifacts: Artifact[];
    deployments: Deployment[];
    zoneStates: ZoneState[];
}

interface SimStats {
    timeElapsed: number; // seconds
    goldEarned: number;
    rubyEarned: number;
    goldSpent: number;
    enhanceAttempts: number;
    enhanceSuccess: number;
    swordsDestroyed: number;
    monsterKills: number;
}

class SmithySimulator {
    private config: SimConfig;
    private state: SimState;
    private stats: SimStats;
    private time: number = 0; // milliseconds

    constructor(config: SimConfig) {
        this.config = config;

        // 실제 게임 시작 조건
        this.state = {
            swords: [GameLogic.createSword(0), GameLogic.createSword(0)],
            gold: 0,
            ruby: 3000, // 이벤트 보상
            protectionScrolls: 0,
            artifacts: GameLogic.INITIAL_ARTIFACTS.map(a => ({ ...a, level: 1 })),
            deployments: [],
            zoneStates: []
        };

        this.stats = {
            timeElapsed: 0,
            goldEarned: 0,
            rubyEarned: 0,
            goldSpent: 0,
            enhanceAttempts: 0,
            enhanceSuccess: 0,
            swordsDestroyed: 0,
            monsterKills: 0
        };
    }

    private getArtifactMultipliers() {
        const atkArtifact = this.state.artifacts.find(a => a.effectType === 'ATK_MULT');
        const goldArtifact = this.state.artifacts.find(a => a.effectType === 'GOLD_MULT');
        const critArtifact = this.state.artifacts.find(a => a.effectType === 'CRIT_DMG_ADD');

        return {
            atkMult: 1 + (atkArtifact ? GameLogic.getArtifactEffectValue(atkArtifact) / 100 : 0),
            goldMult: 1 + (goldArtifact ? GameLogic.getArtifactEffectValue(goldArtifact) / 100 : 0),
            critDmgAdd: critArtifact ? GameLogic.getArtifactEffectValue(critArtifact) / 100 : 0
        };
    }

    private processCombat(deltaMs: number) {
        const now = this.time;
        const { atkMult, goldMult, critDmgAdd } = this.getArtifactMultipliers();

        let goldGained = 0;
        let rubyGained = 0;

        const dungeon = GameLogic.DUNGEONS[0];

        if (this.state.zoneStates.length === 0) {
            for (let zIdx = 0; zIdx < dungeon.zoneCount; zIdx++) {
                const m = dungeon.structures[0];
                this.state.zoneStates.push({
                    dungeonId: dungeon.id,
                    zoneIndex: zIdx,
                    currentHp: m.maxHp,
                    maxHp: m.maxHp,
                    monsterName: m.name,
                    monsterColor: m.color,
                    monsterType: m.monsterType,
                    structureIndex: 0,
                    lastHitTime: 0,
                    floatingTexts: []
                });
            }
        }

        this.state.deployments.forEach(dep => {
            const sword = this.state.swords.find(s => s.id === dep.swordId);
            if (!sword) return;

            const zone = this.state.zoneStates.find(z => z.dungeonId === dep.dungeonId && z.zoneIndex === dep.zoneIndex);
            if (!zone) return;

            const structure = dungeon.structures[zone.structureIndex];

            if (now - dep.lastAttackTime >= sword.attackSpeed) {
                const isCrit = Math.random() * 100 < sword.critChance;
                const rawAttack = sword.attack * atkMult;
                let damage = Math.floor(Math.max(1, rawAttack - structure.def) * (isCrit ? (sword.critDamage + critDmgAdd) : 1));

                if (sword.bonusStat?.type === 'BOSS_DMG' && structure.monsterType === 'BOSS') {
                    damage *= (1 + sword.bonusStat.value / 100);
                }
                if (sword.bonusStat?.type === 'CRIT_DMG' && isCrit) {
                    damage *= (1 + sword.bonusStat.value / 100);
                }

                const levelPenalty = GameLogic.getLevelGapPenalty(sword.level, dungeon.minLevel);
                damage = Math.floor(damage * levelPenalty);

                zone.currentHp -= damage;
                dep.lastAttackTime = now;
            }

            if (sword.skill && now - dep.lastSkillTime >= sword.skill.cooldown) {
                const skillDmg = Math.floor(sword.attack * (sword.skill.basePower + (sword.level * 0.1)) * atkMult);
                zone.currentHp -= skillDmg;
                dep.lastSkillTime = now;
            }

            if (zone.currentHp <= 0) {
                let g = structure.goldReward * goldMult;
                if (sword.bonusStat?.type === 'GOLD_GAIN') {
                    g *= (1 + sword.bonusStat.value / 100);
                }
                goldGained += Math.floor(g);
                rubyGained += structure.rubyReward;
                this.stats.monsterKills++;

                const nextS = (zone.structureIndex + 1) % dungeon.structures.length;
                const nextM = dungeon.structures[nextS];
                zone.currentHp = nextM.maxHp;
                zone.maxHp = nextM.maxHp;
                zone.monsterName = nextM.name;
                zone.monsterColor = nextM.color;
                zone.monsterType = nextM.monsterType;
                zone.structureIndex = nextS;
            }
        });

        this.state.gold += goldGained;
        this.state.ruby += rubyGained;
        this.stats.goldEarned += goldGained;
        this.stats.rubyEarned += rubyGained;
    }

    /**
     * 대장간 시스템: 여러 검을 동시에 강화
     */
    private smithyEnhance(): number {
        // 강화 가능한 검들 (레벨 낮은 순으로 정렬)
        const candidates = this.state.swords
            .filter(s => s.level < this.config.targetLevel)
            .sort((a, b) => b.level - a.level); // 레벨 높은 순으로 정렬 (가장 높은 검부터 강화)

        let enhancedCount = 0;

        // 동시 강화 슬롯만큼 강화 시도
        for (let i = 0; i < Math.min(this.config.concurrentEnhanceSlots, candidates.length); i++) {
            const sword = candidates[i];
            const cost = GameLogic.getUpgradeCost(sword.level);

            if (this.state.gold < cost) continue;

            this.state.gold -= cost;
            this.stats.goldSpent += cost;
            this.stats.enhanceAttempts++;

            const result = GameLogic.attemptEnhance(sword, false);

            if (result.destroyed) {
                const swordIndex = this.state.swords.findIndex(s => s.id === sword.id);
                if (swordIndex !== -1) {
                    this.state.swords.splice(swordIndex, 1);
                }
                this.state.deployments = this.state.deployments.filter(d => d.swordId !== sword.id);
                this.stats.swordsDestroyed++;

                // 새 검 구매
                if (this.state.ruby >= 500) {
                    this.state.ruby -= 500;
                    this.state.swords.push(GameLogic.createSword(20));
                } else if (this.state.gold >= 100) {
                    this.state.gold -= 100;
                    this.stats.goldSpent += 100;
                    this.state.swords.push(GameLogic.createSword(0));
                }
            } else if (result.success) {
                const swordIndex = this.state.swords.findIndex(s => s.id === sword.id);
                if (swordIndex !== -1) {
                    this.state.swords[swordIndex] = result.newSword;
                }
                this.stats.enhanceSuccess++;
                enhancedCount++;
            } else {
                const swordIndex = this.state.swords.findIndex(s => s.id === sword.id);
                if (swordIndex !== -1) {
                    this.state.swords[swordIndex] = result.newSword;
                }
            }
        }

        return enhancedCount;
    }

    private autoDeploy() {
        const dungeon = GameLogic.DUNGEONS[0];
        const undeployed = this.state.swords
            .filter(s => !this.state.deployments.some(d => d.swordId === s.id))
            .sort((a, b) => b.attack - a.attack);

        for (let zIdx = 0; zIdx < dungeon.zoneCount; zIdx++) {
            const deployed = this.state.deployments.filter(d => d.dungeonId === dungeon.id && d.zoneIndex === zIdx);
            const slots = dungeon.defaultSwordsPerZone;

            for (let i = deployed.length; i < slots && undeployed.length > 0; i++) {
                const sword = undeployed.shift()!;
                this.state.deployments.push({
                    id: GameLogic.generateId(),
                    dungeonId: dungeon.id,
                    zoneIndex: zIdx,
                    swordId: sword.id,
                    lastAttackTime: this.time,
                    lastSkillTime: 0
                });
            }
        }
    }

    private buyNewSword() {
        if (this.state.swords.length >= 50) return;

        if (this.state.ruby >= 500) {
            this.state.ruby -= 500;
            this.state.swords.push(GameLogic.createSword(20));
            return;
        }

        if (this.state.gold >= 100) {
            this.state.gold -= 100;
            this.stats.goldSpent += 100;
            this.state.swords.push(GameLogic.createSword(0));
        }
    }

    private getMaxLevel(): number {
        if (this.state.swords.length === 0) return 0;
        return Math.max(...this.state.swords.map(s => s.level));
    }

    public async simulate() {
        console.log('\n╔═══════════════════════════════════════════════════════╗');
        console.log('║           🔨 대장간 시스템 밸런스 시뮬레이터         ║');
        console.log('╚═══════════════════════════════════════════════════════╝\n');

        console.log('📌 새로운 시스템:');
        console.log(`   - 목표 레벨: ${this.config.targetLevel}강`);
        console.log(`   - 동시 강화 슬롯: ${this.config.concurrentEnhanceSlots}개`);
        console.log('   - 시작 루비: 3,000 (이벤트)\n');
        console.log('─────────────────────────────────────────────────────\n');

        let lastReport = 0;
        const COMBAT_TICK = 100;
        const ENHANCE_INTERVAL = 2000; // 2초마다 대장간에서 동시 강화
        const BUY_INTERVAL = 3000;

        let lastEnhance = 0;
        let lastBuy = 0;

        this.autoDeploy();

        while (this.getMaxLevel() < this.config.targetLevel && this.time / 1000 < this.config.maxSimulationTime) {
            this.processCombat(COMBAT_TICK);

            // 대장간에서 동시 강화 (2초마다)
            if (this.time - lastEnhance >= ENHANCE_INTERVAL) {
                const enhanced = this.smithyEnhance();
                if (enhanced > 0) {
                    this.state.deployments = [];
                    this.autoDeploy();
                }
                lastEnhance = this.time;
            }

            if (this.time - lastBuy >= BUY_INTERVAL) {
                this.buyNewSword();
                this.autoDeploy();
                lastBuy = this.time;
            }

            this.time += COMBAT_TICK;
            this.stats.timeElapsed = this.time / 1000;

            if (Math.floor(this.stats.timeElapsed) % 10 === 0 && Math.floor(this.stats.timeElapsed) !== lastReport) {
                lastReport = Math.floor(this.stats.timeElapsed);
                const minutes = Math.floor(this.stats.timeElapsed / 60);
                const seconds = Math.floor(this.stats.timeElapsed % 60);
                const maxLevel = this.getMaxLevel();
                const goldPerSec = this.stats.timeElapsed > 0 ? Math.floor(this.stats.goldEarned / this.stats.timeElapsed) : 0;

                console.log(`⏱️  ${minutes}분 ${seconds}초 | 최고 레벨: ${maxLevel} | 검: ${this.state.swords.length}개 | 골드: ${this.state.gold.toLocaleString()} | 골드/초: ${goldPerSec}`);
            }
        }

        console.log('\n🎉 시뮬레이션 완료!\n');
        this.printResults();
    }

    private printResults() {
        const hours = Math.floor(this.stats.timeElapsed / 3600);
        const minutes = Math.floor((this.stats.timeElapsed % 3600) / 60);
        const seconds = Math.floor(this.stats.timeElapsed % 60);

        console.log('═══════════════════════════════════════════════');
        console.log('📈 최종 결과');
        console.log('═══════════════════════════════════════════════\n');

        console.log(`⏱️  총 소요 시간: ${hours}시간 ${minutes}분 ${seconds}초`);
        console.log(`🏆 최고 레벨: ${this.getMaxLevel()}`);
        console.log(`⚔️  검 보유: ${this.state.swords.length}개`);
        console.log(`💰 현재 골드: ${this.state.gold.toLocaleString()}`);
        console.log(`💎 현재 루비: ${this.state.ruby.toLocaleString()}\n`);

        console.log(`📊 통계:`);
        console.log(`   💰 총 골드 획득: ${this.stats.goldEarned.toLocaleString()}`);
        console.log(`   💸 총 골드 소비: ${this.stats.goldSpent.toLocaleString()}`);
        console.log(`   💎 총 루비 획득: ${this.stats.rubyEarned.toLocaleString()}`);
        console.log(`   👹 몬스터 처치: ${this.stats.monsterKills.toLocaleString()}마리\n`);

        console.log(`🔨 강화 통계:`);
        console.log(`   시도: ${this.stats.enhanceAttempts}회`);
        console.log(`   성공: ${this.stats.enhanceSuccess}회 (${this.stats.enhanceAttempts > 0 ? ((this.stats.enhanceSuccess / this.stats.enhanceAttempts) * 100).toFixed(1) : 0}%)`);
        console.log(`   파괴: ${this.stats.swordsDestroyed}회\n`);

        const goldPerSec = this.stats.timeElapsed > 0 ? (this.stats.goldEarned / this.stats.timeElapsed).toFixed(0) : 0;
        const rubyPerSec = this.stats.timeElapsed > 0 ? (this.stats.rubyEarned / this.stats.timeElapsed).toFixed(2) : 0;

        console.log(`💹 수급 속도:`);
        console.log(`   골드: ${goldPerSec}/초`);
        console.log(`   루비: ${rubyPerSec}/초\n`);

        console.log('═══════════════════════════════════════════════\n');

        // 밸런스 평가
        const targetTime = this.config.targetLevel * 120; // 레벨당 2분 목표
        const timeRatio = this.stats.timeElapsed / targetTime;

        console.log('💡 밸런스 평가:\n');
        if (timeRatio < 0.5) {
            console.log('⚠️  너무 빠릅니다! 난이도를 높이거나 보상을 줄이세요.');
        } else if (timeRatio > 2) {
            console.log('⚠️  너무 느립니다! 난이도를 낮추거나 보상을 늘리세요.');
        } else {
            console.log('✅ 적절한 밸런스입니다!');
        }

        console.log(`   목표 시간: ${Math.floor(targetTime / 60)}분`);
        console.log(`   실제 시간: ${minutes}분 ${seconds}초`);
        console.log(`   비율: ${(timeRatio * 100).toFixed(0)}%\n`);
    }
}

// 여러 설정 비교 테스트
async function runComparison() {
    console.log('\n╔═══════════════════════════════════════════════════════╗');
    console.log('║         🔨 대장간 시스템 - 동시 강화 비교 테스트       ║');
    console.log('╚═══════════════════════════════════════════════════════╝\n');

    const testCases = [
        { slots: 1, name: '기본 (1개씩)' },
        { slots: 3, name: '병렬 강화 (3개)' },
        { slots: 5, name: '대장간 소규모 (5개)' },
        { slots: 10, name: '대장간 중규모 (10개)' },
        { slots: 20, name: '대장간 대규모 (20개)' }
    ];

    for (const testCase of testCases) {
        console.log(`\n${'='.repeat(60)}`);
        console.log(`🔨 [테스트] ${testCase.name} - 동시 ${testCase.slots}개 강화`);
        console.log('='.repeat(60));

        const config: SimConfig = {
            targetLevel: 40,
            maxSimulationTime: 3600,
            concurrentEnhanceSlots: testCase.slots
        };

        const simulator = new SmithySimulator(config);
        await simulator.simulate();

        console.log('\n\n');
    }
}

runComparison().catch(console.error);
