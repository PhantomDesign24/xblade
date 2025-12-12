/**
 * 실제 게임 로직 기반 밸런스 시뮬레이터
 * App.tsx의 전투/강화 로직을 정확하게 반영
 *
 * 실행 방법:
 * npx tsx balance-simulator-real.ts
 */

import * as GameLogic from './services/gameLogic';
import { Sword, Artifact, Dungeon, Deployment, ZoneState } from './types';

interface SimConfig {
    targetLevel: number;
    maxSimulationTime: number; // seconds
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

class RealGameSimulator {
    private config: SimConfig;
    private state: SimState;
    private stats: SimStats;
    private time: number = 0; // milliseconds

    constructor(config: SimConfig) {
        this.config = config;

        // 실제 게임 시작 조건 (이벤트: 루비 3,000개 지급)
        this.state = {
            swords: [GameLogic.createSword(0), GameLogic.createSword(0)],
            gold: 0, // 실제 게임은 골드 0
            ruby: 3000, // 이벤트: 루비 3,000개 지급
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

    /**
     * 유물 효과 계산
     */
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

    /**
     * 전투 로직 (실제 App.tsx의 combatTimer와 동일)
     */
    private processCombat(deltaMs: number) {
        const now = this.time;
        const { atkMult, goldMult, critDmgAdd } = this.getArtifactMultipliers();

        let goldGained = 0;
        let rubyGained = 0;

        // 활성 던전 (첫 번째 던전만)
        const dungeon = GameLogic.DUNGEONS[0];

        // ZoneState 초기화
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

        // 배치된 검들로 공격
        this.state.deployments.forEach(dep => {
            const sword = this.state.swords.find(s => s.id === dep.swordId);
            if (!sword) return;

            const zone = this.state.zoneStates.find(z => z.dungeonId === dep.dungeonId && z.zoneIndex === dep.zoneIndex);
            if (!zone) return;

            const structure = dungeon.structures[zone.structureIndex];

            // 일반 공격 (attackSpeed마다)
            if (now - dep.lastAttackTime >= sword.attackSpeed) {
                const isCrit = Math.random() * 100 < sword.critChance;

                // 데미지 계산 (App.tsx와 동일)
                const rawAttack = sword.attack * atkMult;
                let damage = Math.floor(Math.max(1, rawAttack - structure.def) * (isCrit ? (sword.critDamage + critDmgAdd) : 1));

                // 보너스 스탯
                if (sword.bonusStat?.type === 'BOSS_DMG' && structure.monsterType === 'BOSS') {
                    damage *= (1 + sword.bonusStat.value / 100);
                }
                if (sword.bonusStat?.type === 'CRIT_DMG' && isCrit) {
                    damage *= (1 + sword.bonusStat.value / 100);
                }

                // 레벨 패널티
                const levelPenalty = GameLogic.getLevelGapPenalty(sword.level, dungeon.minLevel);
                damage = Math.floor(damage * levelPenalty);

                zone.currentHp -= damage;
                dep.lastAttackTime = now;
            }

            // 스킬 공격 (스킬 쿨다운마다)
            if (sword.skill && now - dep.lastSkillTime >= sword.skill.cooldown) {
                const skillDmg = Math.floor(sword.attack * (sword.skill.basePower + (sword.level * 0.1)) * atkMult);
                zone.currentHp -= skillDmg;
                dep.lastSkillTime = now;
            }

            // 몬스터 처치
            if (zone.currentHp <= 0) {
                let g = structure.goldReward * goldMult;
                if (sword.bonusStat?.type === 'GOLD_GAIN') {
                    g *= (1 + sword.bonusStat.value / 100);
                }
                goldGained += Math.floor(g);
                rubyGained += structure.rubyReward;
                this.stats.monsterKills++;

                // 다음 몬스터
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

        // 골드/루비 적용
        this.state.gold += goldGained;
        this.state.ruby += rubyGained;
        this.stats.goldEarned += goldGained;
        this.stats.rubyEarned += rubyGained;
    }

    /**
     * 강화 시도
     */
    private attemptEnhance(): boolean {
        // 가장 높은 레벨의 검 찾기
        const targetSword = this.state.swords.reduce((max, s) =>
            s.level > max.level ? s : max
        , this.state.swords[0]);

        const cost = GameLogic.getUpgradeCost(targetSword.level);
        if (this.state.gold < cost) return false;

        this.state.gold -= cost;
        this.stats.goldSpent += cost;
        this.stats.enhanceAttempts++;

        const result = GameLogic.attemptEnhance(targetSword, false);

        if (result.destroyed) {
            // 검 파괴 - 인벤토리에서 제거
            const swordIndex = this.state.swords.findIndex(s => s.id === targetSword.id);
            if (swordIndex !== -1) {
                this.state.swords.splice(swordIndex, 1);
            }
            // 배치에서도 제거
            this.state.deployments = this.state.deployments.filter(d => d.swordId !== targetSword.id);
            this.stats.swordsDestroyed++;

            // 새 검 구매 (골드 100)
            if (this.state.gold >= 100) {
                this.state.gold -= 100;
                this.stats.goldSpent += 100;
                this.state.swords.push(GameLogic.createSword(0));
            }

            return false;
        }

        if (result.success) {
            // 강화 성공 - 검 교체
            const swordIndex = this.state.swords.findIndex(s => s.id === targetSword.id);
            if (swordIndex !== -1) {
                this.state.swords[swordIndex] = result.newSword;
            }
            // 배치된 검도 업데이트 (ID는 유지됨)
            this.stats.enhanceSuccess++;
            return true;
        } else {
            // 강화 실패 - 검 교체 (레벨 하락)
            const swordIndex = this.state.swords.findIndex(s => s.id === targetSword.id);
            if (swordIndex !== -1) {
                this.state.swords[swordIndex] = result.newSword;
            }
            return false;
        }
    }

    /**
     * 자동 배치
     */
    private autoDeploy() {
        const dungeon = GameLogic.DUNGEONS[0];

        // 배치되지 않은 검들
        const undeployed = this.state.swords
            .filter(s => !this.state.deployments.some(d => d.swordId === s.id))
            .sort((a, b) => b.attack - a.attack);

        // 각 존에 배치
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

    /**
     * 검 구매 (루비 있으면 레벨 20 검 우선 구매)
     */
    private buyNewSword() {
        if (this.state.swords.length >= 50) return;

        // 루비가 500 이상이면 레벨 20 검 구매 (루비 500)
        if (this.state.ruby >= 500) {
            this.state.ruby -= 500;
            this.state.swords.push(GameLogic.createSword(20));
            return;
        }

        // 골드로 레벨 0 검 구매 (골드 100)
        if (this.state.gold >= 100) {
            this.state.gold -= 100;
            this.stats.goldSpent += 100;
            this.state.swords.push(GameLogic.createSword(0));
        }
    }

    /**
     * 최고 레벨 가져오기
     */
    private getMaxLevel(): number {
        if (this.state.swords.length === 0) return 0;
        return Math.max(...this.state.swords.map(s => s.level));
    }

    /**
     * 메인 시뮬레이션
     */
    public async simulate() {
        console.log('\n╔═══════════════════════════════════════════════════════╗');
        console.log('║        🎮 실제 게임 로직 기반 밸런스 시뮬레이터      ║');
        console.log('╚═══════════════════════════════════════════════════════╝\n');

        console.log('📌 시작 조건 (이벤트 보상 포함):');
        console.log('   - 골드: 0');
        console.log('   - 루비: 3,000 💎 (이벤트 보상!)');
        console.log('   - 검: 레벨 0 검 2개');
        console.log('   - 유물: 레벨 1');
        console.log('   - 전략: 루비로 레벨 20 검 우선 구매\n');
        console.log('─────────────────────────────────────────────────────\n');

        let lastReport = 0;
        const COMBAT_TICK = 100; // 100ms마다 전투 (실제 게임과 동일)
        const ENHANCE_INTERVAL = 2000; // 2초마다 강화 시도
        const BUY_INTERVAL = 3000; // 3초마다 검 구매 시도

        let lastEnhance = 0;
        let lastBuy = 0;

        // 초기 배치
        this.autoDeploy();

        while (this.getMaxLevel() < this.config.targetLevel && this.time / 1000 < this.config.maxSimulationTime) {
            // 전투 처리 (100ms마다)
            this.processCombat(COMBAT_TICK);

            // 강화 시도 (2초마다)
            if (this.time - lastEnhance >= ENHANCE_INTERVAL) {
                const enhanced = this.attemptEnhance();
                if (enhanced) {
                    // 강화 성공 시 재배치
                    this.state.deployments = [];
                    this.autoDeploy();
                }
                lastEnhance = this.time;
            }

            // 검 구매 (3초마다)
            if (this.time - lastBuy >= BUY_INTERVAL) {
                this.buyNewSword();
                this.autoDeploy();
                lastBuy = this.time;
            }

            // 시간 진행
            this.time += COMBAT_TICK;
            this.stats.timeElapsed = this.time / 1000;

            // 진행상황 출력 (10초마다)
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

    /**
     * 결과 출력
     */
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

// 실행
async function run() {
    const config: SimConfig = {
        targetLevel: 30,
        maxSimulationTime: 3600 // 최대 1시간
    };

    const simulator = new RealGameSimulator(config);
    await simulator.simulate();
}

run().catch(console.error);
