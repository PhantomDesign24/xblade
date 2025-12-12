import { Badge, PlayerStats, Sword } from '../types';

export const ALL_BADGES: Badge[] = [
  { id: 'enhance_lv10', name: '견습 대장장이', icon: '🥉', description: 'Lv+10 달성', category: 'LEVEL', requirement: { stat: 'maxLevelEverAchieved', value: 10 } },
  { id: 'enhance_lv20', name: '숙련 대장장이', icon: '🥈', description: 'Lv+20 달성', category: 'LEVEL', requirement: { stat: 'maxLevelEverAchieved', value: 20 } },
  { id: 'enhance_lv30', name: '마스터 대장장이', icon: '🥇', description: 'Lv+30 달성', category: 'LEVEL', requirement: { stat: 'maxLevelEverAchieved', value: 30 } },
  { id: 'enhance_lv40', name: '전설의 대장장이', icon: '👑', description: 'Lv+40 달성', category: 'LEVEL', requirement: { stat: 'maxLevelEverAchieved', value: 40 } },
  { id: 'enhance_lv50', name: '초월자', icon: '⚡', description: 'Lv+50 달성', category: 'LEVEL', requirement: { stat: 'maxLevelEverAchieved', value: 50 } },

  { id: 'monster_1m', name: '신참 사냥꾼', icon: '⚔️', description: '몬스터 100만 처치', category: 'MONSTER', requirement: { stat: 'monsterKills', value: 1000000 } },
  { id: 'monster_10m', name: '베테랑 헌터', icon: '🗡️', description: '몬스터 1000만 처치', category: 'MONSTER', requirement: { stat: 'monsterKills', value: 10000000 } },
  { id: 'monster_100m', name: '학살자', icon: '🛡️', description: '몬스터 1억 처치', category: 'MONSTER', requirement: { stat: 'monsterKills', value: 100000000 } },
  { id: 'monster_1b', name: '대학살자', icon: '💀', description: '몬스터 10억 처치', category: 'MONSTER', requirement: { stat: 'monsterKills', value: 1000000000 } },
  { id: 'monster_10b', name: '죽음의 화신', icon: '☠️', description: '몬스터 100억 처치', category: 'MONSTER', requirement: { stat: 'monsterKills', value: 10000000000 } },

  { id: 'boss_500k', name: '보스 도전자', icon: '🎯', description: '보스 50만 처치', category: 'BOSS', requirement: { stat: 'bossKills', value: 500000 } },
  { id: 'boss_5m', name: '보스 헌터', icon: '🔥', description: '보스 500만 처치', category: 'BOSS', requirement: { stat: 'bossKills', value: 5000000 } },
  { id: 'boss_50m', name: '보스 학살자', icon: '💥', description: '보스 5000만 처치', category: 'BOSS', requirement: { stat: 'bossKills', value: 50000000 } },
  { id: 'boss_500m', name: '보스의 악몽', icon: '👹', description: '보스 5억 처치', category: 'BOSS', requirement: { stat: 'bossKills', value: 500000000 } },
  { id: 'boss_5b', name: '신살자', icon: '🌋', description: '보스 50억 처치', category: 'BOSS', requirement: { stat: 'bossKills', value: 5000000000 } },

  { id: 'gold_100m', name: '부자', icon: '💰', description: '골드 1억 획득', category: 'GOLD', requirement: { stat: 'totalGoldEarned', value: 100000000 } },
  { id: 'gold_10b', name: '거부', icon: '💎', description: '골드 100억 획득', category: 'GOLD', requirement: { stat: 'totalGoldEarned', value: 10000000000 } },
  { id: 'gold_1t', name: '재벌', icon: '🏦', description: '골드 1조 획득', category: 'GOLD', requirement: { stat: 'totalGoldEarned', value: 1000000000000 } },
  { id: 'gold_10t', name: '황금왕', icon: '👑', description: '골드 10조 획득', category: 'GOLD', requirement: { stat: 'totalGoldEarned', value: 10000000000000 } },
  { id: 'gold_100t', name: '미다스의 손', icon: '🌟', description: '골드 100조 획득', category: 'GOLD', requirement: { stat: 'totalGoldEarned', value: 100000000000000 } },

  { id: 'ruby_10m', name: '루비 애호가', icon: '💜', description: '루비 1000만 획득', category: 'RUBY', requirement: { stat: 'totalRubyEarned', value: 10000000 } },
  { id: 'ruby_100m', name: '루비 마니아', icon: '💎', description: '루비 1억 획득', category: 'RUBY', requirement: { stat: 'totalRubyEarned', value: 100000000 } },
  { id: 'ruby_1b', name: '루비 거상', icon: '🔮', description: '루비 10억 획득', category: 'RUBY', requirement: { stat: 'totalRubyEarned', value: 1000000000 } },
  { id: 'ruby_10b', name: '루비 제왕', icon: '✨', description: '루비 100억 획득', category: 'RUBY', requirement: { stat: 'totalRubyEarned', value: 10000000000 } },
  { id: 'ruby_100b', name: '루비의 신', icon: '🌠', description: '루비 1000억 획득', category: 'RUBY', requirement: { stat: 'totalRubyEarned', value: 100000000000 } },

  { id: 'collector_5k', name: '검 수집가', icon: '📦', description: '검 5000개 수집', category: 'COLLECTOR', requirement: { stat: 'totalSwordsCollected', value: 5000 } },
  { id: 'collector_50k', name: '검 광', icon: '🗃️', description: '검 5만개 수집', category: 'COLLECTOR', requirement: { stat: 'totalSwordsCollected', value: 50000 } },
  { id: 'collector_500k', name: '검의 박물관', icon: '🏛️', description: '검 50만개 수집', category: 'COLLECTOR', requirement: { stat: 'totalSwordsCollected', value: 500000 } },
  { id: 'collector_5m', name: '검의 제왕', icon: '⚜️', description: '검 500만개 수집', category: 'COLLECTOR', requirement: { stat: 'totalSwordsCollected', value: 5000000 } },
  { id: 'collector_50m', name: '무기고의 신', icon: '🗡️', description: '검 5000만개 수집', category: 'COLLECTOR', requirement: { stat: 'totalSwordsCollected', value: 50000000 } },

  { id: 'enhance_1m', name: '강화 입문자', icon: '🔨', description: '강화 100만회', category: 'ENHANCE', requirement: { stat: 'enhanceCount', value: 1000000 } },
  { id: 'enhance_10m', name: '강화 중독자', icon: '⚒️', description: '강화 1000만회', category: 'ENHANCE', requirement: { stat: 'enhanceCount', value: 10000000 } },
  { id: 'enhance_100m', name: '강화 마니아', icon: '🛠️', description: '강화 1억회', category: 'ENHANCE', requirement: { stat: 'enhanceCount', value: 100000000 } },
  { id: 'enhance_1b', name: '강화의 귀재', icon: '⚙️', description: '강화 10억회', category: 'ENHANCE', requirement: { stat: 'enhanceCount', value: 1000000000 } },
  { id: 'enhance_10b', name: '강화의 신', icon: '✨', description: '강화 100억회', category: 'ENHANCE', requirement: { stat: 'enhanceCount', value: 10000000000 } },

  { id: 'playtime_1h', name: '초보 모험가', icon: '⏰', description: '1시간 접속', category: 'PLAYTIME', requirement: { stat: 'totalPlayTime', value: 3600 } },
  { id: 'playtime_10h', name: '열정적인 플레이어', icon: '⏳', description: '10시간 접속', category: 'PLAYTIME', requirement: { stat: 'totalPlayTime', value: 36000 } },
  { id: 'playtime_100h', name: '게임 중독자', icon: '🕐', description: '100시간 접속', category: 'PLAYTIME', requirement: { stat: 'totalPlayTime', value: 360000 } },
  { id: 'playtime_1000h', name: '불철주야', icon: '🕰️', description: '1000시간 접속', category: 'PLAYTIME', requirement: { stat: 'totalPlayTime', value: 3600000 } },
  { id: 'playtime_10000h', name: '영원한 전사', icon: '⌛', description: '10000시간 접속', category: 'PLAYTIME', requirement: { stat: 'totalPlayTime', value: 36000000 } },

  { id: 'perfectionist', name: '완벽주의자', icon: '🎯', description: '강화 성공률 80%+', category: 'SPECIAL', requirement: { stat: 'enhanceSuccess', value: 800000, operator: '%' } },
  { id: 'unlucky', name: '불굴의 의지', icon: '😈', description: '강화 실패 1000만회', category: 'SPECIAL', requirement: { stat: 'enhanceCount', value: 10000000 } },
  { id: 'vip', name: 'VIP 고객', icon: '🛒', description: '상점 구매 100만회', category: 'SPECIAL', requirement: { stat: 'shopPurchases', value: 1000000 } },
  { id: 'exchanger', name: '교환의 달인', icon: '🔄', description: '교환 100만회', category: 'SPECIAL', requirement: { stat: 'exchangeUses', value: 1000000 } },
];

export function checkEarnedBadges(stats: PlayerStats, swords: Sword[]): string[] {
  const earned: string[] = [];
  ALL_BADGES.forEach(badge => {
    let isEarned = false;
    if (badge.requirement.operator === '%') {
      const successRate = stats.enhanceCount > 0 ? (stats.enhanceSuccess / stats.enhanceCount) * 100 : 0;
      isEarned = successRate >= 80 && stats.enhanceCount >= 1000000;
    } else {
      const statValue = stats[badge.requirement.stat as keyof PlayerStats];
      if (typeof statValue === 'number') {
        isEarned = statValue >= badge.requirement.value;
      }
    }
    if (isEarned) {
      earned.push(badge.id);
    }
  });
  return earned;
}

export function getBadgeById(id: string): Badge | undefined {
  return ALL_BADGES.find(b => b.id === id);
}

export function getBadgesByCategory(category: Badge['category']): Badge[] {
  return ALL_BADGES.filter(b => b.category === category);
}

export function getBadgeDisplay(badgeId: string | null): string {
  if (!badgeId) return '';
  const badge = getBadgeById(badgeId);
  return badge ? `${badge.icon} ${badge.name}` : '';
}
