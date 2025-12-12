/**
 * 완전한 게임 밸런스 시뮬레이터 v2
 * 모든 게임 시스템을 포함한 정확한 시뮬레이션
 *
 * 실행 방법:
 * npx tsx balance-simulator-full.ts
 */

import * as GameLogic from './services/gameLogic';
import { Sword, Artifact, Dungeon, Deployment, ZoneState } from './types';

interface SimulationConfig {
    targetLevel: number;              // 목표 레벨
    startingGold: number;             // 시작 골드
    startingRuby: number;             // 시작 루비
    startingProtectionScrolls: number; // 시작 주문서
    useAutoEnhance: boolean;          // 자동 강화 사용
    useParallelEnhance: boolean;      // 병렬 강화 사용
    useAutoBuy: boolean;              // 자동 구매 사용
    buyUpgrades: boolean;             // 상점 업그레이드 구매
    buyLevel20Swords: boolean;        // 레벨 20 검 구매 전략 사용
    maxSwords: number;                // 최대 검 개수
    simulationSpeedMultiplier: number; // 시뮬레이션 속도 (1 = 실시간)
}

interface PlayerState {
    gold: number;
    ruby: number;
    protectionScrolls: number;
    swords: Sword[];
    artifacts: Artifact[];
    deployments: Deployment[];
    enhanceSpeed: number;             // ms
    enhanceSpeedLevel: number;
    buySpeed: number;                 // ms
    buySpeedLevel: number;
    maxConcurrentEnhance: number;     // 병렬 강화 슬롯
    unlockedSlots: Record<string, number>; // 던전별 슬롯
}

interface SimulationStats {
    timeElapsed: number;              // 초
    totalGoldEarned: number;
    totalGoldSpent: number;
    totalRubySpent: number;
    enhanceAttempts: number;
    enhanceSuccess: number;
    destroyed: number;
    swordsBought: number;
    upgradesBought: number;
    levelMilestones: {
        level: number;
        time: number;
        gold: number;
    }[];
}

class FullGameSimulator {
    private config: SimulationConfig;
    private player: PlayerState;
    private zoneStates: ZoneState[] = [];
    private stats: SimulationStats;
    private timeElapsed: number = 0;
    private lastUpdate: number = 0;

    constructor(config: SimulationConfig) {
        this.config = config;

        // 플레이어 초기화
        this.player = {
            gold: config.startingGold,
            ruby: config.startingRuby,
            protectionScrolls: config.startingProtectionScrolls,
            swords: [GameLogic.createSword(0), GameLogic.createSword(0)],
            artifacts: GameLogic.INITIAL_ARTIFACTS.map(a => ({ ...a, level: 5 })),
            deployments: [],
            enhanceSpeed: 2000,
            enhanceSpeedLevel: 1,
            buySpeed: 3000,
            buySpeedLevel: 1,
            maxConcurrentEnhance: 1,
            unlockedSlots: {}
        };

        // 통계 초기화
        this.stats = {
            timeElapsed: 0,
            totalGoldEarned: 0,
            totalGoldSpent: 0,
            totalRubySpent: 0,
            enhanceAttempts: 0,
            enhanceSuccess: 0,
            destroyed: 0,
            swordsBought: 0,
            upgradesBought: 0,
            levelMilestones: []
        };
    }

    /**
     * 유물 효과 가져오기
     */
    private getArtifactMultipliers() {
        const atkArtifact = this.player.artifacts.find(a => a.effectType === 'ATK_MULT');
        const goldArtifact = this.player.artifacts.find(a => a.effectType === 'GOLD_MULT');
        const critArtifact = this.player.artifacts.find(a => a.effectType === 'CRIT_DMG_ADD');

        return {
            atkMult: 1 + (atkArtifact ? GameLogic.getArtifactEffectValue(atkArtifact) / 100 : 0),
            goldMult: 1 + (goldArtifact ? GameLogic.getArtifactEffectValue(goldArtifact) / 100 : 0),
            critDmgAdd: critArtifact ? GameLogic.getArtifactEffectValue(critArtifact) / 100 : 0
        };
    }

