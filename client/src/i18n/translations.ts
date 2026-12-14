export type LanguageCode = 'ko' | 'en' | 'zh' | 'ja' | 'ilo';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
}

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  { code: 'en', nativeLabel: 'English' },
  { code: 'ko', nativeLabel: '한국어' },
  { code: 'zh', nativeLabel: '中文' },
  { code: 'ja', nativeLabel: '日本語' },
  { code: 'ilo', nativeLabel: 'Ilokano' },
];

export const DEFAULT_LANGUAGE: LanguageCode = 'en';
const LANG_STORAGE_KEY = 'spidershot_lang';

export interface EvolutionText {
  name: string;
  desc: string;
}

export interface UpgradeText {
  title: string;
  desc: string;
}

export interface TranslationBundle {
  subtitle: string;
  languageLabel: string;
  playerIdLabel: string;
  playerIdPlaceholder: string;
  idErrEmpty: string;
  idErrInvalid: string;
  btnStart: string;
  btnDemo: string;
  btnRanking: string;
  soundOn: string;
  soundOff: string;

  // Intro & Live Auto-Play Demo
  demoIntroTitle: string;
  demoSlide1Title: string;
  demoSlide1Desc: string;
  demoSlide2Title: string;
  demoSlide2Desc: string;
  demoSlide3Title: string;
  demoSlide3Desc: string;
  demoNextBtn: string;
  demoStartAutoBtn: string;
  demoSkipBtn: string;
  demoBannerBadge: string;
  demoPlayNowBtn: string;
  demoBackBtn: string;
  demoEvoToast: (lv: number) => string;
  demoCompleteTitle: string;
  demoCompleteDesc: string;
  liveTop3: string;
  loadingRanking: string;
  noRankingYet: string;
  serverConnectFail: string;
  controlsPc: string;
  controlsMobile: string;
  creditPrefix: string;

  // Leaderboard modal
  lbTitle: string;
  lbSubtitle: string;
  lbLoading: string;
  lbServerError: string;
  lbMyRank: string;
  lbScoreUnit: string;
  lbEmpty: string;
  lbTotalIds: (total: number, shown: number) => string;
  lbColRank: string;
  lbColPlayer: string;
  lbColScore: string;
  lbColLevel: string;
  lbColPlays: string;
  btnRefresh: string;
  btnClose: string;

  // Evolution & Upgrade draft
  missionCompleteTitle: string;
  levelClearTitle: (level: number) => string;
  evolvedSubtitle: string;
  overclockSubtitle: string;
  bonusClear: string;
  bonusNoHit: string;
  bonusTime: string;
  overclockReadyTitle: (nextLevel: number) => string;
  overclockReadyDesc: string;
  pickUpgradePrompt: (nextLevel: number) => string;
  btnFinishCampaign: string;

  // Pause & Game Over
  pauseTitle: string;
  pauseSubtitle: string;
  btnResume: string;
  btnToTitle: string;
  victoryTitle: string;
  gameOverTitle: string;
  resultPlayerId: string;
  resultFinalEvo: string;
  statMaxLevel: string;
  statMaxCombo: string;
  statGraze: string;
  submittingRank: string;
  newPersonalBest: string;
  keptPersonalBest: (scoreStr: string) => string;
  rankClimbed: (delta: number) => string;
  currentRankLine: (rank: number, total: number) => string;
  rankSubmitFail: (msg: string) => string;
  btnRetry: string;
  btnFullRanking: string;
  btnChangeId: string;

  // In-game HUD & banners
  overclockStageName: (level: number) => string;
  stageNames: Record<number, string>;
  overdriveReadyHud: string;
  overdriveHud: (pct: number) => string;
  empReadyBtn: string;

