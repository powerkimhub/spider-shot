export type EnemyKind =
  | 'rogue-packet'
  | 'drift-ping'
  | 'edge-shielder'
  | 'zombie-vm'
  | 'burst-worker'
  | 'spin-node'
  | 'snipe-proxy'
  | 'lockin-turret'
  | 'cloaked-dash'
  | 'ddos-carrier'
  | 'billing-mine'
  | 'mirror-stalker'
  | 'core-sentinel';

export interface WaveSpawn {
  delaySec: number;
  kind: EnemyKind;
  count: number;
  formation: 'line' | 'v' | 'sides' | 'random' | 'center';
  spacingMs: number;
}

export interface BossConfig {
  name: string;
  subtitle: string;
  spriteKey: 'boss-frame' | 'boss-singularity';
  hp: number;
  score: number;
  patternId: 1 | 2 | 3 | 4 | 5;
  accentColor: number;
}

export interface LevelScenario {
  level: number;
  name: string;
  koreanName: string;
  bgTop: number;
  bgBottom: number;
  gridColor: number;
  waves: WaveSpawn[];
  bossDelaySec: number;
  boss: BossConfig;
  hpMultiplier: number;
  bulletSpeedMultiplier: number;
  isOverclock: boolean;
}

export const CAMPAIGN_LEVELS: readonly LevelScenario[] = [
  {
    level: 1,
    name: 'EDGE GATEWAY',
    koreanName: '엣지 게이트웨이',
    bgTop: 0x050e24,
    bgBottom: 0x0b1f44,
    gridColor: 0x38bdf8,
    hpMultiplier: 1.0,
    bulletSpeedMultiplier: 1.0,
    isOverclock: false,
    bossDelaySec: 26,
    waves: [
      { delaySec: 1.0, kind: 'rogue-packet', count: 5, formation: 'v', spacingMs: 360 },
      { delaySec: 5.5, kind: 'drift-ping', count: 6, formation: 'sides', spacingMs: 420 },
      { delaySec: 10.5, kind: 'rogue-packet', count: 5, formation: 'line', spacingMs: 280 },
      { delaySec: 14.0, kind: 'edge-shielder', count: 2, formation: 'center', spacingMs: 900 },
      { delaySec: 18.5, kind: 'drift-ping', count: 6, formation: 'v', spacingMs: 340 },
      { delaySec: 22.0, kind: 'edge-shielder', count: 3, formation: 'line', spacingMs: 650 },
    ],
    boss: {
      name: 'GATEKEEPER-01',
      subtitle: 'NAT-CRUSHER',
      spriteKey: 'boss-frame',
      hp: 820,
      score: 4500,
      patternId: 1,
      accentColor: 0x38bdf8,
    },
  },
  {
    level: 2,
    name: 'COMPUTE FOUNDRY',
    koreanName: '컴퓨트 파운드리',
    bgTop: 0x1a0d08,
    bgBottom: 0x31180c,
    gridColor: 0xf59e0b,
    hpMultiplier: 1.15,
    bulletSpeedMultiplier: 1.06,
    isOverclock: false,
    bossDelaySec: 29,
    waves: [
      { delaySec: 1.0, kind: 'burst-worker', count: 4, formation: 'line', spacingMs: 450 },
      { delaySec: 5.5, kind: 'zombie-vm', count: 5, formation: 'v', spacingMs: 420 },
      { delaySec: 10.5, kind: 'spin-node', count: 2, formation: 'sides', spacingMs: 700 },
      { delaySec: 15.0, kind: 'burst-worker', count: 5, formation: 'sides', spacingMs: 380 },
      { delaySec: 19.5, kind: 'zombie-vm', count: 6, formation: 'random', spacingMs: 360 },
      { delaySec: 24.0, kind: 'spin-node', count: 3, formation: 'line', spacingMs: 620 },
    ],
    boss: {
      name: 'HYPERVISOR-X',
      subtitle: 'FORK-BOMB',
      spriteKey: 'boss-frame',
      hp: 1350,
      score: 7000,
      patternId: 2,
      accentColor: 0xf59e0b,
    },
  },
  {
    level: 3,
    name: 'VPC LABYRINTH',
    koreanName: 'VPC 미궁망',
    bgTop: 0x120826,
    bgBottom: 0x24104a,
    gridColor: 0xa855f7,
    hpMultiplier: 1.32,
    bulletSpeedMultiplier: 1.12,
    isOverclock: false,
    bossDelaySec: 31,
    waves: [
      { delaySec: 1.0, kind: 'snipe-proxy', count: 4, formation: 'sides', spacingMs: 460 },
      { delaySec: 5.5, kind: 'lockin-turret', count: 3, formation: 'line', spacingMs: 680 },
      { delaySec: 10.5, kind: 'cloaked-dash', count: 6, formation: 'v', spacingMs: 340 },
      { delaySec: 15.5, kind: 'snipe-proxy', count: 5, formation: 'line', spacingMs: 420 },
      { delaySec: 20.5, kind: 'lockin-turret', count: 3, formation: 'center', spacingMs: 650 },
      { delaySec: 25.0, kind: 'cloaked-dash', count: 6, formation: 'sides', spacingMs: 320 },
    ],
    boss: {
      name: 'ROUTING-HYDRA',
      subtitle: 'BGP-HIJACKER',
      spriteKey: 'boss-frame',
      hp: 2050,
      score: 10500,
      patternId: 3,
      accentColor: 0xc084fc,
    },
  },
  {
    level: 4,
    name: 'REGION NEXUS',
    koreanName: '리전 넥서스',
    bgTop: 0x1e0713,
    bgBottom: 0x360c24,
    gridColor: 0xf43f5e,
    hpMultiplier: 1.5,
    bulletSpeedMultiplier: 1.18,
    isOverclock: false,
    bossDelaySec: 33,
    waves: [
      { delaySec: 1.0, kind: 'mirror-stalker', count: 4, formation: 'sides', spacingMs: 500 },
      { delaySec: 6.0, kind: 'billing-mine', count: 6, formation: 'v', spacingMs: 380 },
      { delaySec: 11.0, kind: 'ddos-carrier', count: 2, formation: 'center', spacingMs: 950 },
      { delaySec: 16.5, kind: 'mirror-stalker', count: 5, formation: 'line', spacingMs: 420 },
      { delaySec: 22.0, kind: 'billing-mine', count: 6, formation: 'random', spacingMs: 360 },
      { delaySec: 27.0, kind: 'ddos-carrier', count: 2, formation: 'sides', spacingMs: 850 },
    ],
    boss: {
      name: 'QUOTA-TITAN',
      subtitle: 'THROTTLE-LORD',
      spriteKey: 'boss-frame',
      hp: 2900,
      score: 15000,
      patternId: 4,
      accentColor: 0xf43f5e,
    },
  },
  {
    level: 5,
    name: 'SINGULARITY CORE',
    koreanName: '싱귤래리티 코어',
    bgTop: 0x090b16,
    bgBottom: 0x1d1b38,
    gridColor: 0xfacc15,
    hpMultiplier: 1.72,
    bulletSpeedMultiplier: 1.24,
    isOverclock: false,
    bossDelaySec: 35,
    waves: [
      { delaySec: 1.0, kind: 'snipe-proxy', count: 5, formation: 'v', spacingMs: 380 },
      { delaySec: 6.0, kind: 'core-sentinel', count: 2, formation: 'sides', spacingMs: 850 },
      { delaySec: 11.5, kind: 'ddos-carrier', count: 2, formation: 'center', spacingMs: 900 },
      { delaySec: 17.0, kind: 'mirror-stalker', count: 5, formation: 'line', spacingMs: 400 },
      { delaySec: 22.5, kind: 'billing-mine', count: 6, formation: 'sides', spacingMs: 340 },
      { delaySec: 28.0, kind: 'core-sentinel', count: 3, formation: 'line', spacingMs: 700 },
    ],
    boss: {
      name: 'MONOLITH-ZERO',
      subtitle: 'VENDOR-LOCK SINGULARITY',
      spriteKey: 'boss-singularity',
      hp: 4200,
      score: 25000,
      patternId: 5,
      accentColor: 0xfacc15,
    },
  },
];

export function getLevelScenario(levelNumber: number): LevelScenario {
  if (levelNumber <= CAMPAIGN_LEVELS.length) {
    return CAMPAIGN_LEVELS[Math.max(1, levelNumber) - 1];
  }
  const overclockTier = levelNumber - CAMPAIGN_LEVELS.length;
  const template = CAMPAIGN_LEVELS[(levelNumber - 1) % CAMPAIGN_LEVELS.length];
  const hpScale = 1 + overclockTier * 0.42;
  const speedScale = Math.min(1.65, template.bulletSpeedMultiplier + overclockTier * 0.06);

  return {
    ...template,
    level: levelNumber,
    name: `OVERCLOCK ${levelNumber} — ${template.name}`,
    koreanName: `오버클럭 Lv.${levelNumber}`,
    hpMultiplier: template.hpMultiplier * hpScale,
    bulletSpeedMultiplier: speedScale,
    isOverclock: true,
    boss: {
      ...template.boss,
      name: `OC-${overclockTier} ${template.boss.name}`,
      hp: Math.round(template.boss.hp * hpScale * 1.35),
      score: Math.round(template.boss.score * (1 + overclockTier * 0.45)),
    },
  };
}