    /**
     * 검 데미지 계산 (크리티컬, 스킬, 보너스 스탯 포함)
     */
    private calculateDamage(sword: Sword, structure: any, dungeon: Dungeon, isCrit: boolean = false): number {
        const { atkMult, critDmgAdd } = this.getArtifactMultipliers();

        // 기본 데미지
        const rawAttack = sword.attack * atkMult;
        let damage = Math.max(1, rawAttack - structure.def);

        // 크리티컬
        if (isCrit) {
            damage *= (sword.critDamage + critDmgAdd);
        }

        // 보너스 스탯: 보스 데미지
        if (sword.bonusStat?.type === 'BOSS_DMG' && (structure.monsterType === 'BOSS' || structure.monsterType === 'RAID_BOSS')) {
            damage *= (1 + sword.bonusStat.value / 100);
        }

        // 보너스 스탯: 크리티컬 데미지
        if (sword.bonusStat?.type === 'CRIT_DMG' && isCrit) {
            damage *= (1 + sword.bonusStat.value / 100);
        }

        // 레벨 페널티
        const levelPenalty = GameLogic.getLevelGapPenalty(sword.level, dungeon.minLevel);
        damage *= levelPenalty;

        return Math.floor(damage);
    }

    /**
     * 던전 전투 시뮬레이션 (1초 동안)
     */
    private simulateCombat(deltaTime: number): number {
        const { goldMult } = this.getArtifactMultipliers();
        let totalGold = 0;

        // 각 배치된 검에 대해
        for (const deployment of this.player.deployments) {
            const sword = this.player.swords.find(s => s.id === deployment.swordId);
            if (!sword) continue;

            const dungeon = GameLogic.DUNGEONS.find(d => d.id === deployment.dungeonId);
            if (!dungeon) continue;

            // 존 상태 찾기 또는 생성
            let zoneState = this.zoneStates.find(z =>
                z.dungeonId === deployment.dungeonId && z.zoneIndex === deployment.zoneIndex
            );

            if (!zoneState) {
                const structure = dungeon.structures[0];
                zoneState = {
                    dungeonId: deployment.dungeonId,
                    zoneIndex: deployment.zoneIndex,
                    currentHp: structure.maxHp,
                    maxHp: structure.maxHp,
                    monsterName: structure.name,
                    monsterColor: structure.color,
                    monsterType: structure.monsterType,
                    structureIndex: 0,
                    lastHitTime: 0,
                    floatingTexts: []
                };
                this.zoneStates.push(zoneState);
            }

            const structure = dungeon.structures[zoneState.structureIndex];

            // 공격 횟수 계산
            const attacksPerSecond = 1000 / sword.attackSpeed;
            const totalAttacks = attacksPerSecond * deltaTime;

            for (let i = 0; i < totalAttacks; i++) {
                // 크리티컬 판정
                const isCrit = Math.random() * 100 < sword.critChance;
                let damage = this.calculateDamage(sword, structure, dungeon, isCrit);

                // 스킬 사용 (쿨타임 체크)
                const skillCooldownPassed = (this.timeElapsed * 1000 - (deployment.lastSkillTime || 0)) >= (sword.skill?.cooldown || Infinity);
                if (sword.skill && skillCooldownPassed) {
                    const skillDamage = Math.floor(sword.attack * (sword.skill.basePower + (sword.level * 0.1)) * this.getArtifactMultipliers().atkMult);
                    damage += skillDamage;
                    deployment.lastSkillTime = this.timeElapsed * 1000;
                }

                zoneState.currentHp -= damage;

                // 몬스터 처치
                if (zoneState.currentHp <= 0) {
                    let goldReward = structure.goldReward * goldMult;

                    // 보너스 스탯: 골드 획득
                    if (sword.bonusStat?.type === 'GOLD_GAIN') {
                        goldReward *= (1 + sword.bonusStat.value / 100);
                    }

                    totalGold += goldReward;

                    // 다음 몬스터
                    const nextStructureIndex = (zoneState.structureIndex + 1) % dungeon.structures.length;
                    const nextStructure = dungeon.structures[nextStructureIndex];
                    zoneState.currentHp = nextStructure.maxHp;
                    zoneState.maxHp = nextStructure.maxHp;
                    zoneState.monsterName = nextStructure.name;
                    zoneState.monsterType = nextStructure.monsterType;
                    zoneState.structureIndex = nextStructureIndex;
                }
            }
        }

        return totalGold;
    }

