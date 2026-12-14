export interface SpiderEvolution {
  level: number;
  codeName: string;
  koreanName: string;
  spriteKey: string;
  spriteUrl: string;
  accentHex: string;
  accentColor: number;
  weaponName: string;
  description: string;
  fireIntervalMs: number;
  baseDamage: number;
  shotCount: number;
  spreadDeg: number;
  hasRailBeam: boolean;
  orbitalDrones: number;
  bonusMaxHp: number;
  displayScale: number;
}

export const SPIDER_EVOLUTIONS: readonly SpiderEvolution[] = [
  {
    level: 1,
    codeName: 'SCOUT SPIDER',
    koreanName: '정찰 스파이더',
    spriteKey: 'spider-lv1',
    spriteUrl: './assets/sprites/spider-lv1.svg',
    accentHex: '#FACC15',
    accentColor: 0xfacc15,
    weaponName: 'Single Silk-Packet',
    description: '기본형 CB-Spider. 빠른 직선 패킷탄으로 정밀 사격.',
    fireIntervalMs: 175,
    baseDamage: 14,
    shotCount: 1,
    spreadDeg: 0,
    hasRailBeam: false,
    orbitalDrones: 0,
    bonusMaxHp: 0,
    displayScale: 0.41,
  },
  {
    level: 2,
    codeName: 'TWIN-LINK SPIDER',
    koreanName: '트윈링크 스파이더',
    spriteKey: 'spider-lv2',
    spriteUrl: './assets/sprites/spider-lv2.svg',
    accentHex: '#38BDF8',
    accentColor: 0x38bdf8,
    weaponName: 'Twin Parallel Blaster',
    description: '듀얼 안테나 & 쌍발 블래스터 장착! 연사속도 +15% 향상.',
    fireIntervalMs: 152,
    baseDamage: 13,
    shotCount: 2,
    spreadDeg: 4,
    hasRailBeam: false,
    orbitalDrones: 0,
    bonusMaxHp: 0,
    displayScale: 0.42,
  },
  {
    level: 3,
    codeName: 'MESH-GUARD SPIDER',
    koreanName: '메시가드 스파이더',
    spriteKey: 'spider-lv3',
    spriteUrl: './assets/sprites/spider-lv3.svg',
    accentHex: '#60A5FA',
    accentColor: 0x60a5fa,
    weaponName: 'Triple Mesh Spread',
    description: '코발트 외골격 & 육각 쉴드 전개! 3방향 확산 웹 캐논 + 최대 HP +1.',
    fireIntervalMs: 146,
    baseDamage: 12,
    shotCount: 3,
    spreadDeg: 22,
    hasRailBeam: false,
    orbitalDrones: 0,
    bonusMaxHp: 1,
    displayScale: 0.43,
  },
  {
    level: 4,
    codeName: 'HYPER-CLUSTER SPIDER',
    koreanName: '하이퍼클러스터 스파이더',
    spriteKey: 'spider-lv4',
    spriteUrl: './assets/sprites/spider-lv4.svg',
    accentHex: '#818CF8',
    accentColor: 0x818cf8,
    weaponName: '5-Way Hyper Beam + Orbital Pods',
    description: '좌우 궤도 드론 2기 합체! 5방향 고화력 + 자동 유도 패킷 발사.',
    fireIntervalMs: 138,
    baseDamage: 11,
    shotCount: 5,
    spreadDeg: 32,
    hasRailBeam: false,
    orbitalDrones: 2,
    bonusMaxHp: 1,
    displayScale: 0.44,
  },
  {
    level: 5,
    codeName: 'SOVEREIGN OMNI-SPIDER',
    koreanName: '소버린 옴니 스파이더',
    spriteKey: 'spider-lv5',
    spriteUrl: './assets/sprites/spider-lv5.svg',
    accentHex: '#FDE047',
    accentColor: 0xfde047,
    weaponName: 'Omni-Railgun Array + Dual Drones',
    description: '최종 각성 폼! 중앙 관통 레일빔 + 5방향 플라즈마 + 고속 유도 드론.',
    fireIntervalMs: 126,
    baseDamage: 12,
    shotCount: 5,
    spreadDeg: 36,
    hasRailBeam: true,
    orbitalDrones: 2,
    bonusMaxHp: 2,
    displayScale: 0.45,
  },
  {
    level: 6,
    codeName: 'OVERCLOCK SOVEREIGN',
    koreanName: '오버클럭 소버린',
    spriteKey: 'spider-lv6',
    spriteUrl: './assets/sprites/spider-lv6.svg',
    accentHex: '#F472B6',
    accentColor: 0xf472b6,
    weaponName: 'Overclock Prism Rail-Array + Dual Drones',
    description: 'Lv.6+ 무한 오버클럭 각성 폼! 프리즘 오라·초고속 관통 레일건·5방향 오버드라이브 플라즈마.',
    fireIntervalMs: 118,
    baseDamage: 13,
    shotCount: 5,
    spreadDeg: 38,
    hasRailBeam: true,
    orbitalDrones: 2,
    bonusMaxHp: 2,
    displayScale: 0.46,
  },
];

export function getEvolutionForLevel(gameLevel: number): SpiderEvolution {
  const clamped = Math.max(1, Math.min(SPIDER_EVOLUTIONS.length, Math.floor(gameLevel)));
  return SPIDER_EVOLUTIONS[clamped - 1];
}
