# SpiderShot — 게임 사용자 가이드

> **Language:** [English](./USER_GUIDE.md) | **한국어**

> **컨셉 & 개발**: [SpiderShot GitHub (https://github.com/powerkimhub/spider-shot)](https://github.com/powerkimhub/spider-shot)  
> **모티브 프로젝트**: [CB-Spider 멀티 클라우드 프레임워크 (https://github.com/cloud-barista/cb-spider)](https://github.com/cloud-barista/cb-spider)  
> **서버 구축 안내**: 게임을 직접 빌드하거나 PC·클라우드 VM에 서버를 설치·운영하려는 관리자는 별도의 [서버 설치 및 배포 가이드](./INSTALL_GUIDE.ko.md)를 참고하세요.

---

## 1. 바로 시작하기 (설치 불필요)

**SpiderShot**은 **Windows · macOS · Android · iOS** 어디서나 브라우저로 바로 실행됩니다.

1. **게임 접속 주소 열기**: 운영 중인 서버 URL(예: `http://<서버-주소>:10241` 또는 HTTPS 주소)에 접속합니다.
2. **언어 선택 (`🌐 Lang`)**: 타이틀 화면 또는 일시정지 메뉴 우측 상단에서 **English(기본)** · **한국어** · **中文** · **日本語** · **Ilokano** 중 원하는 언어를 즉시 선택합니다.
3. **게임 소개 & 자동 데모 (선택)**: 처음이라면 **🎬 게임 소개 & 자동 데모**를 눌러 3단계 소개(`다음 ➔` 클릭 진행)와 방향키/`SPACE` 점등 가이드가 포함된 자동 플레이 데모(랭킹 미반영)를 먼저 구경해 보세요.
4. **플레이어 ID 입력 & 출격**: 2~16자 ID(영문, 숫자, 한글, `_`, `-`)를 입력하고 **🚀 출격 시작**을 누르면 바로 전투가 시작됩니다!

### 모바일 전체 화면 앱처럼 즐기기 (PWA 홈 화면 추가)
- **Android (Chrome)**: 우측 상단 메뉴(`⋮`) → **홈 화면에 추가 / 앱 설치**
- **iOS (Safari)**: 하단 **공유 버튼(`□↑`)** → **홈 화면에 추가** → **추가**
- **Windows / macOS (Chrome / Edge)**: 주소창 오른쪽 **앱 설치(`⊕`)** 아이콘 클릭

---

## 2. 조작 방법 (Controls)

사격은 **자동 사격(Auto-Fire)** 으로 진행되므로 회피, 스치기(Graze), 오버드라이브 타이밍에 집중할 수 있습니다.

| 기능 | PC (Windows / macOS) | 모바일 (Android / iOS) |
| :--- | :--- | :--- |
| **기체 이동** | `W`/`A`/`S`/`D`, 방향키, 또는 마우스 좌클릭 드래그 | 화면 **아무 곳이나 터치 후 드래그** (상대 이동 방식이라 손가락이 기체를 가리지 않습니다) |
| **정밀 저속 이동** | `Shift` 누른 상태 이동 (`5px` 코어 히트박스 강조) | 손가락을 천천히 드래그 |
| **오버드라이브 (`WEB-PULSE EMP`)** | `Space`, `X`, 마우스 우클릭, 또는 우하단 `EMP` 버튼 클릭 | 제자리 **더블탭** 또는 우하단 **`EMP READY!`** 버튼 탭 |
| **일시정지** | `P`, `Esc`, 또는 우상단 `⏸` 버튼 *(탭 전환 시 자동 일시정지)* | 우상단 `⏸` 버튼 탭 *(백그라운드·전화 수신 시 자동 일시정지)* |

---

## 3. CB-Spider 진화 도감

레벨을 클리어할 때마다 **EVOLUTION 연출**과 함께 CB-Spider가 더 강력한 멀티 클라우드 수호 형태로 진화합니다.

| 단계 | 캐릭터 | 진화 명칭 및 멀티 클라우드 역할 | 무기 및 강화 효과 |
| :---: | :---: | :--- | :--- |
| **Lv.1** | <img src="../client/public/assets/sprites/spider-lv1.svg" width="52" alt="Lv.1 정찰 스파이더" /> | **정찰 스파이더**<br>*엣지 게이트웨이 정찰* | 원본 CB-Spider 기반 기본형. 고속 직선 단일 연사. |
| **Lv.2** | <img src="../client/public/assets/sprites/spider-lv2.svg" width="52" alt="Lv.2 트윈링크 스파이더" /> | **트윈링크 스파이더**<br>*멀티 리전 듀얼 링크* | 듀얼 안테나 & 쌍발 블래스터 장착, 연사속도 +15%. |
| **Lv.3** | <img src="../client/public/assets/sprites/spider-lv3.svg" width="52" alt="Lv.3 메시가드 스파이더" /> | **메시가드 스파이더**<br>*통합 메쉬 방어 수호자* | 코발트 외골격 & 육각 쉴드 전개, 3방향 확산 웹 캐논, 최대 HP +1. |
| **Lv.4** | <img src="../client/public/assets/sprites/spider-lv4.svg" width="52" alt="Lv.4 하이퍼클러스터 스파이더" /> | **하이퍼클러스터 스파이더**<br>*멀티 클러스터 오케스트레이터* | 윙 핀 + **좌우 궤도 드론 2기** 합체, 5방향 빔 + 자동 유도 패킷. |
| **Lv.5** | <img src="../client/public/assets/sprites/spider-lv5.svg" width="52" alt="Lv.5 소버린 옴니 스파이더" /> | **소버린 옴니 스파이더**<br>*오픈 멀티 클라우드 최종 각성* | 크라운 헤일로 & 에너지 윙; **관통 중앙 레일빔** + 5방향 플라즈마 + 고속 드론. |
| **Lv.6+** | <img src="../client/public/assets/sprites/spider-lv6.svg" width="52" alt="Lv.6+ 오버클럭 소버린" /> | **오버클럭 소버린**<br>*무한 랭킹 도전 각성* | 5레벨 클리어 후 해금되는 전용 마젠타-골드 프리즘 각성 폼. 초고속 관통 레일건·강화 화력 + 무한 점수 상승 루프. |

---

## 4. 적군 및 보스 도감

**레벨 1**은 입문하기 좋은 난이도로 시작하며, **레벨 2~5**로 갈수록 체력·속도·공격 패턴과 적 종류가 단계적으로 강해집니다.

| 이미지 | 적군 유형 | 주요 유닛 및 공격 특징 |
| :---: | :--- | :--- |
| <img src="../client/public/assets/sprites/enemy-scout.svg" width="44" alt="정찰·스웜 기체" /> | **정찰·스웜 기체** | **Rogue Packet**(직진 사격), **Drift Ping**(사인파 회피 이동), **Burst Worker**(3발 조준 부채꼴). |
| <img src="../client/public/assets/sprites/enemy-sniper.svg" width="44" alt="저격·강습 기체" /> | **저격·측면 강습기** | **Flank Raider**(대각선 측면 강습), **Snipe-Proxy**(450ms 레이저 조준 예고 후 고속탄), **Cloaked Dash**(점멸 급강하), **Mirror Stalker**(X축 추적), **Laser Drone**(고정 궤적 3연발 저격). |
| <img src="../client/public/assets/sprites/enemy-turret.svg" width="44" alt="터렛·지뢰 기체" /> | **터렛·과금 지뢰** | **Zombie VM**(격파 시 4방향 분열탄), **Spin-Node**(회전 8방향 링탄), **Billing Mine**(격파 시 8방향 파편 폭발). |
| <img src="../client/public/assets/sprites/enemy-heavy.svg" width="50" alt="중장갑 순양기" /> | **중장갑 순양기** | **Edge Shielder**(3방향 확산), **Lock-in Turret**(원형 링탄), **Shield Orbiter**(상단 횡단 순양기), **DDoS Carrier**·**Core Sentinel**(5발 대형 확산), **Void Splitter**(8자 선회 후 `Cloaked Dash` 2기로 분열). |
| <img src="../client/public/assets/sprites/boss-frame.svg" width="76" alt="리전 보스" /> | **리전 보스 (Lv.1~4)** | **GATEKEEPER-01**(HP 820), **HYPERVISOR-X**(HP 3,400), **ROUTING-HYDRA**(HP 7,200), **QUOTA-TITAN**(HP 14,500) — 체력 55% 이하에서 **Phase 2**로 광폭화. |
| <img src="../client/public/assets/sprites/boss-singularity.svg" width="82" alt="최종 보스" /> | **최종 보스 (Lv.5)** | **MONOLITH-ZERO — Vendor-Lock Singularity**(HP 28,000) — 역회전 이중 나선, 호위기 출격, 14방향 만다라로 이어지는 3페이즈 최종전. |

---

## 5. 레벨 클리어 업그레이드 카드 (로그라이트 3지선다)

보스를 격파하고 진화할 때마다 무작위 3종의 모듈 카드 중 1개를 선택해 나만의 전투 빌드를 완성하세요.

- **연사 클럭 가속 (`SPD+`)**: 무기 연사 속도 +18% (중첩 가능)
- **플라즈마 화력 증폭 (`ATK+`)**: 모든 공격 피해량 +22% (중첩 가능)
- **멀티 클라우드 보호막 (`HP+`)**: 최대 HP +1 증가 및 현재 HP +2 즉시 회복
- **유도 마이크로 패킷 (`AUTO`)**: 가장 가까운 적을 자동 추적하는 유도탄 발사/강화
- **오버드라이브 축전기 (`EMP+`)**: EMP 충전 속도 +35% 및 즉시 +50% 충전
- **데이터 자석 메쉬 (`PTS+`)**: 아이템 흡수 반경 확대 + 획득 점수 +15%

---

## 6. 고득점 및 ID별 랭킹 공략 팁

1. **ID 등록 규칙**: 같은 ID로 여러 번 플레이하면 **최고 점수(Best Score)** 가 자동 유지되며, 누적 판수·최고 도달 레벨·진화 아이콘 배지·클리어 여부가 함께 기록됩니다.
2. **5px 코어 히트박스 활용**: 거미 몸체 전체가 아니라 **중앙의 밝은 노란 코어 점**에 맞을 때만 피해를 입습니다.
3. **스치기(GRAZE) 노리기**: 적 탄막을 코어 주변 24px 이내로 스치면 `GRAZE` 보너스 점수와 함께 **콤보 유지(최대 ×5.00) + EMP 게이지**가 빠르게 찹니다.
4. **탄막이 꽉 찼을 때 WEB-PULSE EMP 발동**: 8가닥 거미줄 EMP 파동에 닿는 모든 적 탄막이 **데이터 코인(+75점/개)** 으로 변환되며 1.6초 무적으로 위기를 돌파할 수 있습니다.
5. **노히트 & 보스 타임어택 보너스**: 한 번도 피격되지 않고 클리어하면 막대한 노히트 보너스, 보스를 빠르게 격파할수록 높은 타임 보너스가 추가됩니다.
6. **근접 집중 사격 (Lv.3+)**: Lv.2부터 적과 보스가 단계적으로 강해집니다. 보스전에서는 탄막 틈을 노려 가까이 붙으면 3~5방향 확산탄을 전탄 명중시켜 훨씬 빠르게 격파할 수 있습니다!

---

## 7. 플레이어 FAQ
- **모바일에서 소리가 나지 않습니다.**  
  모바일 브라우저 정책상 첫 터치 이후 오디오가 활성화됩니다. 타이틀/일시정지 화면의 **🔊 사운드 ON** 상태와 기기 무음 스위치를 확인해 주세요.
- **플레이 중 전화가 오거나 다른 앱으로 전환되면 어떻게 되나요?**  
  브라우저 탭 전환이나 백그라운드 진입을 감지해 자동으로 안전 일시정지됩니다.
- **직접 서버를 설치·운영하고 싶다면?**  
  [서버 설치 및 배포 가이드](./INSTALL_GUIDE.ko.md)를 참고해 주세요.