    /**
     * 최적 배치 전략
     */
    private optimizeDeployments() {
        // 기존 배치 유지하되, 새 검이 생기면 최적 던전에 배치
        const undeployedSwords = this.player.swords.filter(s =>
            !this.player.deployments.some(d => d.swordId === s.id)
        );

        for (const sword of undeployedSwords) {
            // 검 레벨에 맞는 최적 던전 찾기
            let bestDungeon = GameLogic.DUNGEONS[0];
            let bestZone = 0;

            for (const dungeon of GameLogic.DUNGEONS) {
                if (sword.level >= dungeon.minLevel - 5) {
                    bestDungeon = dungeon;
                }
            }

            // 슬롯이 남아있는 존 찾기
            for (let zoneIndex = 0; zoneIndex < bestDungeon.zoneCount; zoneIndex++) {
                const slotKey = `${bestDungeon.id}_${zoneIndex}`;
                const unlockedSlots = this.player.unlockedSlots[slotKey] || bestDungeon.defaultSwordsPerZone;
                const currentDeployments = this.player.deployments.filter(d =>
                    d.dungeonId === bestDungeon.id && d.zoneIndex === zoneIndex
                ).length;

                if (currentDeployments < unlockedSlots) {
                    bestZone = zoneIndex;
                    break;
                }
            }

            // 배치
            this.player.deployments.push({
                id: GameLogic.generateId(),
                dungeonId: bestDungeon.id,
                zoneIndex: bestZone,
                swordId: sword.id,
                lastAttackTime: this.timeElapsed * 1000,
                lastSkillTime: 0
            });
        }
    }

    /**
     * 강화 시도
     */
    private attemptEnhance(sword: Sword, useProtection: boolean = false): { success: boolean; destroyed: boolean } {
        const cost = GameLogic.getUpgradeCost(sword.level);
        if (this.player.gold < cost) return { success: false, destroyed: false };

        this.player.gold -= cost;
        this.stats.totalGoldSpent += cost;
        this.stats.enhanceAttempts++;

        const result = GameLogic.attemptEnhance(sword, useProtection);

        if (result.protected) {
            this.player.protectionScrolls--;
        }

        if (result.destroyed) {
            this.stats.destroyed++;
            // 검 제거
            this.player.swords = this.player.swords.filter(s => s.id !== sword.id);
            this.player.deployments = this.player.deployments.filter(d => d.swordId !== sword.id);
            return { success: false, destroyed: true };
        }

        if (result.success) {
            this.stats.enhanceSuccess++;
            // 검 업데이트
            const index = this.player.swords.findIndex(s => s.id === sword.id);
            if (index !== -1) {
                this.player.swords[index] = result.newSword;

                // 마일스톤 기록
                if (result.newSword.level % 10 === 0) {
                    this.stats.levelMilestones.push({
                        level: result.newSword.level,
                        time: this.timeElapsed,
                        gold: this.player.gold
                    });
                }
            }
            return { success: true, destroyed: false };
        } else {
            // 실패 시에도 검 업데이트 (내구도 등)
            const index = this.player.swords.findIndex(s => s.id === sword.id);
            if (index !== -1) {
                this.player.swords[index] = result.newSword;
            }
        }

        return { success: false, destroyed: false };
    }

    /**
     * 자동 강화 로직
     */
    private autoEnhance(deltaTime: number) {
        if (!this.config.useAutoEnhance) return;

        // 병렬 강화 슬롯만큼 강화
        const enhancesPerCycle = this.player.enhanceSpeed / 1000; // 초당 강화 횟수
        const totalEnhances = enhancesPerCycle * deltaTime * this.player.maxConcurrentEnhance;

        for (let i = 0; i < Math.floor(totalEnhances); i++) {
            // 가장 레벨 높은 검 찾기
            const sword = this.player.swords.reduce((max, s) =>
                s.level > max.level ? s : max
            , this.player.swords[0]);

            if (!sword) break;

            const useProtection = this.player.protectionScrolls > 0 && sword.level >= 15;
            this.attemptEnhance(sword, useProtection);
        }
    }

    /**
     * 자동 구매 로직
     */
    private autoBuy(deltaTime: number) {
        if (!this.config.useAutoBuy) return;
        if (this.player.swords.length >= this.config.maxSwords) return;

        const buysPerCycle = this.player.buySpeed / 1000;
        const totalBuys = buysPerCycle * deltaTime;

        for (let i = 0; i < Math.floor(totalBuys); i++) {
            // 레벨 20 검 구매 전략이 활성화되어 있고 루비가 충분하면 레벨 20 검 구매
            if (this.config.buyLevel20Swords) {
                const level20Item = GameLogic.SHOP_ITEMS.find(item => item.type === 'SWORD' && item.baseLevel === 20);
                if (level20Item && level20Item.currency === 'RUBY' && this.player.ruby >= level20Item.price) {
                    this.player.ruby -= level20Item.price;
                    this.stats.totalRubySpent += level20Item.price;
                    this.stats.swordsBought++;
                    this.player.swords.push(GameLogic.createSword(20));
                    continue; // 다음 구매로
                }
            }

            // 기본 전략: 가장 저렴한 검 구매 (레벨 0)
            const swordItem = GameLogic.SHOP_ITEMS.find(item => item.type === 'SWORD' && item.baseLevel === 0);
            if (!swordItem) break;

            if (this.player.gold >= swordItem.price) {
                this.player.gold -= swordItem.price;
                this.stats.totalGoldSpent += swordItem.price;
                this.stats.swordsBought++;
                this.player.swords.push(GameLogic.createSword(0));
            } else {
                break;
            }
        }
    }

