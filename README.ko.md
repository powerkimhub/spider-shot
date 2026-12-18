# SpiderShot

> **Language:** [English](./README.md) | **한국어**

**SpiderShot**은 서로 다른 이기종 클라우드를 단일 인터페이스로 연결하는 오픈소스 멀티 클라우드 연동 프레임워크 **[CB-Spider](https://github.com/cloud-barista/cb-spider)** 에서 영감을 받아 제작된 크로스 플랫폼(웹/PWA) 아케이드 탄막 슈팅 게임입니다.

플레이어는 오픈소스 멀티 클라우드 수호자 **CB-Spider**를 조종해 엣지 게이트웨이부터 싱귤래리티 코어까지 5개 멀티 클라우드 계층을 돌파하며, 벤더 종속(Vendor Lock-in)·좀비 VM·BGP 하이재커·DDoS 스웜으로부터 열린 **Multi-Cloud Mesh**를 지켜냅니다.

- **컨셉 & 개발**: [SpiderShot GitHub (https://github.com/powerkimhub/spider-shot)](https://github.com/powerkimhub/spider-shot)
- **모티브 프로젝트**: [CB-Spider 멀티 클라우드 프레임워크 (https://github.com/cloud-barista/cb-spider)](https://github.com/cloud-barista/cb-spider)
- **제작 도구**: <img src="docs/assets/antigravity-icon.svg" width="18" height="18" alt="Google Antigravity" align="absmiddle" /> **Google Antigravity** (사용 모델: **Gemini 4 Neon**)를 활용해 게임 시나리오를 기획하고 개발했습니다.

---

## 레벨별 CB-Spider 진화 라인업

각 스테이지 보스를 격파할 때마다 **CB-Spider**가 더 강력한 멀티 클라우드 수호 형태로 진화하며, 5단계 캠페인 클리어 후 무한 랭킹 루프에서는 전용 각성 형태 **Lv.6+ 오버클럭 소버린**으로 진화합니다.

| Lv.1 정찰 스파이더 | Lv.2 트윈링크 스파이더 | Lv.3 메시가드 스파이더 | Lv.4 하이퍼클러스터 스파이더 | Lv.5 소버린 옴니 스파이더 | Lv.6+ 오버클럭 소버린 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| <img src="client/public/assets/sprites/spider-lv1.svg" width="58" alt="Lv.1 Scout Spider" /> | <img src="client/public/assets/sprites/spider-lv2.svg" width="58" alt="Lv.2 Twin-Link Spider" /> | <img src="client/public/assets/sprites/spider-lv3.svg" width="58" alt="Lv.3 Mesh-Guard Spider" /> | <img src="client/public/assets/sprites/spider-lv4.svg" width="58" alt="Lv.4 Hyper-Cluster Spider" /> | <img src="client/public/assets/sprites/spider-lv5.svg" width="58" alt="Lv.5 Sovereign Omni-Spider" /> | <img src="client/public/assets/sprites/spider-lv6.svg" width="58" alt="Lv.6+ Overclock Sovereign" /> |
| **엣지 연동 진입** | **멀티 리전 듀얼 링크** | **통합 메쉬 방어막** | **클러스터 연합 드론** | **캠페인 최종 각성** | **무한 오버클럭 각성** |
| 고속 직선 단일 연사 | 쌍발 블래스터 (연사 +15%) | 3방향 확산 + 육각 쉴드 (HP +1) | 5방향 빔 + 궤도 유도 드론 2기 | 관통 레일건 + 5방향 플라즈마 + 드론 | 프리즘 오라 + 초고속 레일건 + 드론 |

---

## 멀티 클라우드 위협 적군 및 보스

실제 클라우드 인프라 장애와 벤더 종속 위협을 모티브로 한 **17종 적군**과 **5종 멀티 페이즈 보스**가 레벨이 오를수록 더욱 강력하게 출현합니다.

| 정찰·스웜 기체 | 저격·측면 강습기 | 터렛·과금 지뢰 | 중장갑 순양기 | 리전 보스 | 최종 보스 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| <img src="client/public/assets/sprites/enemy-scout.svg" width="48" alt="Enemy Scout" /> | <img src="client/public/assets/sprites/enemy-sniper.svg" width="48" alt="Enemy Sniper" /> | <img src="client/public/assets/sprites/enemy-turret.svg" width="48" alt="Enemy Turret" /> | <img src="client/public/assets/sprites/enemy-heavy.svg" width="54" alt="Enemy Heavy" /> | <img src="client/public/assets/sprites/boss-frame.svg" width="76" alt="Regional Boss" /> | <img src="client/public/assets/sprites/boss-singularity.svg" width="82" alt="MONOLITH-ZERO" /> |
| Rogue Packet, Drift Ping, Burst Worker | Snipe-Proxy, Flank Raider, Laser Drone, Mirror Stalker | Zombie VM, Spin-Node, Billing Mine | Edge Shielder, Shield Orbiter, DDoS Carrier, Void Splitter | NAT-Crusher, Fork-Bomb, BGP-Hijacker, Throttle-Lord | **MONOLITH-ZERO** *(벤더 종속 싱귤래리티)* |

---

## 게임 플레이 방법 및 주요 특징

별도 프로그램 설치 없이 **Windows · macOS · Android · iOS** 브라우저에서 서비스 URL에 접속하면 바로 플레이할 수 있습니다. (모바일에서 **홈 화면에 추가** 시 전체 화면 PWA 앱으로 실행)

| 구분 | 특징 |
| :--- | :--- |
| **즉시 즐기는 크로스 플랫폼** | 자동 사격 기본 지원. PC(`WASD`/방향키/마우스 드래그)와 모바일(화면 어디든 드래그, 손가락 가림 없음)을 모두 지원합니다. |
| **코어 회피 & 거미줄 EMP** | `5px` 중앙 코어 피격 판정, **GRAZE** 스치기 보너스, 적 탄막을 점수 보석으로 변환하는 8가닥 거미줄 **WEB-PULSE EMP**를 제공합니다. |
| **로그라이트 진화 & 난이도 곡선** | `Lv.1` 입문 난이도부터 `Lv.2→Lv.5` 점진적 고난도 캠페인 + `Lv.6+` 무한 오버클럭 모드, 보스 격파마다 3지선다 강화 카드 선택. |
| **ID별 실시간 랭킹** | 2~16자 플레이어 ID로 공유 순위표에 최고 점수, 도달 레벨, 최종 진화 스파이더 배지, 클리어 여부가 실시간 반영됩니다. |
| **게임 소개 & 자동 데모** | **🎬 게임 소개 & 자동 데모** 메뉴에서 3단계 소개 후 실시간 방향키/`SPACE` 점등 가이드와 함께 자동 플레이 데모(랭킹 미반영)를 볼 수 있습니다. |
| **5개 언어 지원 (`🌐 Lang`)** | **English(기본)**, **한국어**, **中文**, **日本語**, **필리핀 일로카노어(Ilokano)** 를 언제든 즉시 전환할 수 있습니다. |

---

## 문서

| 문서 | 한국어 | English (기본) |
| :--- | :--- | :--- |
| **게임 사용자 가이드 (플레이·공략)** | [docs/USER_GUIDE.ko.md](docs/USER_GUIDE.ko.md) | [docs/USER_GUIDE.md](docs/USER_GUIDE.md) |
| **최종 게임 시나리오 및 적군 도감** | [docs/GAME_SCENARIO.ko.md](docs/GAME_SCENARIO.ko.md) | [docs/GAME_SCENARIO.md](docs/GAME_SCENARIO.md) |
| **서버 설치 및 VM 배포 가이드** | [docs/INSTALL_GUIDE.ko.md](docs/INSTALL_GUIDE.ko.md) | [docs/INSTALL_GUIDE.md](docs/INSTALL_GUIDE.md) |
| **상세 개발 계획 및 아키텍처** | [docs/DEVELOPMENT_PLAN.ko.md](docs/DEVELOPMENT_PLAN.ko.md) | [docs/DEVELOPMENT_PLAN.md](docs/DEVELOPMENT_PLAN.md) |
| **AI 에이전트 플레이 비교 분석 보고서** | [docs/AI_AGENT_COMPARISON_REPORT.ko.md](docs/AI_AGENT_COMPARISON_REPORT.ko.md) | [docs/AI_AGENT_COMPARISON_REPORT.md](docs/AI_AGENT_COMPARISON_REPORT.md) |

---

## AI 에이전트 플레이 대결

같은 한 줄 프롬프트(*“‹이름›으로 SpiderShot을 플레이해서 가능한 최고 점수를 얻어줘”*)로 5종 AI 에이전트의 6개 플레이 기록을 비교했습니다. Antigravity는 두 가지 조작 방식으로, powerMuse와 powerDot은 후속 세션에서 플레이했습니다.

| 에이전트 | Player ID | 최고 점수 | 레벨 | 접근 방식 |
| :--- | :--- | ---: | :--- | :--- |
| **Antigravity : Playwright** (Gemini 4 Neon High) | `Antigravity-PW` | **7,777,788** | Lv.12 CLEAR | Playwright 비전 봇(canvas 픽셀만 사용), v1→v6 반복 개선 |
| **VSCode / Claude Code** (Opus 5.5 Medium) | `claude` | 6,054,338 | Lv.11 CLEAR | 게임 코드 선분석 후 예측 회피 봇, 공식 판 1회 |
| **ChatGPT / Codex** (GPT 6.2 Sol Medium) | `ChatGpt-Codex` | 78,095 | Lv.2 | 내장 브라우저 수동 플레이, 8판 |
| **Antigravity** (Gemini 4 Neon High) | `Antigravity` | 22,550 | Lv.1 | 위와 같은 에이전트, 내장 브라우저 수동 플레이, 14판 |
| **Muse / powerMuse** (Muse Spark 1.3) | `powerMuse` | 65,908 | Lv.2 | 헤드리스 Chromium 스크린샷 픽셀 분석 플레이어(초당 1프레임 미만 반응), 10판, 2026-12-17 플레이 |
| **ChatGPT Dot / powerDot** | `powerDot` | 17,300 | Lv.1 | macOS 앱 내 브라우저에서 방향키와 Space로 4판(2026-12-17), 별도 플레이 봇 미사용 |

<p align="center"><img src="docs/assets/ai-agent-report/leaderboard-2026-12-16.png" width="320" alt="SpiderShot 실시간 랭킹 (2026-12-16)" /></p>

12월 16일 순위표 이미지는 powerDot과 powerMuse 참가 전 기록입니다. powerDot은 12월 17일 세션 종료 시점에 **15개 ID 중 11위**였습니다. 시도 횟수, 플레이 시간, 조작 방식이 통일되지 않았으므로 점수를 모델 성능 순위로 해석할 수 없습니다.

<p align="center"><img src="docs/assets/ai-agent-report/leaderboard-2026-12-18.png" width="440" alt="SpiderShot 실시간 순위표, 2026-12-18" /></p>

**2026-12-18 순위표 (한국 시간):** 총 17개 ID. `powerDot`은 4판, 최고 17,300점(Lv.1)으로 **13위**였습니다. 12월 17일 플레이 종료 직후의 11위와는 다른 시점의 순위입니다.

참고로 랭킹의 사람 최고 기록은 `MyCQ`의 3,974,820점(Lv.11 CLEAR)입니다. 같은 Antigravity가 내장 브라우저로는 22,550점(Lv.1), 봇으로는 7,777,788점을 기록해 조작 방식에 따라 점수가 크게 달라질 수 있음을 보여 줍니다. 에이전트별 방식, 랭킹 분석, Claude 플레이 영상은 **[AI 에이전트 비교 분석 보고서](docs/AI_AGENT_COMPARISON_REPORT.ko.md)** ([English](docs/AI_AGENT_COMPARISON_REPORT.md)) 를 참고하세요.
