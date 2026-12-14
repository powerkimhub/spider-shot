# SpiderShot — 최종 게임 시나리오 기획서

> **Language:** [English](./GAME_SCENARIO.md) | **한국어**

> **문서 상태**: 자체 검토 및 밸런스 보완 완료 (Final v1.0)  
> **장르**: 현대적 아케이드 탄막 슈팅 × 로그라이트 빌드업 (Vertical Bullet-Hell Roguelite Shoot-'em-up)  
> **실행 환경**: 웹/PWA 기반 크로스 플랫폼 — Windows · macOS · Android · iOS (브라우저 및 PWA 홈 화면 앱, 서버 호스팅용 단일 Go 바이너리 제공)  
> **컨셉 & 개발**: [SpiderShot GitHub (https://github.com/powerkimhub/spider-shot)](https://github.com/powerkimhub/spider-shot)

---

## 1. 핵심 컨셉 및 현대 트렌드 설계

**SpiderShot**은 멀티 클라우드 연동 프레임워크 **[CB-Spider](https://github.com/cloud-barista/cb-spider)** 를 주인공으로 하는 세로형 아케이드 슈팅 게임입니다. 최근 PC·모바일 크로스플랫폼 슈팅 게임에서 검증된 핵심 재미 요소를 결합했습니다.

1. **직관적 1-핸드/데스크톱 통합 조작 + 자동 사격(Auto-Fire)**
   - 모바일(Android/iOS)에서는 화면 아무 곳이나 터치 후 드래그하는 **상대 이동(Relative Drag)** 방식을 채택해 손가락이 캐릭터를 가리지 않습니다.
   - PC(Windows/macOS)에서는 `WASD`/방향키 및 마우스 추적을 모두 지원하며, 플랫폼 간 랭킹 공정성을 위해 최대 이동 속도 상한을 동일하게 적용합니다.
2. **코어 히트박스 & 스치기(Graze) 리스크-리워드**
   - 거미 중앙의 발광 코어(반경 5px)에만 피격 판정이 존재해, 촘촘한 탄막 사이를 아슬아슬하게 빠져나가는 쾌감을 극대화합니다.
   - 적 탄막이 코어 주변 24px 이내를 스치면 **GRAZE**가 발동해 보너스 점수, 콤보 유지, **오버드라이브 게이지**가 즉시 충전됩니다.
3. **레벨 클리어 진화(Evolution) + 로그라이트 3지선다 업그레이드**
   - 각 게임 레벨을 클리어할 때마다 주인공 **CB-Spider 아이콘 자체가 외형·화력·특수능력이 강화된 상위 진화형 스파이더로 변신**합니다.
   - 진화 직후 3종의 멀티 클라우드 강화 모듈 카드 중 1개를 선택하여, 매 판 다른 전투 빌드(확산 탄막, 고속 연사, 유도 드론, 보호막, 오버드라이브 특화 등)를 조합할 수 있습니다.
4. **오버드라이브 탄막 소거(Bullet Cancel — WEB-PULSE)**
   - 게이지가 100% 차면 발동 가능(`Space`/`Shift`/우클릭 또는 모바일 오버드라이브 버튼/제자리 더블탭).
   - 1.6초 무적 + 확산하는 8가닥 거미줄 EMP 충격파로 파동 내 적 탄막을 **데이터 코인(점수 보석)**으로 실시간 변환하고 보스·적에게 광역 피해를 입힙니다.
5. **실력 기반 ID별 실시간 랭킹 & 게임 소개/자동 데모**
   - 플레이어 ID별로 최고 기록(점수, 도달 레벨, 최종 진화 단계, 클리어 여부, 플레이 횟수)을 서버에 영구 저장(상위 5,000 ID 상한·Rate Limit 적용)하고 실시간 등수를 산출합니다.
   - 타이틀 화면에서 3단계 수동 게임 소개 후 실시간 방향키/`SPACE` 점등 가이드와 함께 Lv.1→Lv.6+ 진화를 시연하는 **자동 플레이 데모(랭킹 미반영)**를 제공합니다.

---

## 2. 세계관 및 내러티브

### 배경 스토리
서기 2029년, 전 세계의 퍼블릭·프라이빗 클라우드가 하나의 초거대 연합망 **Multi-Cloud Mesh**로 통합되었다. 그러나 어느 날 미지의 독점형 변종 AI **MONOLITH-ZERO (Vendor Lock-in Singularity)**가 깨어나 각 클라우드 리전을 강제 종속(Lock-in)시키며 연합망 전체를 장악하려 한다.

폭주한 좀비 VM, DDoS 스웜, 리전 방화벽, 과금 폭탄(Billing Bomb)이 데이터 고속도로를 뒤덮은 절체절명의 순간—  
어떠한 클라우드 장벽도 자유롭게 연결하고 돌파하는 최후의 오픈소스 수호자 **CB-Spider**가 출격한다!

### 주인공: CB-Spider (원본 아이콘 계승 및 진화 설계)
원본 CB-Spider 로고의 핵심 시각 정체성(**황금빛 몸통, 노란 동공이 빛나는 둥근 파란 눈/고글, 갈색 8개 마디 다리, 복부의 하늘색 가로 줄무늬, 앞쪽 집게발**)을 게임 캐릭터에 충실히 계승하면서, 레벨이 오를수록 장갑·센서·화력·에너지 오라가 눈에 띄게 강해지도록 6단계 진화 아이콘(`Lv.1` ~ `Lv.6+`)을 설계합니다.

---

## 3. 레벨별 CB-Spider 아이콘 진화 체계

레벨을 클리어할 때마다 **EVOLUTION 연출 화면**에서 이전 아이콘과 새로운 진화 아이콘이 대비되어 표시되며, HUD 배지와 랭킹 보드에도 도달한 진화 아이콘이 반영됩니다.

| 레벨 | 캐릭터 | 진화 명칭 | 시각 디자인 진화 (아이콘 변화) | 기본 무기 & 전투 특성 |
| :---: | :---: | :--- | :--- | :--- |
| **Lv.1** | <img src="../client/public/assets/sprites/spider-lv1.svg" width="56" alt="Lv.1 정찰 스파이더" /> | **Scout Spider**<br>(정찰 스파이더) | 원본 CB-Spider 아이콘의 정체성을 가장 충실하게 계승한 황금빛 기본형. 둥근 파란 눈 + 노란 동공, 8개의 민첩한 다리, 복부 하늘색 2줄 무늬. | **Single Silk-Packet**<br>빠른 직선 단일 연사 (기본 화력 1.0x) |
| **Lv.2** | <img src="../client/public/assets/sprites/spider-lv2.svg" width="56" alt="Lv.2 트윈링크 스파이더" /> | **Twin-Link Spider**<br>(트윈링크 스파이더) | 머리에 청록색 듀얼 클라우드 안테나 추가, 어깨 장갑 강화, 빛나는 트윈 바이저 눈, 좌우 소형 트윈 터렛 장착. | **Twin Parallel Blaster**<br>2열 병렬 고속 연사 + 연사속도 +15% |
| **Lv.3** | <img src="../client/public/assets/sprites/spider-lv3.svg" width="56" alt="Lv.3 메시가드 스파이더" /> | **Mesh-Guard Spider**<br>(메시가드 스파이더) | 코발트-골드 외골격 장갑, 복부 발광 코어 3줄 확장, 주변을 감싸는 육각형 시안 에너지 쉴드 링 형성. *(브라우저 탭 아이콘)* | **Triple Mesh Spread**<br>3방향 확산 플라즈마 웹 캐논 + 최대 HP +1 |
| **Lv.4** | <img src="../client/public/assets/sprites/spider-lv4.svg" width="56" alt="Lv.4 하이퍼클러스터 스파이더" /> | **Hyper-Cluster Spider**<br>(하이퍼클러스터 스파이더) | 강화 티타늄-골드 아머, 몸체 좌우에 **독립 궤도 공격 드론 2기**(<img src="../client/public/assets/sprites/drone-orb.svg" width="18" alt="궤도 드론" />) 전개, 시안-골드 에너지 스러스터 점화. | **5-Way Hyper Beam + Homing Pod**<br>5방향 고화력 사격 + 유도 마이크로 패킷 자동 발사 |
| **Lv.5** | <img src="../client/public/assets/sprites/spider-lv5.svg" width="56" alt="Lv.5 소버린 옴니 스파이더" /> | **Sovereign Omni-Spider**<br>(소버린 옴니 스파이더) | 최강 사이버-메카 각성 형태. 머리 위 홀로그램 클라우드 크라운 헤일로, 에너지 윙 웹-매트릭스, 쌍발 레일건 집게발, 황금빛 코어 광휘. | **Omni-Railgun Array + Dual Drones**<br>중앙 관통 레일빔 + 5방향 플라즈마 + 고속 유도 드론 (최대 화력) |
| **Lv.6+** | <img src="../client/public/assets/sprites/spider-lv6.svg" width="56" alt="Lv.6+ 오버클럭 소버린" /> | **Overclock Sovereign**<br>(오버클럭 소버린) | 무한 오버클럭 전용 각성 형태. 이중 마젠타-골드 프리즘 헤일로·팔각 에너지 쉴드·이중 프리즘 윙·삼중 크레스트·마젠타 리액터 코어. | **Overclock Prism Rail-Array + Dual Drones**<br>초고속 관통 레일건·강화된 화력 + 5레벨 클리어 후 무한 랭킹 루프(적 체력·탄속·점수 배율 상승) |

---

## 4. 스테이지(레벨) 구성, 적군 및 보스 시나리오

### 적군 및 보스 기체 아키타입

| 이미지 | 기체 계열 | 대표 등장 유닛 | 전술 역할 |
| :---: | :--- | :--- | :--- |
| <img src="../client/public/assets/sprites/enemy-scout.svg" width="44" alt="정찰 드론" /> | **정찰 / 스웜형** | `Rogue Packet`, `Drift Ping`, `Burst Worker` | 직진·사인파 기동으로 웨이브를 형성하며 단발 또는 3연발 사격. |
| <img src="../client/public/assets/sprites/enemy-sniper.svg" width="44" alt="저격 프록시" /> | **저격 / 강습형** | `Flank Raider`, `Snipe-Proxy`, `Cloaked Dash`, `Mirror Stalker`, `Laser Drone` | 측면 대각선 강습, 붉은 레이저 조준 저격, 은신 돌진 및 3연발 레이저 버스트. |
| <img src="../client/public/assets/sprites/enemy-turret.svg" width="44" alt="스핀 노드 & 지뢰" /> | **포탑 / 지뢰형** | `Zombie VM`, `Spin-Node`, `Billing Mine` | 원형 탄막 방출 및 격파 시 사방으로 파편탄을 흩뿌리는 자폭 유닛. |
| <img src="../client/public/assets/sprites/enemy-heavy.svg" width="48" alt="중장갑 순양기" /> | **중장갑 / 엘리트형** | `Edge Shielder`, `Lock-in Turret`, `Shield Orbiter`, `DDoS Carrier`, `Core Sentinel`, `Void Splitter` | 높은 내구도의 장갑 기체, 상단 횡단 포격, 격파 시 은신 호위기로 분열하는 최상위 엘리트. |
| <img src="../client/public/assets/sprites/boss-frame.svg" width="60" alt="섹터 보스" /> | **섹터 보스 (Lv.1~4)** | `GATEKEEPER-01`, `HYPERVISOR-X`, `ROUTING-HYDRA`, `QUOTA-TITAN` | 각 멀티 클라우드 관문을 봉쇄하는 다중 페이즈 수호자. |
| <img src="../client/public/assets/sprites/boss-singularity.svg" width="60" alt="최종 보스 MONOLITH-ZERO" /> | **최종 보스 (Lv.5)** | `MONOLITH-ZERO (Vendor-Lock Singularity)` | 벤더 종속 특이점 AI. 이중 역회전 링·호위기 소환·14방향 만다라까지 3페이즈 최종전 전개. |

### 레벨별 상세 시나리오

각 레벨은 **약 45~65초**의 긴장감 있는 템포(웨이브 3단계 → WARNING → 보스전)로 설계해, 5레벨 전체 캠페인 클리어에 약 **5~6분**이 소요되는 최적의 아케이드 몰입감을 제공합니다.

### Level 1 — EDGE GATEWAY (엣지 게이트웨이)
<img src="../client/public/assets/sprites/spider-lv1.svg" width="48" alt="Lv.1 스파이더" /> &nbsp;vs&nbsp; <img src="../client/public/assets/sprites/enemy-scout.svg" width="32" alt="정찰기" /> <img src="../client/public/assets/sprites/enemy-heavy.svg" width="34" alt="방벽 봇" /> &nbsp;|&nbsp; **Boss:** <img src="../client/public/assets/sprites/boss-frame.svg" width="48" alt="GATEKEEPER-01" />

- **배경 테마**: 심해 다크 네이비 위를 흐르는 청록빛 데이터 고속도로와 패킷 그리드.
- **등장 적군** (`기본 난이도 1.0x`):
  - `Rogue Packet`: 직진하며 단발 탄막을 쏘는 기본 정찰 유닛.
  - `Drift Ping`: 사인파 곡선으로 흔들리며 하강하는 민첩 드론.
  - `Edge Shielder`: 전면 내구도가 높은 소형 방벽 봇 (3발 부채꼴 사격).
- **보스**: **GATEKEEPER-01 `NAT-CRUSHER`** *(HP 820)*
  - *패턴 1*: 좌우 포트에서 5발 부채꼴 탄막 교차 발사.
  - *패턴 2 (HP 50% 이하)*: 중앙 조준 3연발 + 원형 링 탄막 추가.
- **클리어 보상**: <img src="../client/public/assets/sprites/spider-lv2.svg" width="24" alt="Lv.2 스파이더" /> **Lv.2 Twin-Link Spider** 진화 + 업그레이드 카드 1종 선택.

### Level 2 — COMPUTE FOUNDRY (컴퓨트 파운드리)
<img src="../client/public/assets/sprites/spider-lv2.svg" width="48" alt="Lv.2 스파이더" /> &nbsp;vs&nbsp; <img src="../client/public/assets/sprites/enemy-scout.svg" width="32" alt="버스트 워커" /> <img src="../client/public/assets/sprites/enemy-sniper.svg" width="32" alt="플랭크 레이더" /> <img src="../client/public/assets/sprites/enemy-turret.svg" width="32" alt="좀비 VM / 스핀 노드" /> &nbsp;|&nbsp; **Boss:** <img src="../client/public/assets/sprites/boss-frame.svg" width="48" alt="HYPERVISOR-X" />

- **배경 테마**: 앰버·코퍼 톤의 가상머신 컨테이너 라인과 회전 냉각 팬 실루엣.
- **등장 적군** (`체력 1.75x`, 이동·연사 가속):
  - `Flank Raider` *(신규)*: 좌우 측면에서 대각선으로 강습해 2연발 조준 사격 후 이탈.
  - `Zombie VM`: 파괴 시 소형 패킷 탄 4발을 사방으로 흩뿌리는 분열형 유닛.
  - `Burst Worker`: 플레이어 방향으로 3연발 조준 사격.
  - `Spin-Node`: 회전하며 8방향 원형 탄막을 방출하는 중형 기체.
- **보스**: **HYPERVISOR-X `FORK-BOMB`** *(HP 3,400)*
  - *패턴 1*: 양측에서 정찰 드론을 소환하며 5발 조준 확산 탄막 발사.
  - *패턴 2 (HP 55% 이하)*: 7발 조준 확산 + 좌우 교차 부채꼴 탄막 + `Flank Raider` 호위기 소환.
- **클리어 보상**: <img src="../client/public/assets/sprites/spider-lv3.svg" width="24" alt="Lv.3 스파이더" /> **Lv.3 Mesh-Guard Spider** 진화 + 업그레이드 카드 1종 선택.

### Level 3 — VPC LABYRINTH (VPC 미궁망)
<img src="../client/public/assets/sprites/spider-lv3.svg" width="48" alt="Lv.3 스파이더" /> &nbsp;vs&nbsp; <img src="../client/public/assets/sprites/enemy-sniper.svg" width="32" alt="스나이프 프록시" /> <img src="../client/public/assets/sprites/enemy-heavy.svg" width="34" alt="쉴드 오비터 / 락인 터렛" /> &nbsp;|&nbsp; **Boss:** <img src="../client/public/assets/sprites/boss-frame.svg" width="48" alt="ROUTING-HYDRA" />

- **배경 테마**: 네온 바이올렛/인디고 색상의 가상 사설망 라우팅 노드와 광섬유 격자.
- **등장 적군** (`체력 2.9x`, 이동·연사 가속):
  - `Snipe-Proxy`: 450ms 붉은 레이저 조준선을 표시한 뒤 고속 직선 탄환 발사.
  - `Shield Orbiter` *(신규)*: 상단 영역을 좌우로 횡단하며 6방향 대형 회전 탄막을 전개하는 장갑 순양기.
  - `Lock-in Turret`: 천천히 내려오며 8방향 원형 링 탄막 방출.
  - `Cloaked Dash`: 반투명 점멸 후 고속 급강하.
- **보스**: **ROUTING-HYDRA `BGP-HIJACKER`** *(HP 7,200)*
  - *패턴 1*: 정방향/역방향 이중 교차 나선 탄막(Counter-Rotating Dual Spiral) 전개.
  - *패턴 2 (HP 55% 이하)*: 고밀도 역회전 나선 + 좌우 노드 쌍발 조준 저격탄.
- **클리어 보상**: <img src="../client/public/assets/sprites/spider-lv4.svg" width="24" alt="Lv.4 스파이더" /> **Lv.4 Hyper-Cluster Spider** 진화 + 업그레이드 카드 1종 선택.

### Level 4 — REGION NEXUS (리전 넥서스)
<img src="../client/public/assets/sprites/spider-lv4.svg" width="48" alt="Lv.4 스파이더" /> &nbsp;vs&nbsp; <img src="../client/public/assets/sprites/enemy-sniper.svg" width="32" alt="레이저 드론 / 미러 스토커" /> <img src="../client/public/assets/sprites/enemy-turret.svg" width="32" alt="빌링 마인" /> <img src="../client/public/assets/sprites/enemy-heavy.svg" width="34" alt="DDoS 캐리어" /> &nbsp;|&nbsp; **Boss:** <img src="../client/public/assets/sprites/boss-frame.svg" width="48" alt="QUOTA-TITAN" />

- **배경 테마**: 크림슨과 시안이 교차하는 대륙간 해저 케이블 백본 허브.
- **등장 적군** (`체력 4.6x`, 이동·연사 가속):
  - `Laser Drone` *(신규)*: 410ms 레이저 조준 후 같은 궤적으로 **고속 3연발 저격 버스트** 발사.
  - `DDoS Carrier`: 높은 체력을 가진 대형 수송선, 5연발 대형 확산 탄막 발사.
  - `Billing Mine`: 파괴 시 8방향 파편 탄막 폭발.
  - `Mirror Stalker`: 플레이어 X 좌표를 추적하며 3발 조준 사격.
- **보스**: **QUOTA-TITAN `THROTTLE-LORD`** *(HP 14,500)*
  - *패턴 1*: 양측 수직 레인 압박탄 + 중앙 7발 대형 조준 확산.
  - *패턴 2 (HP 55% 이하)*: 9발 조준 확산 + 주기적 `Billing Mine` 지뢰 투하.
- **클리어 보상**: <img src="../client/public/assets/sprites/spider-lv5.svg" width="24" alt="Lv.5 스파이더" /> **Lv.5 Sovereign Omni-Spider** 진화 + 업그레이드 카드 1종 선택.

### Level 5 — SINGULARITY CORE (싱귤래리티 코어)
<img src="../client/public/assets/sprites/spider-lv5.svg" width="48" alt="Lv.5 스파이더" /> &nbsp;vs&nbsp; <img src="../client/public/assets/sprites/enemy-sniper.svg" width="32" alt="레이저 드론" /> <img src="../client/public/assets/sprites/enemy-turret.svg" width="32" alt="빌링 마인" /> <img src="../client/public/assets/sprites/enemy-heavy.svg" width="34" alt="보이드 스플리터 / 코어 센티넬" /> &nbsp;|&nbsp; **Final Boss:** <img src="../client/public/assets/sprites/boss-singularity.svg" width="52" alt="MONOLITH-ZERO" />

- **배경 테마**: 블랙·골드·시안이 어우러진 멀티 클라우드 중추 코어.
- **등장 적군** (`체력 7.2x`, 이동·연사 가속): `Laser Drone`, `Core Sentinel`, `Mirror Stalker`, `Billing Mine` + **`Void Splitter`** *(신규 — 상단을 8자 궤도로 선회하며 10방향 탄막을 쏘고 격파 시 `Cloaked Dash` 2기로 분열)*.
- **최종 보스**: **MONOLITH-ZERO `VENDOR-LOCK SINGULARITY`** *(HP 28,000 · 3페이즈 보스전)*
  - *Phase 1 (HP 100%~55%)*: 8방향 회전 나선 + 3발 조준 견제.
  - *Phase 2 (HP 55%~33%)*: 고속/저속 역회전 이중 링(10+6방향) + 좌우 쌍발 조준탄 + 호위기 출격.
  - *Phase 3 (HP 33%~0%)*: 광폭화(Desperation) — 14방향 싱귤래리티 만다라 + 3포트 동시 조준 집중 사격.
- **클리어 보상**: 캠페인 승리 달성! 즉시 랭킹 등록 또는 <img src="../client/public/assets/sprites/spider-lv6.svg" width="24" alt="Lv.6+ 오버클럭 소버린" /> **Lv.6+ Overclock Sovereign** 전용 각성 형태로 무한 오버클럭 모드 최고 점수 도전 가능.

---

## 5. 로그라이트 업그레이드 카드 & 드롭 아이템

### 레벨 클리어 시 3지선다 업그레이드 카드 (6종 풀에서 3종 무작위 제시)
1. **Turbo Clock (연사 가속)**: 발사 속도 +18% (중첩 가능)
2. **Plasma Overvolt (화력 증폭)**: 공격력 +22% (중첩 가능)
3. **Cloud Shield (보호막 복구 & 증설)**: 현재 HP +2 회복 및 최대 HP +1
4. **Homing Micro-Bots (유도 패킷)**: 주기적으로 가장 가까운 적을 추적하는 유도탄 추가/강화
5. **Overdrive Capacitor (오버드라이브 충전)**: 오버드라이브 충전 속도 +35% 및 즉시 50% 충전
6. **Magnet Mesh (데이터 자석)**: 점수 아이템 흡수 범위 대폭 확대 + 획득 점수 +15%

### 전투 중 드롭 아이템
- **Data Shard (시안 보석)**: 점수 +100 × 콤보 배율 (일정 거리 이내 접근 시 자동 자석 흡수)
- **Nano Repair (그린 하트/십자)**: HP +1 회복 (엘리트/보스 페이즈 드롭)
- **Overdrive Cell (골드 번개)**: 오버드라이브 게이지 +25% 즉시 충전

---

## 6. 점수 계산 및 ID별 랭킹 시스템 규칙

### 점수 산출 공식 (실력 중심 설계)
- **적 격파 점수**: `적 기본 점수 × 콤보 배율 (1.0x ~ 5.0x)`
  - 적 처치 시 콤보 +1 (3초간 처치/스치기 없으면 서서히 감소, 피격 시 콤보 리셋).
- **Graze (탄막 스치기)**: `1회당 +50 × 콤보 배율` + 오버드라이브 +4%.
- **Bullet Cancel (오버드라이브 소거)**: 소거된 적 탄막 1개당 `+75점` 데이터 코인 변환.
- **레벨 클리어 보너스**: `레벨 × 2,000점` + **노히트(No-Hit) 보너스 `레벨 × 1,500점`** + 보스 타임어택 보너스(최대 `2,500점`).

### ID별 랭킹 정책
- **플레이어 ID 규칙**: 2~16자 (영문, 숫자, 한글, `_`, `-` 허용, 공백 불가), 대소문자 보존하되 동일 ID 판별은 정규화(trim).
- **기록 갱신 정책**:
  - 동일 ID가 여러 번 플레이할 경우 **최고 점수(Best Score)** 기준으로 순위를 산정하며, 누적 플레이 횟수(`plays`), 최고 도달 레벨(`maxLevel`), 최종 진화 아이콘(`spiderLevel`), 캠페인 클리어 여부(`cleared`), 달성 일시(`updatedAt`)를 함께 기록합니다.
  - 동점 시: ① 더 높은 레벨 도달자 우선 → ② 먼저 달성한 기록 우선.
- **랭킹 표시 항목**:
  - 등수(`#1`, `#2`, ... + 1~3위 금/은/동 메달 배지)
  - 최종 진화 **CB-Spider 아이콘 배지**
  - 플레이어 ID (내 ID 강조 표시)
  - 최고 점수, 도달 레벨(CLEAR 배지 포함), 플레이 횟수
- **데이터 영속성 및 무결성**:
  - Go 기반 REST API 서버가 랭킹 데이터를 원자적 파일 저장(`leaderboard.json`)으로 영구 보관합니다.
  - 서버에서 점수·레벨·플레이시간의 기본 정합성을 검증하여 비정상 요청을 차단합니다.

---

## 7. 자체 검토 및 시나리오 개선 이력

| 검토 항목 | 초안의 잠재 문제 | 최종 시나리오 개선 사항 |
| :--- | :--- | :--- |
| **세션 길이** | 레벨당 2~3분 설계 시 모바일 1판 피로도 증가 | 레벨당 45~65초(총 5~6분 캠페인)로 압축하고, 랭킹 경쟁자를 위한 Lv.6+ 무한 오버클럭 모드 분리 |
| **진화 체감** | 레벨 변경 시 스프라이트만 교체되면 성취감 부족 | 레벨 클리어 전용 **EVOLUTION 전환 화면** + HUD 상시 배지 + 랭킹 보드 아이콘 표시로 진화 가치 극대화 |
| **모바일/PC 조작 공정성** | 모바일 손가락 시야 가림 및 PC 마우스 순간이동 문제 | 모바일 **상대 드래그(1:1.25)** 도입 + 전 플랫폼 동일 최대 이동속도 제한 적용 |
| **탄막 시인성** | 화려한 이펙트와 적 탄막이 섞여 피격 원인 불명확 | 적 탄막은 **고대비 네온 레드/마젠타 + 흰 코어**, 아군 탄알은 **반투명 시안/골드**로 색상 레이어 완전 분리 |
| **사운드/저작권** | 외부 음원 사용 시 라이선스·용량·모바일 재생 이슈 | 100% 자체 Web Audio API 신스 효과음·BGM 엔진 적용 (저작권 이슈 제로, 초경량) |
| **Lv.2~5 난이도 곡선** | 진화 후 다발 확산탄이 화면 밖에서 적을 전멸시켜 중후반이 쉬워짐 | 화면 진입(`y >= 88`) 전 무적 보호, 레벨별 적 체력(`1x→7.2x`)·속도·연사 및 보스 체력(`820→28,000`) 대폭 강화, 신규 적 4종 추가 (Lv.1 기본 난이도 유지) |