  // Evolutions (1..6)
  evolutions: Record<number, EvolutionText>;
  // Upgrades
  upgrades: Record<string, UpgradeText>;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  ko: {
    subtitle: 'CB-Spider 멀티 클라우드 진화 탄막 슈팅',
    languageLabel: 'Lang',
    playerIdLabel: 'PLAYER ID (랭킹 등록용 · 2~16자)',
    playerIdPlaceholder: '예: SpiderAce 또는 김스파이더',
    idErrEmpty: '플레이어 ID를 입력하세요.',
    idErrInvalid: 'ID는 2~16자의 영문, 숫자, 한글, _, - 만 사용할 수 있습니다.',
    btnStart: '🚀 출격 시작',
    btnDemo: '🎬 게임 소개 & 자동 데모',
    btnRanking: '🏆 ID별 랭킹',
    soundOn: '🔊 사운드 ON',
    soundOff: '🔇 사운드 OFF',
    demoIntroTitle: '🎬 SpiderShot 소개',
    demoSlide1Title: '1. 멀티 클라우드 수호전',
    demoSlide1Desc: '오픈소스 수호자 CB-Spider가 되어 독점 AI MONOLITH-ZERO의 침공을 막아내는 세로형 탄막 슈팅 게임입니다.',
    demoSlide2Title: '2. 레벨 클리어 진화 (Lv.1 ➔ Lv.6+)',
    demoSlide2Desc: '스테이지 보스를 격파할 때마다 CB-Spider 아이콘이 더 강력한 외형·무기·궤도 드론으로 진화하고 강화 카드를 선택합니다.',
    demoSlide3Title: '3. 코어 회피 · GRAZE · 거미줄 EMP',
    demoSlide3Desc: '자동 사격 중 탄막을 아슬아슬하게 스치면(GRAZE) 게이지가 차오르며, WEB-PULSE EMP로 모든 적 탄막을 보석으로 바꿉니다!',
    demoNextBtn: '다음 ➔',
    demoStartAutoBtn: '▶ 자동 플레이 보기',
    demoSkipBtn: '바로 데모 보기',
    demoBannerBadge: 'AUTO DEMO · 랭킹 미반영',
    demoPlayNowBtn: '🚀 직접 플레이하기',
    demoBackBtn: '타이틀로',
    demoEvoToast: (lv) => `⚡ DEMO 진화! Lv.${lv}`,
    demoCompleteTitle: '🎬 데모 시연 완료!',
    demoCompleteDesc: '이제 플레이어 ID를 입력하고 실제 1위에 도전해 보세요!',
    liveTop3: 'LIVE TOP 3 RANKING',
    loadingRanking: '랭킹 불러오는 중...',
    noRankingYet: '아직 등록된 기록이 없습니다. 첫 1위에 도전하세요!',
    serverConnectFail: '랭킹 서버 연결 실패',
    controlsPc:
      '<strong>PC:</strong> WASD / 방향키 또는 마우스 드래그 · <strong>Space/우클릭</strong> 오버드라이브 · <strong>Shift</strong> 정밀이동',
    controlsMobile:
      '<strong>모바일:</strong> 화면 아무 곳이나 드래그(손가락 가림 없음) · <strong>더블탭/EMP버튼</strong> 오버드라이브',
    creditPrefix: '컨셉 & 개발:',

    lbTitle: '🏆 ID별 실시간 랭킹',
    lbSubtitle: '동일 ID는 최고 점수 기준으로 순위가 집계됩니다',
    lbLoading: '랭킹 데이터를 불러오는 중...',
    lbServerError: '랭킹 서버에 연결할 수 없습니다.',
    lbMyRank: '내 순위',
    lbScoreUnit: '점',
    lbEmpty: '등록된 플레이어 기록이 없습니다.',
    lbTotalIds: (total, shown) => `총 등록 ID: ${total}명 (TOP ${shown})`,
    lbColRank: '등수',
    lbColPlayer: '플레이어 ID',
    lbColScore: '최고 점수',
    lbColLevel: '레벨',
    lbColPlays: '판수',
    btnRefresh: '🔄 새로고침',
    btnClose: '닫기',

    missionCompleteTitle: '👑 MISSION COMPLETE!',
    levelClearTitle: (lv) => `⚡ LEVEL ${lv} CLEAR!`,
    evolvedSubtitle: 'CB-SPIDER가 더 강력한 아이콘으로 진화했습니다!',
    overclockSubtitle: '무한 오버클럭 모드로 최고 점수에 도전하세요!',
    bonusClear: '클리어',
    bonusNoHit: '노히트',
    bonusTime: '타임',
    overclockReadyTitle: (nextLv) => `⚡ OVERCLOCK LV.${nextLv} 진입 준비`,
    overclockReadyDesc: '오버클럭 소버린 각성 폼으로 무한 랭킹 도전을 이어갑니다!',
    pickUpgradePrompt: (nextLv) => `강화 모듈 1개를 선택하여 다음 레벨(Lv.${nextLv}) 출격:`,
    btnFinishCampaign: '🏁 캠페인 완료 & 즉시 랭킹 등록',

    pauseTitle: '⏸ PAUSED',
    pauseSubtitle: '잠시 작전을 중지했습니다',
    btnResume: '▶ 계속 플레이',
    btnToTitle: '타이틀로',
    victoryTitle: '🏆 MISSION VICTORY!',
    gameOverTitle: '💥 MISSION OVER',
    resultPlayerId: '플레이어 ID:',
    resultFinalEvo: '최종 진화 단계',
    statMaxLevel: '도달 레벨',
    statMaxCombo: '최대 콤보',
    statGraze: '스치기(Graze)',
    submittingRank: '랭킹 서버에 기록을 등록하는 중...',
    newPersonalBest: '🎉 NEW PERSONAL BEST!',
    keptPersonalBest: (s) => `최고 기록 유지 (${s}점)`,
    rankClimbed: (d) => `(▲${d} 계단 상승!)`,
    currentRankLine: (rank, total) => `현재 전체 등수: <strong style="font-size:16px;color:#fde047;">#${rank}</strong> / ${total}명`,
    rankSubmitFail: (msg) => `랭킹 등록 실패: ${msg}`,
    btnRetry: '🔁 다시 출격',
    btnFullRanking: '🏆 전체 랭킹',
    btnChangeId: 'ID 변경 / 타이틀',

    overclockStageName: (lv) => `오버클럭 Lv.${lv}`,
    stageNames: {
      1: '엣지 게이트웨이',
      2: '컴퓨트 파운드리',
      3: 'VPC 미궁망',
      4: '리전 넥서스',
      5: '싱귤래리티 코어',
    },
    overdriveReadyHud: 'WEB-PULSE READY! [SPACE / EMP]',
    overdriveHud: (pct) => `WEB-PULSE EMP ${pct}%`,
    empReadyBtn: 'EMP\nREADY!',

    evolutions: {
      1: { name: '정찰 스파이더', desc: '기본형 CB-Spider. 빠른 직선 패킷탄으로 정밀 사격.' },
      2: { name: '트윈링크 스파이더', desc: '듀얼 안테나 & 쌍발 블래스터 장착! 연사속도 +15% 향상.' },
      3: { name: '메시가드 스파이더', desc: '코발트 외골격 & 육각 쉴드 전개! 3방향 확산 웹 캐논 + 최대 HP +1.' },
      4: { name: '하이퍼클러스터 스파이더', desc: '좌우 궤도 드론 2기 합체! 5방향 고화력 + 자동 유도 패킷 발사.' },
      5: { name: '소버린 옴니 스파이더', desc: '최종 캠페인 각성 폼! 중앙 관통 레일빔 + 5방향 플라즈마 + 고속 유도 드론.' },
      6: { name: '오버클럭 소버린', desc: '무한 오버클럭 전용 각성 폼! 프리즘 오라·초고속 관통 레일건·5방향 오버드라이브.' },
    },
    upgrades: {
      'turbo-clock': { title: '연사 클럭 가속', desc: '무기 연사 속도 +18% (중첩 가능)' },
      'plasma-overvolt': { title: '플라즈마 화력 증폭', desc: '모든 공격 피해량 +22% (중첩 가능)' },
      'cloud-shield': { title: '멀티 클라우드 보호막', desc: '최대 HP +1 증가 및 현재 HP +2 즉시 회복' },
      'homing-microbots': { title: '유도 마이크로 패킷', desc: '가장 가까운 적을 자동 추적하는 유도탄 발사/강화' },
      'overdrive-capacitor': { title: '오버드라이브 축전기', desc: '오버드라이브 충전 속도 +35% 및 즉시 +50% 충전' },
      'magnet-mesh': { title: '데이터 자석 메쉬', desc: '아이템 흡수 범위 대폭 확대 + 획득 점수 +15%' },
    },
  },