    /**
     * 업그레이드 구매
     */
    private buyUpgrades() {
        if (!this.config.buyUpgrades) return;

        // 강화 속도 업그레이드
        const enhanceUpgrade = GameLogic.SHOP_ITEMS.find(i => i.id === 'up_auto_enhance');
        if (enhanceUpgrade && this.player.ruby >= enhanceUpgrade.price && this.player.enhanceSpeedLevel < (enhanceUpgrade.maxLevel || 10)) {
            this.player.ruby -= enhanceUpgrade.price;
            this.stats.totalRubySpent += enhanceUpgrade.price;
            this.player.enhanceSpeed = Math.max(100, this.player.enhanceSpeed * 0.9);
            this.player.enhanceSpeedLevel++;
            this.stats.upgradesBought++;
        }

        // 병렬 강화 업그레이드
        const parallelUpgrade = GameLogic.SHOP_ITEMS.find(i => i.id === 'up_parallel_enhance');
        if (parallelUpgrade && this.player.ruby >= parallelUpgrade.price && this.player.maxConcurrentEnhance < 3) {
            this.player.ruby -= parallelUpgrade.price;
            this.stats.totalRubySpent += parallelUpgrade.price;
            this.player.maxConcurrentEnhance++;
            this.stats.upgradesBought++;
        }

        // 구매 속도 업그레이드
        const buyUpgrade = GameLogic.SHOP_ITEMS.find(i => i.id === 'up_auto_buy');
        if (buyUpgrade && this.player.ruby >= buyUpgrade.price && this.player.buySpeedLevel < (buyUpgrade.maxLevel || 10)) {
            this.player.ruby -= buyUpgrade.price;
            this.stats.totalRubySpent += buyUpgrade.price;
            this.player.buySpeed = Math.max(500, this.player.buySpeed * 0.9);
            this.player.buySpeedLevel++;
            this.stats.upgradesBought++;
        }
    }

    /**
     * 시뮬레이션 업데이트 (1초)
     */
    private update(deltaTime: number) {
        // 전투 (골드 획득)
        const goldEarned = this.simulateCombat(deltaTime);
        this.player.gold += goldEarned;
        this.stats.totalGoldEarned += goldEarned;

        // 배치 최적화
        this.optimizeDeployments();

        // 자동 강화
        this.autoEnhance(deltaTime);

        // 자동 구매
        this.autoBuy(deltaTime);

        // 업그레이드 구매
        if (Math.floor(this.timeElapsed) % 10 === 0) {
            this.buyUpgrades();
        }

        this.timeElapsed += deltaTime;
        this.stats.timeElapsed = this.timeElapsed;
    }

    /**
     * 메인 시뮬레이션
     */
    public async simulate() {
        console.log('\n═══════════════════════════════════════════════');
        console.log('    🎮 완전한 게임 밸런스 시뮬레이션');
        console.log('═══════════════════════════════════════════════\n');

        console.log(`📊 설정:`);
        console.log(`   목표 레벨: ${this.config.targetLevel}`);
        console.log(`   자동 강화: ${this.config.useAutoEnhance ? '✅' : '❌'}`);
        console.log(`   병렬 강화: ${this.config.useParallelEnhance ? '✅' : '❌'}`);
        console.log(`   자동 구매: ${this.config.useAutoBuy ? '✅' : '❌'}`);
        console.log(`   업그레이드: ${this.config.buyUpgrades ? '✅' : '❌'}`);
        console.log(`   레벨20검 구매: ${this.config.buyLevel20Swords ? '✅' : '❌'}\n`);

        const updateInterval = 1; // 1초마다 업데이트

        while (this.getMaxLevel() < this.config.targetLevel) {
            this.update(updateInterval * this.config.simulationSpeedMultiplier);

            // 진행상황 출력 (10초마다)
            if (Math.floor(this.timeElapsed) % 10 === 0 && Math.floor(this.timeElapsed) !== this.lastUpdate) {
                this.lastUpdate = Math.floor(this.timeElapsed);
                const maxLevel = this.getMaxLevel();
                const minutes = Math.floor(this.timeElapsed / 60);
                const seconds = Math.floor(this.timeElapsed % 60);

                console.log(`⏱️  ${minutes}분 ${seconds}초 | 최고 레벨: ${maxLevel} | 검: ${this.player.swords.length}개 | 골드: ${Math.floor(this.player.gold).toLocaleString()} | 초/sec: ${Math.floor(this.stats.totalGoldEarned / this.timeElapsed)}`);
            }

            // 안전 장치: 10시간 이상 걸리면 중단
            if (this.timeElapsed > 36000) {
                console.log('\n⚠️  시뮬레이션이 너무 오래 걸립니다. 중단합니다.\n');
                break;
            }
        }

        console.log('\n🎉 시뮬레이션 완료!\n');
        this.printResults();
    }

