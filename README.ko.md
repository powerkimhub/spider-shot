# SpiderShot

> **Language:** [English](./README.md) | **한국어**

**SpiderShot**은 멀티 클라우드 연동 프레임워크 **[CB-Spider](https://github.com/cloud-barista/cb-spider)** 를 주인공으로 한 **웹/PWA 기반 크로스 플랫폼**(Windows · macOS · Android · iOS 브라우저 및 홈 화면 앱) 아케이드 로그라이트 탄막 슈팅 게임입니다.

- **컨셉 & 개발**: [SpiderShot GitHub (https://github.com/powerkimhub/spider-shot)](https://github.com/powerkimhub/spider-shot)
- **제작 도구**: **Google Antigravity** (사용 모델: **Gemini 4 Neon**)를 활용해 게임 시나리오를 기획하고 개발했습니다.
- **플랫폼 지원 범위**: Windows·macOS·Linux용 단일 Go 실행 바이너리(`windows-amd64`, `macos-arm64`, `macos-amd64`, `linux-amd64`)가 내장 웹/PWA 클라이언트와 실시간 ID 랭킹 API를 함께 호스팅합니다. PC 및 Android·iOS 사용자는 브라우저 접속 또는 홈 화면 앱(PWA)으로 플레이합니다. 네이티브 모바일 설치 파일(`.apk`, `.ipa`)은 기본 빌드 산출물에 포함되지 않으며, 필요 시 [`client/capacitor.config.ts`](./client/capacitor.config.ts)를 통해 별도 패키징할 수 있습니다.

---

## 주요 특징

| 구분 | 특징 |
| :--- | :--- |
| **진화형 CB-Spider 아이콘** | 원본 CB-Spider 마스코트의 정체성을 계승하며 레벨 클리어마다 외형과 화력이 진화: `Lv.1 Scout` → `Lv.2 Twin-Link` → `Lv.3 Mesh-Guard` → `Lv.4 Hyper-Cluster` → `Lv.5 Sovereign Omni-Spider`. |
| **현대 아케이드 × 로그라이트** | 자동 사격, 탄막 코어 히트박스(`5px`) & **Graze** 보너스, **WEB-PULSE EMP** 8가닥 거미줄 탄막 소거 오버드라이브, 3지선다 로그라이트 업그레이드 카드, 5종 멀티 페이즈 보스 + `Lv.6+` 무한 오버클럭 모드. |
| **ID별 실시간 랭킹** | 단일 바이너리 Go 1.25 서버(`//go:embed`, 정적 파일 `gzip` 압축, IP별 Rate Limit, 상위 5,000 ID 용량 상한, 보안 헤더, 원자적 JSON 영속화)로 플레이어 ID별 최고 점수·도달 레벨·진화 배지·클리어 여부·판수 집계. |
| **5개 언어 지원** | 게임 내 즉시 전환(브라우저 저장, 우측 상단 `🌐 Lang` 고정): **한국어(기본)**, **English**, **中文**, **日本語**, **필리핀 일로카노어(Ilokano)**. |
| **게임 소개 & 자동 데모** | 3단계 수동 게임 소개 브리핑 후, 실시간 방향키/`SPACE` 점등 가이드와 함께 탄막 회피·EMP 탄막 소거·Lv.1→Lv.5 진화를 시연하는 자동 플레이 데모(랭킹 미반영). |
| **100% 오픈소스 스택** | Phaser 3 (MIT), TypeScript (Apache-2.0), Vite/Vitest (MIT), Go 1.25 표준 라이브러리 (BSD-3-Clause), 고해상도 자체 SVG, Web Audio 절차적 신스. |

---

## 빠른 시작 및 실행 방법

```bash
# 1. 전체 단위 및 동시성 테스트 실행 (클라이언트 Vitest + Go 서버 -race)
make test

# 2. 빌드 및 로컬 즉시 실행 (기본 포트 10241, 브라우저 자동 열기)
make run

# 3. macOS(arm64/amd64), Windows(amd64), Linux(amd64) 단일 실행 바이너리 교차 컴파일
make build-all
```

### 백그라운드 실행 (`nohup`) 및 원격 VM 배포 (Linux/macOS)
```bash
# 백그라운드 실행 (터미널 종료 후에도 계속 동작)
./start.sh

# 백그라운드 서버 종료
./stop.sh

# 필요 시 포트/데이터 경로 변경 실행
PORT=10241 DATA_FILE=./data/leaderboard.json ./start.sh
```
클라우드 보안그룹/방화벽에서 TCP `10241` 포트를 열거나 앞단에 Caddy/Nginx HTTPS를 연결하면, Windows·macOS·Android·iOS의 여러 원격 사용자가 `http://<VM-공인IP>:10241`에서 동시에 플레이하고 같은 ID별 랭킹을 공유할 수 있습니다.

---

## 문서

| 문서 | 한국어 | English (기본) |
| :--- | :--- | :--- |
| **게임 사용자 가이드 (Features & Usages)** | [docs/USER_GUIDE.ko.md](docs/USER_GUIDE.ko.md) | [docs/USER_GUIDE.md](docs/USER_GUIDE.md) |
| **최종 게임 시나리오 기획서** | [docs/GAME_SCENARIO.ko.md](docs/GAME_SCENARIO.ko.md) | [docs/GAME_SCENARIO.md](docs/GAME_SCENARIO.md) |
| **상세 개발 계획 및 아키텍처** | [docs/DEVELOPMENT_PLAN.ko.md](docs/DEVELOPMENT_PLAN.ko.md) | [docs/DEVELOPMENT_PLAN.md](docs/DEVELOPMENT_PLAN.md) |