  en: {
    subtitle: 'CB-Spider Multi-Cloud Evolution Bullet-Hell Shooter',
    languageLabel: 'Lang',
    playerIdLabel: 'PLAYER ID (For Ranking · 2–16 chars)',
    playerIdPlaceholder: 'e.g. SpiderAce or Cloud_01',
    idErrEmpty: 'Please enter a Player ID.',
    idErrInvalid: 'ID must be 2–16 chars using letters, digits, Korean, _, or -.',
    btnStart: '🚀 Launch Mission',
    btnDemo: '🎬 Game Intro & Auto Demo',
    btnRanking: '🏆 Leaderboard',
    soundOn: '🔊 Sound ON',
    soundOff: '🔇 Sound OFF',
    demoIntroTitle: '🎬 About SpiderShot',
    demoSlide1Title: '1. Defend the Multi-Cloud Mesh',
    demoSlide1Desc: 'Pilot open-source guardian CB-Spider against rogue monopoly AI MONOLITH-ZERO in fast vertical bullet-hell action.',
    demoSlide2Title: '2. Level-Clear Evolution (Lv.1 ➔ Lv.6+)',
    demoSlide2Desc: 'Every boss victory evolves CB-Spider’s icon, weapon spread, and orbital drones — plus a 3-choice roguelite upgrade draft.',
    demoSlide3Title: '3. Core Dodge · GRAZE · Web-Pulse EMP',
    demoSlide3Desc: 'Auto-fire lets you focus on dodging. Skim bullets (GRAZE) to charge WEB-PULSE EMP and convert enemy bullets into score gems!',
    demoNextBtn: 'Next ➔',
    demoStartAutoBtn: '▶ Watch Auto-Play',
    demoSkipBtn: 'Skip to Demo',
    demoBannerBadge: 'AUTO DEMO · Unranked',
    demoPlayNowBtn: '🚀 Play Now',
    demoBackBtn: 'Title',
    demoEvoToast: (lv) => `⚡ DEMO EVOLUTION! Lv.${lv}`,
    demoCompleteTitle: '🎬 Demo Complete!',
    demoCompleteDesc: 'Ready to pilot CB-Spider yourself and climb the live ID leaderboard?',
    liveTop3: 'LIVE TOP 3 RANKING',
    loadingRanking: 'Loading rankings...',
    noRankingYet: 'No scores yet. Claim the #1 spot!',
    serverConnectFail: 'Failed to connect to ranking server',
    controlsPc:
      '<strong>PC:</strong> WASD / Arrows or Mouse Drag · <strong>Space/Right-Click</strong> Overdrive · <strong>Shift</strong> Focus',
    controlsMobile:
      '<strong>Mobile:</strong> Drag anywhere (no finger occlusion) · <strong>Double-Tap / EMP</strong> Overdrive',
    creditPrefix: 'Concept & Dev:',

    lbTitle: '🏆 Live ID Leaderboard',
    lbSubtitle: 'Rankings are sorted by each ID’s highest score',
    lbLoading: 'Loading leaderboard...',
    lbServerError: 'Unable to reach the ranking server.',
    lbMyRank: 'My Rank',
    lbScoreUnit: 'pts',
    lbEmpty: 'No player records registered yet.',
    lbTotalIds: (total, shown) => `Total IDs: ${total} (TOP ${shown})`,
    lbColRank: 'Rank',
    lbColPlayer: 'Player ID',
    lbColScore: 'Best Score',
    lbColLevel: 'Lv',
    lbColPlays: 'Runs',
    btnRefresh: '🔄 Refresh',
    btnClose: 'Close',

    missionCompleteTitle: '👑 MISSION COMPLETE!',
    levelClearTitle: (lv) => `⚡ LEVEL ${lv} CLEAR!`,
    evolvedSubtitle: 'CB-SPIDER evolved into a stronger form!',
    overclockSubtitle: 'Push for the top rank in Endless Overclock!',
    bonusClear: 'Clear',
    bonusNoHit: 'No-Hit',
    bonusTime: 'Time',
    overclockReadyTitle: (nextLv) => `⚡ ENTERING OVERCLOCK LV.${nextLv}`,
    overclockReadyDesc: 'Continue endless rank challenge in Overclock Sovereign form!',
    pickUpgradePrompt: (nextLv) => `Choose 1 module to deploy for Lv.${nextLv}:`,
    btnFinishCampaign: '🏁 Finish Campaign & Submit Rank',

    pauseTitle: '⏸ PAUSED',
    pauseSubtitle: 'Mission on hold',
    btnResume: '▶ Resume',
    btnToTitle: 'Title',
    victoryTitle: '🏆 MISSION VICTORY!',
    gameOverTitle: '💥 MISSION OVER',
    resultPlayerId: 'Player ID:',
    resultFinalEvo: 'Final Evolution',
    statMaxLevel: 'Level Reached',
    statMaxCombo: 'Max Combo',
    statGraze: 'Graze',
    submittingRank: 'Submitting score to ranking server...',
    newPersonalBest: '🎉 NEW PERSONAL BEST!',
    keptPersonalBest: (s) => `Personal best kept (${s} pts)`,
    rankClimbed: (d) => `(▲${d} rank up!)`,
    currentRankLine: (rank, total) => `Global Rank: <strong style="font-size:16px;color:#fde047;">#${rank}</strong> / ${total}`,
    rankSubmitFail: (msg) => `Submit failed: ${msg}`,
    btnRetry: '🔁 Retry',
    btnFullRanking: '🏆 Leaderboard',
    btnChangeId: 'Change ID / Title',

    overclockStageName: (lv) => `Overclock Lv.${lv}`,
    stageNames: {
      1: 'EDGE GATEWAY',
      2: 'COMPUTE FOUNDRY',
      3: 'VPC LABYRINTH',
      4: 'REGION NEXUS',
      5: 'SINGULARITY CORE',
    },
    overdriveReadyHud: 'WEB-PULSE READY! [SPACE / EMP]',
    overdriveHud: (pct) => `WEB-PULSE EMP ${pct}%`,
    empReadyBtn: 'EMP\nREADY!',

    evolutions: {
      1: { name: 'Scout Spider', desc: 'Classic CB-Spider form. Fast precision straight silk-packets.' },
      2: { name: 'Twin-Link Spider', desc: 'Dual cloud antennae & twin blasters! +15% fire rate.' },
      3: { name: 'Mesh-Guard Spider', desc: 'Cobalt exoskeleton & hex shield! 3-way web cannon + Max HP +1.' },
      4: { name: 'Hyper-Cluster Spider', desc: 'Dual orbital drones deployed! 5-way beam + homing packets.' },
      5: { name: 'Sovereign Omni-Spider', desc: 'Campaign apex form! Piercing railgun + 5-way plasma + fast drones.' },
      6: { name: 'Overclock Sovereign', desc: 'Endless Overclock awakened form! Prism aura + hyper piercing rail-array + dual drones.' },
    },
    upgrades: {
      'turbo-clock': { title: 'Turbo Clock', desc: 'Fire rate +18% (stackable)' },
      'plasma-overvolt': { title: 'Plasma Overvolt', desc: 'All weapon damage +22% (stackable)' },
      'cloud-shield': { title: 'Cloud Shield', desc: 'Max HP +1 and restore +2 HP immediately' },
      'homing-microbots': { title: 'Homing Micro-Bots', desc: 'Add/upgrade auto-tracking homing packets' },
      'overdrive-capacitor': { title: 'Overdrive Capacitor', desc: 'Overdrive charge +35% and instant +50% energy' },
      'magnet-mesh': { title: 'Magnet Mesh', desc: 'Wider item pickup radius + Score bonus +15%' },
    },
  },

