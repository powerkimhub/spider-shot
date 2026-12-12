export type UpgradeId =
  | 'turbo-clock'
  | 'plasma-overvolt'
  | 'cloud-shield'
  | 'homing-microbots'
  | 'overdrive-capacitor'
  | 'magnet-mesh';

export interface UpgradeCard {
  id: UpgradeId;
  title: string;
  koreanTitle: string;
  description: string;
  accentHex: string;
  badge: string;
}

export interface UpgradeModifiers {
  fireRateMult: number;
  damageMult: number;
  homingLevel: number;
  overdriveChargeMult: number;
  magnetRadiusMult: number;
  scoreBonusMult: number;
  bonusMaxHp: number;
  healHp: number;
  instantOverdrive: number;
}

export const UPGRADE_CARDS: readonly UpgradeCard[] = [
  {
    id: 'turbo-clock',
    title: 'TURBO CLOCK',
    koreanTitle: '연사 클럭 가속',
    description: '무기 연사 속도 +18% (중첩 가능)',
    accentHex: '#38BDF8',
    badge: 'SPD+',
  },
  {
    id: 'plasma-overvolt',
    title: 'PLASMA OVERVOLT',
    koreanTitle: '플라즈마 화력 증폭',
    description: '모든 공격 피해량 +22% (중첩 가능)',
    accentHex: '#FACC15',
    badge: 'ATK+',
  },
  {
    id: 'cloud-shield',
    title: 'CLOUD SHIELD',
    koreanTitle: '멀티 클라우드 보호막',
    description: '최대 HP +1 증가 및 현재 HP +2 즉시 회복',
    accentHex: '#4ADE80',
    badge: 'HP+',
  },
  {
    id: 'homing-microbots',
    title: 'HOMING MICRO-BOTS',
    koreanTitle: '유도 마이크로 패킷',
    description: '가장 가까운 적을 자동 추적하는 유도탄 발사/강화',
    accentHex: '#C084FC',
    badge: 'AUTO',
  },
  {
    id: 'overdrive-capacitor',
    title: 'OVERDRIVE CAPACITOR',
    koreanTitle: '오버드라이브 축전기',
    description: '오버드라이브 충전 속도 +35% 및 즉시 +50% 충전',
    accentHex: '#FB923C',
    badge: 'EMP+',
  },
  {
    id: 'magnet-mesh',
    title: 'MAGNET MESH',
    koreanTitle: '데이터 자석 메쉬',
    description: '아이템 흡수 범위 대폭 확대 + 획득 점수 +15%',
    accentHex: '#2DD4BF',
    badge: 'PTS+',
  },
];

export function createInitialModifiers(): UpgradeModifiers {
  return {
    fireRateMult: 1.0,
    damageMult: 1.0,
    homingLevel: 0,
    overdriveChargeMult: 1.0,
    magnetRadiusMult: 1.0,
    scoreBonusMult: 1.0,
    bonusMaxHp: 0,
    healHp: 0,
    instantOverdrive: 0,
  };
}

export function applyUpgradeCard(mods: UpgradeModifiers, id: UpgradeId): UpgradeModifiers {
  const next: UpgradeModifiers = { ...mods, healHp: 0, instantOverdrive: 0 };
  switch (id) {
    case 'turbo-clock':
      next.fireRateMult = Number((next.fireRateMult * 1.18).toFixed(3));
      break;
    case 'plasma-overvolt':
      next.damageMult = Number((next.damageMult * 1.22).toFixed(3));
      break;
    case 'cloud-shield':
      next.bonusMaxHp += 1;
      next.healHp = 2;
      break;
    case 'homing-microbots':
      next.homingLevel += 1;
      break;
    case 'overdrive-capacitor':
      next.overdriveChargeMult = Number((next.overdriveChargeMult * 1.35).toFixed(3));
      next.instantOverdrive = 50;
      break;
    case 'magnet-mesh':
      next.magnetRadiusMult = Number((next.magnetRadiusMult * 1.55).toFixed(3));
      next.scoreBonusMult = Number((next.scoreBonusMult * 1.15).toFixed(3));
      break;
  }
  return next;
}

export function draftUpgradeChoices(count = 3, rng: () => number = Math.random): UpgradeCard[] {
  const pool = [...UPGRADE_CARDS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}
