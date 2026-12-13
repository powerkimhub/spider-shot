# SpiderShot

> **Language:** [English](./README.md) | **한국어**

멀티 클라우드 연동 프레임워크 **[CB-Spider](https://github.com/cloud-barista/cb-spider)** 를 주인공으로 한 **웹/PWA 기반 크로스 플랫폼**(Windows · macOS · Android · iOS 브라우저 및 홈 화면 앱) 아케이드 로그라이트 탄막 슈팅 게임입니다.

- **컨셉 출처 & 개발 프로젝트**: [CB-Spider GitHub (https://github.com/cloud-barista/cb-spider)](https://github.com/cloud-barista/cb-spider)
- **제작 도구**: **Google Antigravity** (사용 모델: **Gemini 4 Neon**)를 활용해 게임 시나리오를 기획하고 개발했습니다.

> **지원 범위 안내**: Windows·macOS·Linux용 단일 Go 실행 바이너리는 내장 웹/PWA 서버를 구동하며, PC 및 Android·iOS 사용자는 브라우저 접속 또는 PWA(홈 화면 추가)로 플레이합니다. 네이티브 모바일 설치 파일(`.apk`, `.ipa`)은 기본 빌드 산출물에 포함되지 않으며, 필요 시 `client/capacitor.config.ts`를 통해 별도 패키징할 수 있습니다.

## 주요 특징
- **원본 CB-Spider 기반 5단계 진화 아이콘**: 레벨을 클리어할 때마다 `Lv.1 Scout` → `Lv.2 Twin-Link` → `Lv.3 Mesh-Guard` → `Lv.4 Hyper-Cluster` → `Lv.5 Sovereign Omni-Spider`로 캐릭터 아이콘과 화력이 눈에 띄게 진화합니다.
- **현대적 아케이드 × 로그라이트 전투**: 자동 사격, 코어 히트박스 & Graze(스치기), 탄막 소거 오버드라이브(`WEB-PULSE EMP`), 3지선다 업그레이드 카드, 5단계 보스전 + `Lv.6+` 무한 오버클럭 모드.
- **ID별 실시간 랭킹 시스템**: Go 1.25 단일 바이너리 서버(`//go:embed`, 정적 파일 `gzip` 압축, IP별 Rate Limit, 상위 5,000 ID 용량 상한, 보안 헤더, 원자적 JSON 영속화)가 게임 웹/PWA와 REST 랭킹 API를 함께 제공합니다.
- **라이선스 이슈 없는 100% 오픈소스 스택**: Phaser 3 (MIT), TypeScript (Apache-2.0), Vite/Vitest (MIT), Go 1.25 (BSD-3-Clause), 자체 제작 SVG 및 Web Audio 신스.
- **다국어 지원**: 한국어(기본), English, 中文, 日本語, 필리핀 일로카노어(Ilokano) 실시간 전환 지원.
- **게임 소개 & 자동 플레이 데모**: 3단계 수동 게임 소개 브리핑 후, 실제 게임 엔진에서 실시간 방향키/`SPACE` 점등 가이드와 함께 Lv.1→Lv.5 진화·탄막 회피·거미줄 EMP를 시연하는 자동 데모 모드 제공(랭킹 미반영).

## 빠른 시작
```bash
# 1. 테스트 실행 (프론트엔드 Vitest + 백엔드 Go race 테스트)
make test

# 2. 빌드 및 즉시 실행 (브라우저 자동 열기)
make run

# 3. Windows / macOS(arm64, amd64) / Linux 단일 실행 바이너리 전체 빌드
make build-all
```

## 문서
- [최종 게임 시나리오 기획서](docs/GAME_SCENARIO.ko.md) ([English](docs/GAME_SCENARIO.md))
- [상세 개발 계획서](docs/DEVELOPMENT_PLAN.ko.md) ([English](docs/DEVELOPMENT_PLAN.md))
- [게임 사용자 가이드 (Win/macOS/Android/iOS)](docs/USER_GUIDE.ko.md) ([English](docs/USER_GUIDE.md))