  zh: {
    subtitle: 'CB-Spider 多云进化弹幕射击游戏',
    languageLabel: 'Lang',
    playerIdLabel: '玩家 ID（排行榜登记 · 2~16字符）',
    playerIdPlaceholder: '例如: SpiderAce 或 Cloud_01',
    idErrEmpty: '请输入玩家 ID。',
    idErrInvalid: 'ID 需为 2~16 位字母、数字、韩文、_ 或 -。',
    btnStart: '🚀 开始出击',
    btnDemo: '🎬 游戏介绍与自动演示',
    btnRanking: '🏆 ID 排行榜',
    soundOn: '🔊 音效 开',
    soundOff: '🔇 音效 关',
    demoIntroTitle: '🎬 SpiderShot 简介',
    demoSlide1Title: '1. 多云网络防卫战',
    demoSlide1Desc: '操控开源守护者 CB-Spider，迎击垄断 AI MONOLITH-ZERO 的纵版弹幕射击游戏。',
    demoSlide2Title: '2. 通关进化系统 (Lv.1 ➔ Lv.6+)',
    demoSlide2Desc: '每击败关卡 Boss，CB-Spider 图标与火力都会强力进化，并可从 3 张强化卡中任选 1 张构建流派。',
    demoSlide3Title: '3. 核心闪避 · 擦弹 · 蛛网 EMP',
    demoSlide3Desc: '自动射击专注走位！擦弹(GRAZE)快速充能，释放 WEB-PULSE EMP 将全屏敌弹转化为高分宝石！',
    demoNextBtn: '下一步 ➔',
    demoStartAutoBtn: '▶ 观看自动演示',
    demoSkipBtn: '直接观看演示',
    demoBannerBadge: '自动演示 · 不计入排名',
    demoPlayNowBtn: '🚀 立即亲自游玩',
    demoBackBtn: '主界面',
    demoEvoToast: (lv) => `⚡ 演示进化！Lv.${lv}`,
    demoCompleteTitle: '🎬 自动演示结束！',
    demoCompleteDesc: '现在就输入玩家 ID，亲自挑战实时排行榜第一名吧！',
    liveTop3: '实时 TOP 3 排名',
    loadingRanking: '正在加载排行榜...',
    noRankingYet: '暂无记录，快来冲击第一名！',
    serverConnectFail: '排行榜服务器连接失败',
    controlsPc:
      '<strong>PC:</strong> WASD / 方向键或鼠标拖动 · <strong>空格/右键</strong> 过载脉冲 · <strong>Shift</strong> 精准慢速移动',
    controlsMobile:
      '<strong>手机:</strong> 屏幕任意位置拖动（不遮挡机体） · <strong>双击/EMP按钮</strong> 释放过载',
    creditPrefix: '创意与开发:',

    lbTitle: '🏆 ID 实时排行榜',
    lbSubtitle: '相同 ID 按历史最高分计入排名',
    lbLoading: '正在获取排行数据...',
    lbServerError: '无法连接到排行榜服务器。',
    lbMyRank: '我的排名',
    lbScoreUnit: '分',
    lbEmpty: '尚无玩家记录。',
    lbTotalIds: (total, shown) => `已登记 ID：${total}人（前 ${shown} 名）`,
    lbColRank: '名次',
    lbColPlayer: '玩家 ID',
    lbColScore: '最高分',
    lbColLevel: '关卡',
    lbColPlays: '局数',
    btnRefresh: '🔄 刷新',
    btnClose: '关闭',

    missionCompleteTitle: '👑 任务完成！',
    levelClearTitle: (lv) => `⚡ 第 ${lv} 关通关！`,
    evolvedSubtitle: 'CB-SPIDER 已进化为更强形态！',
    overclockSubtitle: '进入无限超频模式冲击更高排名！',
    bonusClear: '通关',
    bonusNoHit: '无伤',
    bonusTime: '竞速',
    overclockReadyTitle: (nextLv) => `⚡ 准备进入超频第 ${nextLv} 关`,
    overclockReadyDesc: '以超频主宰觉醒形态继续挑战无限高分榜！',
    pickUpgradePrompt: (nextLv) => `选择 1 个强化模块出击第 ${nextLv} 关：`,
    btnFinishCampaign: '🏁 结束战役并立即登记排名',

    pauseTitle: '⏸ 已暂停',
    pauseSubtitle: '作战暂时中止',
    btnResume: '▶ 继续游戏',
    btnToTitle: '返回主界面',
    victoryTitle: '🏆 战役胜利！',
    gameOverTitle: '💥 作战结束',
    resultPlayerId: '玩家 ID:',
    resultFinalEvo: '最终进化形态',
    statMaxLevel: '到达关卡',
    statMaxCombo: '最大连击',
    statGraze: '擦弹(Graze)',
    submittingRank: '正在向服务器提交战绩...',
    newPersonalBest: '🎉 刷新个人最高纪录！',
    keptPersonalBest: (s) => `保留历史最高分 (${s}分)`,
    rankClimbed: (d) => `(▲上升 ${d} 名！)`,
    currentRankLine: (rank, total) => `当前总排名: <strong style="font-size:16px;color:#fde047;">#${rank}</strong> / ${total}人`,
    rankSubmitFail: (msg) => `排名提交失败: ${msg}`,
    btnRetry: '🔁 再次出击',
    btnFullRanking: '🏆 完整排行',
    btnChangeId: '更换 ID / 主界面',

    overclockStageName: (lv) => `超频 Lv.${lv}`,
    stageNames: {
      1: '边缘网关',
      2: '计算铸造厂',
      3: 'VPC 迷宫网',
      4: '区域枢纽',
      5: '奇点核心',
    },
    overdriveReadyHud: 'WEB-PULSE 就绪! [空格 / EMP]',
    overdriveHud: (pct) => `WEB-PULSE EMP ${pct}%`,
    empReadyBtn: 'EMP\n就绪!',

    evolutions: {
      1: { name: '侦察蜘蛛', desc: '经典 CB-Spider 基础形态，高速直线精准连射。' },
      2: { name: '双链蜘蛛', desc: '搭载双天线与双联炮塔，射速提升 +15%。' },
      3: { name: '网格守卫蜘蛛', desc: '钴蓝外骨骼与六边形护盾，3向扩散炮 + 最大生命 +1。' },
      4: { name: '超集群蜘蛛', desc: '部署双侧轨道无人机，5向强力光束 + 自动追踪弹。' },
      5: { name: '主宰全能蜘蛛', desc: '战役终极觉醒形态！中央穿透磁轨炮 + 5向等离子 + 高速无人机。' },
      6: { name: '超频主宰蜘蛛', desc: '无限超频专属觉醒形态！棱镜光环 + 超高速穿透磁轨炮 + 双无人机。' },
    },
    upgrades: {
      'turbo-clock': { title: '射速超频', desc: '武器射速 +18%（可叠加）' },
      'plasma-overvolt': { title: '等离子过压', desc: '所有攻击伤害 +22%（可叠加）' },
      'cloud-shield': { title: '多云护盾', desc: '最大生命 +1 并立即恢复 2 点生命' },
      'homing-microbots': { title: '追踪微包', desc: '新增/强化自动追踪最近敌人的导弹' },
      'overdrive-capacitor': { title: '过载电容', desc: '过载充能速度 +35% 并立即充能 +50%' },
      'magnet-mesh': { title: '数据磁网', desc: '大幅扩大拾取范围 + 得分加成 +15%' },
    },
  },