    private getMaxLevel(): number {
        return this.player.swords.reduce((max, s) => Math.max(max, s.level), 0);
    }

    private printResults() {
        const hours = Math.floor(this.stats.timeElapsed / 3600);
        const minutes = Math.floor((this.stats.timeElapsed % 3600) / 60);
        const seconds = Math.floor(this.stats.timeElapsed % 60);

        console.log('═══════════════════════════════════════════════');
        console.log('📈 최종 결과');
        console.log('═══════════════════════════════════════════════\n');

        console.log(`⏱️  총 소요 시간: ${hours}시간 ${minutes}분 ${seconds}초`);
        console.log(`💰 총 골드 획득: ${this.stats.totalGoldEarned.toLocaleString()}`);
        console.log(`💸 총 골드 소비: ${this.stats.totalGoldSpent.toLocaleString()}`);
        console.log(`💎 총 루비 소비: ${this.stats.totalRubySpent.toLocaleString()}`);
        console.log(`🔨 강화 시도: ${this.stats.enhanceAttempts}회`);
        console.log(`✅ 강화 성공: ${this.stats.enhanceSuccess}회 (${((this.stats.enhanceSuccess / this.stats.enhanceAttempts) * 100).toFixed(1)}%)`);
        console.log(`💥 파괴: ${this.stats.destroyed}회`);
        console.log(`🗡️  검 구매: ${this.stats.swordsBought}개`);
        console.log(`⚡ 업그레이드: ${this.stats.upgradesBought}회\n`);

        console.log('📊 레벨 마일스톤:\n');
        this.stats.levelMilestones
            .filter(m => m.level % 10 === 0)
            .forEach(m => {
                const mins = Math.floor(m.time / 60);
                const secs = Math.floor(m.time % 60);
                console.log(`   레벨 ${m.level}: ${mins}분 ${secs}초`);
            });

        console.log('\n═══════════════════════════════════════════════\n');

        // 밸런스 평가
        const idealTime = this.config.targetLevel * 2 * 60; // 레벨당 2분 목표
        const timeRatio = this.stats.timeElapsed / idealTime;

        if (timeRatio < 0.5) {
            console.log('⚠️  너무 빠릅니다! 난이도를 높이세요.');
        } else if (timeRatio > 2) {
            console.log('⚠️  너무 느립니다! 난이도를 낮추세요.');
        } else {
            console.log('✅ 밸런스가 적절합니다!');
        }

        console.log('\n');
    }
}

// 실행
async function runRealisticSimulation() {
    console.log('\n╔═══════════════════════════════════════════════════════╗');
    console.log('║        🎮 실제 게임 기준 밸런스 시뮬레이션           ║');
    console.log('╚═══════════════════════════════════════════════════════╝\n');

    console.log('📌 실제 게임 시작 조건:');
    console.log('   - 시작 골드: 10,000');
    console.log('   - 시작 루비: 0');
    console.log('   - 시작 주문서: 0');
    console.log('   - 검: 레벨 0 검 2개\n');
    console.log('─────────────────────────────────────────────────────\n');

    const config: SimulationConfig = {
        targetLevel: 30,
        startingGold: 10000,
        startingRuby: 0,  // 실제 게임은 루비 0으로 시작
        startingProtectionScrolls: 0,  // 실제 게임은 주문서 0으로 시작
        useAutoEnhance: true,
        useParallelEnhance: false,  // 루비가 없으면 업그레이드 불가
        useAutoBuy: true,
        buyUpgrades: false,  // 루비가 없으면 업그레이드 불가
        buyLevel20Swords: false,  // 루비가 없으면 구매 불가
        maxSwords: 50,
        simulationSpeedMultiplier: 1
    };

    const simulator = new FullGameSimulator(config);
    await simulator.simulate();
}

runRealisticSimulation().catch(console.error);
