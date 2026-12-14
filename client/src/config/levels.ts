export type EnemyKind =
  | 'rogue-packet'
  | 'drift-ping'
  | 'edge-shielder'
  | 'flank-raider'
  | 'zombie-vm'
  | 'burst-worker'
  | 'spin-node'
  | 'snipe-proxy'
  | 'lockin-turret'
  | 'cloaked-dash'
  | 'shield-orbiter'
  | 'ddos-carrier'
  | 'billing-mine'
  | 'mirror-stalker'
  | 'laser-drone'
  | 'core-sentinel'
  | 'void-splitter';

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
  moveSpeedMultiplier: number;
  fireRateMultiplier: number;
  bulletSpeedMultiplier: number;
  isOverclock: boolean;
}

export const CAMPAIGN_LEVELS: readonly LevelScenario[] = [
  {
    // Level 1 keeps the original approachable baseline difficulty.
    level: 1,
    name: 'EDGE GATEWAY',
    koreanName: '엣지 게이트웨이',
    bgTop: 0x050e24,
    bgBottom: 0x0b1f44,
    gridColor: 0x38bdf8,
    hpMultiplier: 1.0,
    moveSpeedMultiplier: 1.0,
    fireRateMultiplier: 1.0,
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
    hpMultiplier: 1.75,
    moveSpeedMultiplier: 1.08,
    fireRateMultiplier: 1.12,
    bulletSpeedMultiplier: 1.1,
    isOverclock: false,
    bossDelaySec: 30,
    waves: [
      { delaySec: 1.0, kind: 'burst-worker', count: 5, formation: 'line', spacingMs: 400 },
      { delaySec: 5.2, kind: 'flank-raider', count: 4, formation: 'sides', spacingMs: 480 },
      { delaySec: 9.8, kind: 'zombie-vm', count: 6, formation: 'v', spacingMs: 360 },
      { delaySec: 14.2, kind: 'spin-node', count: 2, formation: 'center', spacingMs: 750 },
      { delaySec: 18.5, kind: 'flank-raider', count: 5, formation: 'sides', spacingMs: 400 },
      { delaySec: 22.5, kind: 'burst-worker', count: 5, formation: 'v', spacingMs: 340 },
      { delaySec: 25.8, kind: 'spin-node', count: 3, formation: 'line', spacingMs: 600 },
    ],
    boss: {
      name: 'HYPERVISOR-X',
      subtitle: 'FORK-BOMB',
      spriteKey: 'boss-frame',
      hp: 3400,
      score: 7500,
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
    hpMultiplier: 2.9,
    moveSpeedMultiplier: 1.16,
    fireRateMultiplier: 1.24,
    bulletSpeedMultiplier: 1.2,
    isOverclock: false,
    bossDelaySec: 33,
    waves: [
      { delaySec: 1.0, kind: 'snipe-proxy', count: 4, formation: 'sides', spacingMs: 440 },
      { delaySec: 5.2, kind: 'shield-orbiter', count: 2, formation: 'center', spacingMs: 900 },
      { delaySec: 10.0, kind: 'cloaked-dash', count: 6, formation: 'v', spacingMs: 300 },
      { delaySec: 14.5, kind: 'lockin-turret', count: 3, formation: 'line', spacingMs: 620 },
      { delaySec: 19.0, kind: 'flank-raider', count: 5, formation: 'sides', spacingMs: 380 },
      { delaySec: 23.5, kind: 'snipe-proxy', count: 5, formation: 'line', spacingMs: 380 },
      { delaySec: 27.5, kind: 'shield-orbiter', count: 3, formation: 'line', spacingMs: 700 },
    ],
    boss: {
      name: 'ROUTING-HYDRA',
      subtitle: 'BGP-HIJACKER',
      spriteKey: 'boss-frame',
      hp: 7200,
      score: 12000,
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
    hpMultiplier: 4.6,
    moveSpeedMultiplier: 1.25,
    fireRateMultiplier: 1.38,
    bulletSpeedMultiplier: 1.3,
    isOverclock: false,
    bossDelaySec: 35,
    waves: [
      { delaySec: 1.0, kind: 'mirror-stalker', count: 5, formation: 'sides', spacingMs: 420 },
      { delaySec: 5.5, kind: 'laser-drone', count: 4, formation: 'line', spacingMs: 520 },
      { delaySec: 10.5, kind: 'ddos-carrier', count: 2, formation: 'center', spacingMs: 900 },
      { delaySec: 15.5, kind: 'billing-mine', count: 6, formation: 'v', spacingMs: 320 },
      { delaySec: 20.0, kind: 'shield-orbiter', count: 3, formation: 'sides', spacingMs: 650 },
      { delaySec: 24.8, kind: 'laser-drone', count: 4, formation: 'sides', spacingMs: 450 },
      { delaySec: 29.0, kind: 'ddos-carrier', count: 3, formation: 'line', spacingMs: 750 },
    ],
    boss: {
      name: 'QUOTA-TITAN',
      subtitle: 'THROTTLE-LORD',
      spriteKey: 'boss-frame',
      hp: 14500,
      score: 18000,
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
    hpMultiplier: 7.2,
    moveSpeedMultiplier: 1.35,
    fireRateMultiplier: 1.52,
    bulletSpeedMultiplier: 1.4,
    isOverclock: false,
    bossDelaySec: 38,
    waves: [
      { delaySec: 1.0, kind: 'laser-drone', count: 4, formation: 'sides', spacingMs: 440 },
      { delaySec: 5.5, kind: 'void-splitter', count: 2, formation: 'center', spacingMs: 950 },
      { delaySec: 11.0, kind: 'core-sentinel', count: 3, formation: 'line', spacingMs: 650 },
      { delaySec: 16.5, kind: 'mirror-stalker', count: 6, formation: 'v', spacingMs: 340 },
      { delaySec: 21.5, kind: 'billing-mine', count: 7, formation: 'sides', spacingMs: 300 },
      { delaySec: 26.5, kind: 'void-splitter', count: 2, formation: 'sides', spacingMs: 850 },
      { delaySec: 31.5, kind: 'core-sentinel', count: 3, formation: 'line', spacingMs: 600 },
    ],
    boss: {
      name: 'MONOLITH-ZERO',
      subtitle: 'VENDOR-LOCK SINGULARITY',
      spriteKey: 'boss-singularity',
      hp: 28000,
      score: 30000,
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
  const baseLv5 = CAMPAIGN_LEVELS[CAMPAIGN_LEVELS.length - 1];
  const hpScale = Math.pow(1.45, overclockTier);
  const speedScale = Math.min(1.85, baseLv5.bulletSpeedMultiplier + overclockTier * 0.08);
  const moveScale = Math.min(1.75, baseLv5.moveSpeedMultiplier + overclockTier * 0.07);
  const fireScale = Math.min(2.1, baseLv5.fireRateMultiplier + overclockTier * 0.12);

  return {
    ...template,
    level: levelNumber,
    name: `OVERCLOCK ${levelNumber} — ${template.name}`,
    koreanName: `오버클럭 Lv.${levelNumber}`,
    hpMultiplier: Number((baseLv5.hpMultiplier * hpScale).toFixed(2)),
    moveSpeedMultiplier: Number(moveScale.toFixed(2)),
    fireRateMultiplier: Number(fireScale.toFixed(2)),
    bulletSpeedMultiplier: Number(speedScale.toFixed(2)),
    isOverclock: true,
    boss: {
      ...template.boss,
      name: `OC-${overclockTier} ${template.boss.name}`,
      hp: Math.round(baseLv5.boss.hp * hpScale * 1.15),
      score: Math.round(baseLv5.boss.score * (1 + overclockTier * 0.45)),
    },
  };
}