  ja: {
    subtitle: 'CB-Spider マルチクラウド進化弾幕シューティング',
    languageLabel: 'Lang',
    playerIdLabel: 'プレイヤー ID（ランキング登録用・2〜16文字）',
    playerIdPlaceholder: '例: SpiderAce または Cloud_01',
    idErrEmpty: 'プレイヤー ID を入力してください。',
    idErrInvalid: 'IDは2〜16文字の英数字・韓国語・_・- のみ使用できます。',
    btnStart: '🚀 出撃スタート',
    btnDemo: '🎬 ゲーム紹介＆自動デモ',
    btnRanking: '🏆 ID別ランキング',
    soundOn: '🔊 サウンド ON',
    soundOff: '🔇 サウンド OFF',
    demoIntroTitle: '🎬 SpiderShot ガイド',
    demoSlide1Title: '1. マルチクラウド防衛戦',
    demoSlide1Desc: 'オープンソース守護者 CB-Spider を操作し、独占AI MONOLITH-ZERO を撃退する縦スクロール弾幕シューティング！',
    demoSlide2Title: '2. レベル進化 (Lv.1 ➔ Lv.6+)',
    demoSlide2Desc: 'ボス撃破ごとに CB-Spider のアイコンと武装が大幅進化！さらに3択アップグレードカードでビルドを構築できます。',
    demoSlide3Title: '3. コア回避・グレイズ・EMP',
    demoSlide3Desc: 'オート射撃で回避に集中！弾をかすめて(GRAZE)ゲージを溜め、WEB-PULSE EMP で敵弾をすべてスコア宝石に変換！',
    demoNextBtn: '次へ ➔',
    demoStartAutoBtn: '▶ 自動プレイを見る',
    demoSkipBtn: 'すぐデモ再生',
    demoBannerBadge: 'AUTO DEMO・ランキング対象外',
    demoPlayNowBtn: '🚀 今すぐプレイ',
    demoBackBtn: 'タイトルへ',
    demoEvoToast: (lv) => `⚡ DEMO進化！Lv.${lv}`,
    demoCompleteTitle: '🎬 デモ再生完了！',
    demoCompleteDesc: 'プレイヤーIDを入力してリアルタイムランキング1位に挑戦しましょう！',
    liveTop3: 'LIVE TOP 3 RANKING',
    loadingRanking: 'ランキング読込中...',
    noRankingYet: 'まだ記録がありません。最初の1位を目指そう！',
    serverConnectFail: 'ランキングサーバー接続エラー',
    controlsPc:
      '<strong>PC:</strong> WASD / 矢印キー・マウスドラッグ · <strong>Space/右クリック</strong> オーバードライブ · <strong>Shift</strong> 低速精密移動',
    controlsMobile:
      '<strong>スマホ:</strong> 画面のどこでもドラッグ（指で隠れない操作） · <strong>ダブルタップ/EMP</strong> オーバードライブ',
    creditPrefix: 'コンセプト & 開発:',

    lbTitle: '🏆 ID別リアルタイムランキング',
    lbSubtitle: '同じIDはハイスコア基準で順位が集計されます',
    lbLoading: 'ランキングデータを取得中...',
    lbServerError: 'ランキングサーバーに接続できません。',
    lbMyRank: '自分の順位',
    lbScoreUnit: '点',
    lbEmpty: '登録された記録がありません。',
    lbTotalIds: (total, shown) => `登録ID数: ${total}人（上位 ${shown} 名）`,
    lbColRank: '順位',
    lbColPlayer: 'プレイヤー ID',
    lbColScore: 'ハイスコア',
    lbColLevel: 'Lv',
    lbColPlays: '回数',
    btnRefresh: '🔄 更新',
    btnClose: '閉じる',

    missionCompleteTitle: '👑 MISSION COMPLETE!',
    levelClearTitle: (lv) => `⚡ LEVEL ${lv} CLEAR!`,
    evolvedSubtitle: 'CB-SPIDERがさらに強力な姿へ進化しました！',
    overclockSubtitle: '無限オーバークロックで最高スコアに挑戦！',
    bonusClear: 'クリア',
    bonusNoHit: 'ノーミス',
    bonusTime: 'タイム',
    overclockReadyTitle: (nextLv) => `⚡ OVERCLOCK LV.${nextLv} 突入準備`,
    overclockReadyDesc: 'オーバークロック・ソブリン形態で無限ランキング挑戦を続けます！',
    pickUpgradePrompt: (nextLv) => `強化モジュールを1つ選んで Lv.${nextLv} へ出撃:`,
    btnFinishCampaign: '🏁 キャンペーン終了＆ランキング登録',

    pauseTitle: '⏸ PAUSED',
    pauseSubtitle: '作戦を一時停止中',
    btnResume: '▶ 再開する',
    btnToTitle: 'タイトルへ',
    victoryTitle: '🏆 MISSION VICTORY!',
    gameOverTitle: '💥 MISSION OVER',
    resultPlayerId: 'プレイヤー ID:',
    resultFinalEvo: '最終進化段階',
    statMaxLevel: '到達レベル',
    statMaxCombo: '最大コンボ',
    statGraze: 'グレイズ',
    submittingRank: 'ランキングサーバーへ記録を送信中...',
    newPersonalBest: '🎉 自己ベスト更新！',
    keptPersonalBest: (s) => `自己ベスト維持 (${s}点)`,
    rankClimbed: (d) => `(▲${d} ランクアップ！)`,
    currentRankLine: (rank, total) => `現在の総合順位: <strong style="font-size:16px;color:#fde047;">#${rank}</strong> / ${total}人`,
    rankSubmitFail: (msg) => `ランキング登録失敗: ${msg}`,
    btnRetry: '🔁 再出撃',
    btnFullRanking: '🏆 全ランキング',
    btnChangeId: 'ID変更 / タイトル',

    overclockStageName: (lv) => `オーバークロック Lv.${lv}`,
    stageNames: {
      1: 'エッジゲートウェイ',
      2: 'コンピュート工場',
      3: 'VPC ラビリンス',
      4: 'リージョンネクサス',
      5: 'シンギュラリティコア',
    },
    overdriveReadyHud: 'WEB-PULSE 発動可能! [SPACE / EMP]',
    overdriveHud: (pct) => `WEB-PULSE EMP ${pct}%`,
    empReadyBtn: 'EMP\n準備OK!',

    evolutions: {
      1: { name: 'スカウトスパイダー', desc: '基本型 CB-Spider。高速な直線ショットで精密攻撃。' },
      2: { name: 'ツインリンクスパイダー', desc: 'デュアルアンテナ＆連装ブラスター装備！連射速度 +15%。' },
      3: { name: 'メッシュガードスパイダー', desc: 'コバルト装甲＆六角シールド展開！3方向拡散砲 + 最大HP +1。' },
      4: { name: 'ハイパークラスタースパイダー', desc: '左右に軌道ドローン2機配備！5方向ビーム + 追尾弾。' },
      5: { name: 'ソブリンオムニスパイダー', desc: 'キャンペーン最終形態！貫通レールガン + 5方向プラズマ + 高速ドローン。' },
      6: { name: 'オーバークロック・ソブリン', desc: '無限オーバークロック専用覚醒形態！プリズムオーラ＋超高速貫通レールガン。' },
    },
    upgrades: {
      'turbo-clock': { title: 'ターボクロック', desc: '武器連射速度 +18%（重複可）' },
      'plasma-overvolt': { title: 'プラズマ過電圧', desc: '全攻撃ダメージ +22%（重複可）' },
      'cloud-shield': { title: 'クラウドシールド', desc: '最大HP +1 ＆ 現在HP +2 即時回復' },
      'homing-microbots': { title: '追尾マイクロ弾', desc: '最も近い敵を自動追尾するミサイル追加/強化' },
      'overdrive-capacitor': { title: 'EMPコンデンサ', desc: 'EMPチャージ速度 +35% ＆ 即時 +50% 充填' },
      'magnet-mesh': { title: 'マグネットメッシュ', desc: 'アイテム回収範囲拡大 + 獲得スコア +15%' },
    },
  },

  // Authentic Philippine Ilokano localization
  ilo: {
    subtitle: 'CB-Spider Multi-Cloud Evolution a Panagpaltog',
    languageLabel: 'Lang',
    playerIdLabel: 'ID TI AGAY-AYAM (Para iti Ranggo · 2–16 letra)',
    playerIdPlaceholder: 'Kas: SpiderAce / Ilokano_01',
    idErrEmpty: 'Pangngaasi ta isuratmo ti ID ti agay-ayam.',
    idErrInvalid: 'Ti ID ket masapul a 2–16 a letra, numero, Koreano, _, wenno - laeng.',
    btnStart: '🚀 Irugi ti Mision',
    btnDemo: '🎬 Pakabuklan ken Auto Demo',
    btnRanking: '🏆 Ranggo babaen ti ID',
    soundOn: '🔊 Uni ON',
    soundOff: '🔇 Uni OFF',
    demoIntroTitle: '🎬 Maipapan iti SpiderShot',
    demoSlide1Title: '1. Salakniban ti Multi-Cloud',
    demoSlide1Desc: 'Agsakayka ken CB-Spider tapno labanan ti dakes nga AI a MONOLITH-ZERO iti napardas a panagpaltog!',
    demoSlide2Title: '2. Panagbalin a Napigpigsa (Lv.1 ➔ Lv.6+)',
    demoSlide2Desc: 'Tunggal maabakmo ti boss, umadu ti pigsa ken agbaliw ti porma ni CB-Spider, ken makapilika iti 1 a modyul.',
    demoSlide3Title: '3. Lisian ti Bala · GRAZE · EMP',
    demoSlide3Desc: 'Automatiko ti paltog! Ti asideg a pananglisia (GRAZE) ket mangkarga iti WEB-PULSE EMP a mangbalin kadagiti bala a puntos!',
    demoNextBtn: 'Sumaruno ➔',
    demoStartAutoBtn: '▶ Buyaen ti Auto-Play',
    demoSkipBtn: 'Dagus a Demo',
    demoBannerBadge: 'AUTO DEMO · Di Mairaman iti Ranggo',
    demoPlayNowBtn: '🚀 Agay-ayam Ita',
    demoBackBtn: 'Umuna',
    demoEvoToast: (lv) => `⚡ DEMO A PANAGBALIW! Lv.${lv}`,
    demoCompleteTitle: '🎬 Nalpas ti Demo!',
    demoCompleteDesc: 'Isuratmo ti ID-mo ket padasem nga agbalin a #1 iti ranggo!',
    liveTop3: 'AGDAMA A TOP 3 A RANGGO',
    loadingRanking: 'Agkarkarga ti ranggo...',
    noRankingYet: 'Awan pay nailista a rekord. Agbalinka a #1!',
    serverConnectFail: 'Saan a makakonekta iti server ti ranggo',
    controlsPc:
      '<strong>PC:</strong> WASD / Arrow wenno guyod ti Mouse · <strong>Space/Right-Click</strong> Overdrive · <strong>Shift</strong> Nainayad',
    controlsMobile:
      '<strong>Selpon:</strong> Guyoden sadino man iti screen · <strong>Double-Tap / EMP</strong> Overdrive',
    creditPrefix: 'Konsepto ken Nangaramid:',

    lbTitle: '🏆 Agdama a Ranggo babaen ti ID',
    lbSubtitle: 'Ti kangatuan a puntos ti tunggal ID ti maibilang',
    lbLoading: 'Agkarkarga iti datos ti ranggo...',
    lbServerError: 'Saan a madanon ti server ti ranggo.',
    lbMyRank: 'Ranggok',
    lbScoreUnit: 'pts',
    lbEmpty: 'Awan pay nailista a rekord ti agay-ayam.',
    lbTotalIds: (total, shown) => `Dagup dagiti ID: ${total} (TOP ${shown})`,
    lbColRank: 'Ranggo',
    lbColPlayer: 'ID ti Agay-ayam',
    lbColScore: 'Kangatuan',
    lbColLevel: 'Lebel',
    lbColPlays: 'Ay-ayam',
    btnRefresh: '🔄 Pabaruen',
    btnClose: 'Iserra',

    missionCompleteTitle: '👑 NALPAS TI MISION!',
    levelClearTitle: (lv) => `⚡ NALPAS TI LEBEL ${lv}!`,
    evolvedSubtitle: 'Nagbalin a napigpigsa a porma ti CB-SPIDER!',
    overclockSubtitle: 'Ituloy ti awan patinggana nga Overclock para iti #1!',
    bonusClear: 'Nalpas',
    bonusNoHit: 'Di Natamaan',
    bonusTime: 'Oras',
    overclockReadyTitle: (nextLv) => `⚡ AGSAKANA ITI OVERCLOCK LV.${nextLv}`,
    overclockReadyDesc: 'Ituloy ti kangatuan a ranggo babaen ti Overclock Sovereign!',
    pickUpgradePrompt: (nextLv) => `Piliem ti 1 a modyul para iti sumaruno a lebel (Lv.${nextLv}):`,
    btnFinishCampaign: '🏁 Iringpas ti Mision ken Ilista ti Ranggo',

    pauseTitle: '⏸ NAGSARDENG',
    pauseSubtitle: 'Naipasardeng pay laeng ti mision',
    btnResume: '▶ Ituloy ti Ay-ayam',
    btnToTitle: 'Agsubli',
    victoryTitle: '🏆 NAGBALLIGI TI MISION!',
    gameOverTitle: '💥 NALPAS TI AY-AYAM',
    resultPlayerId: 'ID ti Agay-ayam:',
    resultFinalEvo: 'Maudi a Porma',
    statMaxLevel: 'Nadanon a Lebel',
    statMaxCombo: 'Kangatuan a Combo',
    statGraze: 'Nagsagid (Graze)',
    submittingRank: 'Ipatpatulod ti puntos iti server ti ranggo...',
    newPersonalBest: '🎉 BARO A KANGATUAN A REKORD!',
    keptPersonalBest: (s) => `Naginayon ti kangatuan a rekord (${s} pts)`,
    rankClimbed: (d) => `(▲Nangatngato iti ${d} a ranggo!)`,
    currentRankLine: (rank, total) => `Agdama a Ranggo: <strong style="font-size:16px;color:#fde047;">#${rank}</strong> / ${total}`,
    rankSubmitFail: (msg) => `Napaay a nailista ti ranggo: ${msg}`,
    btnRetry: '🔁 Uliten Manen',
    btnFullRanking: '🏆 Amin a Ranggo',
    btnChangeId: 'Sukatan ti ID / Umuna',

    overclockStageName: (lv) => `Overclock Lv.${lv}`,
    stageNames: {
      1: 'EDGE GATEWAY',
      2: 'COMPUTE FOUNDRY',
      3: 'VPC LABYRINTH',
      4: 'REGION NEXUS',
      5: 'SINGULARITY CORE',
    },
    overdriveReadyHud: 'NAKASAGANA TI WEB-PULSE! [SPACE / EMP]',
    overdriveHud: (pct) => `WEB-PULSE EMP ${pct}%`,
    empReadyBtn: 'EMP\nSIGE!',

    evolutions: {
      1: { name: 'Scout Spider', desc: 'Kangrunaan a CB-Spider. Napardas ken nalinteg a paltog.' },
      2: { name: 'Twin-Link Spider', desc: 'Addaan dua nga antena ken doble a paltog! +15% kapardas.' },
      3: { name: 'Mesh-Guard Spider', desc: 'Napigsa a kalasag ken 3 a direksion a paltog + Max HP +1.' },
      4: { name: 'Hyper-Cluster Spider', desc: 'Dua a drone iti sikigan! 5 a paltog ken agsapsapul a bala.' },
      5: { name: 'Sovereign Omni-Spider', desc: 'Kangatuan a porma ti kampania! Tumagos a railgun + 5 a plasma + napardas a drone.' },
      6: { name: 'Overclock Sovereign', desc: 'Espesial a porma para iti Overclock! Prism aura + napartak a railgun + dua a drone.' },
    },
    upgrades: {
      'turbo-clock': { title: 'Napardas a Paltog', desc: 'Kapardas ti paltog +18% (mabalin nga agtipon)' },
      'plasma-overvolt': { title: 'Napigsa a Plasma', desc: 'Pigsa amin a paltog +22% (mabalin nga agtipon)' },
      'cloud-shield': { title: 'Kalasag ti Ulep', desc: 'Max HP +1 ken dagus a mangpaimbag iti +2 HP' },
      'homing-microbots': { title: 'Agsapsapul a Bala', desc: 'Agnayon iti bala nga automatiko a mangsurot iti kabusor' },
      'overdrive-capacitor': { title: 'Kapasetor ti EMP', desc: 'Kapardas ti karga ti EMP +35% ken dagus a +50%' },
      'magnet-mesh': { title: 'Magnet ti Datos', desc: 'Dakdakkel a sakop ti panagala + nayon a puntos +15%' },
    },
  },
};

let currentLang: LanguageCode = loadSavedLanguage();

function loadSavedLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY) as LanguageCode | null;
    if (saved && saved in TRANSLATIONS) {
      return saved;
    }
  } catch {
    // Ignore storage access errors.
  }
  return DEFAULT_LANGUAGE;
}

export function getLanguage(): LanguageCode {
  return currentLang;
}

export function setLanguage(lang: LanguageCode): void {
  if (!(lang in TRANSLATIONS)) return;
  currentLang = lang;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors.
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
}

export function t(): TranslationBundle {
  return TRANSLATIONS[currentLang];
}
