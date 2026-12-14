# SpiderShot — 상세 개발 계획서

> **Language:** [English](./DEVELOPMENT_PLAN.md) | **한국어**

> **기반 시나리오**: [GAME_SCENARIO.ko.md](./GAME_SCENARIO.ko.md) ([English](./GAME_SCENARIO.md))  
> **컨셉 & 개발**: [SpiderShot GitHub (https://github.com/powerkimhub/spider-shot)](https://github.com/powerkimhub/spider-shot)  
> **목표**: 라이선스 이슈가 없는 최신 오픈소스 스택을 활용해 Windows, macOS, Android, iOS에서 **웹/PWA 방식**으로 실행 가능한 완성도 높은 슈팅 게임과 ID별 실시간 랭킹 서버(단일 Go 바이너리)를 개발·검증한다. (네이티브 `.apk`/`.ipa` 패키징은 선택 확장 설정으로 분리)

---

## 1. 기술 스택 및 오픈소스 선정 근거

| 영역 | 선정 기술 | 라이선스 | 선정 사유 |
| :--- | :--- | :--- | :--- |
| **2D 게임 엔진** | **Phaser 3** (`phaser`) | MIT | 가장 널리 쓰이는 오픈소스 2D WebGL/Canvas 게임 엔진. 아케이드 물리, 파티클, 트윈, 멀티터치·키보드·마우스 입력, SVG 텍스처 로더 내장. 상용/배포 라이선스 제약 없음. |
| **클라이언트 언어** | **TypeScript 5** | Apache-2.0 | 게임 상태, 탄막 패턴, 웨이브 데이터, API 스키마의 타입 안정성 확보. |
| **번들러 & 테스트** | **Vite 6** + **Vitest** | MIT | 초고속 빌드, ES 모듈 트리셰이킹, 빠른 단위 테스트 실행. |
| **백엔드 & 배포 호스트** | **Go 1.25** (표준 라이브러리) | BSD-3-Clause | 외부 의존성 ZERO, `embed.FS`로 게임 프론트엔드와 랭킹 API를 단일 실행 바이너리로 통합. Windows/macOS/Linux 교차 컴파일 네이티브 지원. |
| **모바일 지원** | **PWA** (Manifest + Service Worker) + **Capacitor** 설정 | MIT | Android/iOS 별도 스토어 심사 없이 브라우저에서 즉시 실행 및 홈 화면 앱 설치(전체화면), 필요 시 Capacitor로 네이티브 `.apk`/`.ipa` 빌드 가능. |
| **오디오 엔진** | **Web Audio API** 절차적 신스 | W3C 표준 | 외부 음원 저작권 이슈 완전 제거, 번들 용량 최소화, 모바일 터치 시 자동 언락. |
| **캐릭터/적 그래픽** | **고해상도 벡터 SVG** + 프로시저럴 텍스처 | 자체 제작 | Retina(iPhone/MacBook/4K) 디스플레이에서 계단 현상 없이 선명하게 렌더링되며, 원본 CB-Spider 아이콘의 정체성을 정밀하게 계승. |

---

## 2. 시스템 아키텍처

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    Cross-Platform Clients                               │
│  [Windows Browser/PWA] [macOS Browser/PWA] [Android PWA] [iOS PWA]     │
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  Phaser 3 (540x960 Responsive Arcade Canvas + High-DPI SVG)       │  │
│  │  Scenes: Boot -> Title -> Game <-> Evolution -> GameOver/Ranking  │  │
│  │  Systems: InputController | WeaponSystem | EnemyFactory | Audio   │  │
│  └──────────────────────────────┬────────────────────────────────────┘  │
└─────────────────────────────────┼───────────────────────────────────────┘
                                  │ HTTP/JSON REST API
                                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│             Go Single-Binary Game & Leaderboard Server                  │
│  • Static Asset Hosting via //go:embed (client/dist) + gzip 압축        │
│  • Security: IP별 분당 15회 Rate Limit, 상위 5,000 ID 상한, 보안 헤더   │
│  • GET  /api/health                                                     │
│  • POST /api/presence & /api/presence/leave  (실시간 접속 하트비트)       │
│  • GET  /api/admin/status  (로컬호스트 전용 운영·접속자 상태 API)          │
│  • GET  /api/leaderboard?limit=50&playerId=<id>                         │
│  • POST /api/scores  (validation + best-score merge + rank delta)       │
│  • GET  /api/players/{id}                                               │
│  • Atomic Persistent Storage: data/leaderboard.json                     │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 3. 프로젝트 디렉토리 구조

```text
shooting-game-antigravity/
├── docs/
│   ├── USER_GUIDE.ko.md (.md)          # 플레이어용 게임 사용자 가이드
│   ├── GAME_SCENARIO.ko.md (.md)       # 최종 게임 시나리오 기획서
│   ├── INSTALL_GUIDE.ko.md (.md)       # 서버 설치 · VM 배포 · 빌드 가이드
│   ├── DEVELOPMENT_PLAN.ko.md (.md)    # 상세 개발 계획서 (본 문서)
│   └── assets/
│       └── cb-spider-original.png      # 참고용 원본 CB-Spider 아이콘
├── client/
│   ├── index.html                      # PWA/모바일 뷰포트 엔트리 & CB-Spider favicon
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── capacitor.config.ts         # Android/iOS 네이티브 패키징 설정
│   ├── public/
│   │   ├── manifest.webmanifest    # PWA 매니페스트
│   │   ├── sw.js                   # 정적 에셋 캐시 서비스 워커 (/api 제외)
│   │   ├── icons/                  # 앱 아이콘 PNG (192, 512, apple-touch-icon)
│   │   └── assets/sprites/
│   │       ├── spider-lv1.svg      # Lv.1 Scout Spider
│   │       ├── spider-lv2.svg      # Lv.2 Twin-Link Spider
│   │       ├── spider-lv3.svg      # Lv.3 Mesh-Guard Spider
│   │       ├── spider-lv4.svg      # Lv.4 Hyper-Cluster Spider
│   │       ├── spider-lv5.svg      # Lv.5 Sovereign Omni-Spider
│   │       ├── spider-lv6.svg      # Lv.6+ Overclock Sovereign
│   │       ├── enemy-*.svg         # 적군/보스 전용 벡터 스프라이트
│   │       └── drone-orb.svg       # Lv.4~5 궤도 공격 드론
│   ├── src/
│   │   ├── main.ts                 # Phaser 게임 설정 및 부트
│   │   ├── style.css               # 모바일/데스크톱 반응형 아케이드 쉘 스타일
│   │   ├── config/
│   │   │   ├── constants.ts        # 해상도, 히트박스, 속도, 밸런스 상수
│   │   │   ├── evolutions.ts       # Lv.1~Lv.5 진화 데이터
│   │   │   ├── levels.ts           # Lv.1~Lv.5 웨이브 및 보스 시나리오
│   │   │   └── upgrades.ts         # 로그라이트 업그레이드 카드 6종
│   │   ├── i18n/translations.ts    # 5개 언어 지원 (en 기본, ko, zh, ja, ilo)
│   │   ├── systems/
│   │   │   ├── ScoreSystem.ts      # 점수·콤보·Graze·보너스 순수 엔진
│   │   │   ├── InputController.ts  # 키보드/마우스/모바일 상대 드래그
│   │   │   ├── DemoAutopilot.ts    # 자동 데모 회피·조준·EMP 오토파일럿
│   │   │   ├── PresenceClient.ts   # 실시간 접속 세션 하트비트 & 종료 비콘
│   │   │   └── SoundEngine.ts      # Web Audio API 신스 SFX/BGM
│   │   ├── api/
│   │   │   └── leaderboard.ts      # 랭킹 REST API 통신 모듈
│   │   ├── ui/
│   │   │   └── OverlayManager.ts   # 타이틀/ID/언어/랭킹/데모 키 표시기 오버레이
│   │   └── scenes/
│   │       ├── BootScene.ts        # 에셋 프리로드 & 프로시저럴 탄환/파티클 생성
│   │       ├── TitleScene.ts       # 타이틀 애니메이션 배경 & 메뉴 연결
│   │       └── GameScene.ts        # 메인 전투, 웨이브, 보스전, 데모 모드, HUD
│   └── tests/                      # Vitest 단위 테스트 (5파일 12건)
├── server/
│   ├── go.mod
│   ├── main.go                     # HTTP 서버(기본 포트 10241), 타임아웃, LAN URL 출력
│   ├── leaderboard.go              # 동시성 안전 ID별 랭킹 엔진(5,000 ID 상한, 정합성 검증)
│   ├── presence.go                 # 실시간 접속자 추적기 & 로컬 전용 관리자 상태 보고서
│   ├── security.go                 # IP별 Rate Limit, 보안 헤더, gzip 정적 압축 미들웨어
│   ├── leaderboard_test.go         # Go 단위 및 HTTP 통합 테스트
│   ├── presence_test.go            # 실시간 접속자·업그레이드 판정·로컬 제한 보안 테스트
│   ├── security_test.go            # 보안·Rate Limit·용량 상한·gzip 테스트
│   ├── embed.go                    # //go:embed all:web (빌드 산출물 내장)
│   └── web/                        # client/dist 빌드 결과 복사 위치
├── Makefile                        # 통합 빌드, 테스트, Win/macOS/Linux 교차 컴파일
├── start.sh / stop.sh / status.sh  # VM용 백그라운드 실행·종료·실시간 접속자/상태 점검 스크립트
└── README.md / README.ko.md
```

---

## 4. 단계별 세부 구현 마일스톤

### Phase 1: 프로젝트 초기화 및 에셋 파이프라인
1. `client` npm 프로젝트 초기화 (`phaser`, `typescript`, `vite`, `vitest`) 및 `server` Go 모듈 초기화.
2. 원본 CB-Spider 아이콘을 기반으로 **Lv.1 ~ Lv.6+ 진화형 CB-Spider SVG 스프라이트 6종**과 **적군/보스/드론 SVG** 제작.
3. PWA 아이콘(`192x192`, `512x512`, `apple-touch-icon.png`) 생성 및 `manifest.webmanifest`, `sw.js` 작성.

### Phase 2: Go 백엔드 ID별 랭킹 서버 구현 및 검증
1. `LeaderboardStore` 구현:
   - ID 유효성 검사(2~16자, 영문/숫자/한글/`_`/`-` 허용).
   - 점수/레벨/플레이타임 정합성 검증.
   - 동일 ID는 최고 점수 유지 + 플레이 횟수(`plays`) 누적, 동점 시 높은 도달 레벨 → 선달성 우선 정렬.
   - `sync.RWMutex` + 임시 파일 작성 후 `os.Rename` 원자적 영속화.
2. REST API 엔드포인트 구현 (`/api/health`, `/api/leaderboard`, `/api/scores`, `/api/players/{id}`).
3. `go test -v -race ./...`로 동시성·정렬·영속성·HTTP 엔드포인트 전체 검증.

### Phase 3: Phaser 3 게임 코어 및 시나리오 구현
1. **데이터 계층**: `evolutions.ts`, `levels.ts`, `upgrades.ts`, `constants.ts`.
2. **코어 시스템**:
   - `ScoreSystem.ts`: 콤보 배율(최대 5.0x), Graze 보너스, 노히트·타임어택 보너스.
   - `InputController.ts`: 모바일 상대 드래그(1:1.25 감도), PC WASD/방향키 + Shift 정밀 이동 + 마우스 추적, 전 플랫폼 동일 최대 속도 상한.
   - `WeaponSystem.ts`: Lv.1 단일탄 → Lv.2 쌍발 → Lv.3 3-Way 확산 → Lv.4 5-Way+궤도드론 유도탄 → Lv.5 관통 레일빔+풀스펙 화력.
   - `EnemyPatterns.ts`: 12종 일반/엘리트 적 + 5종 보스 멀티 페이즈 패턴.
   - `SoundEngine.ts`: Web Audio API SFX(발사, 피격, Graze, 폭발, 보스 경고, 오버드라이브, 진화 팡파르) + ON/OFF 가능한 신스 BGM.
3. **씬(Scene) 구현**:
   - `BootScene`: SVG 고해상도 텍스처 로딩 + 발광 탄환/파티클 텍스처 동적 생성.
   - `TitleScene`: 플레이어 ID 입력(브라우저 `localStorage`에 최근 ID 저장), 진화 라인업 미리보기, 실시간 TOP 5 랭킹 프리뷰, 사운드 토글, 조작 가이드.
   - `GameScene`: 5레벨 + Lv.6+ 무한 오버클럭 루프, 패럴랙스 사이버 배경(레벨별 컬러 테마 전환), 코어 히트박스 시각화, Graze 이펙트, 오버드라이브 탄막 소거(Bullet Cancel), 보스 HP 바 & 페이즈 연출, HUD(현재 진화 아이콘 배지, 점수, 콤보, HP, 오버드라이브 게이지, 모바일 전용 오버드라이브 버튼, 일시정지 버튼).
   - `EvolutionScene`: 레벨 클리어 보너스 정산 + 이전/신규 CB-Spider 진화 아이콘 전환 애니메이션 + 로그라이트 3지선다 카드 선택.
   - `GameOverScene`: 최종 성적 요약, Go 서버로 점수 자동 제출, 내 랭킹 등수 및 순위 상승(`NEW RECORD!`) 표시, 재도전/랭킹보기/타이틀 이동.
   - `LeaderboardScene`: ID별 전체 TOP 50 순위표(진화 아이콘 배지 포함), 내 ID 하이라이트, 새로고침.

### Phase 4: 자동 테스트, 크로스 플랫폼 빌드 및 실동작 검증
1. `vitest` 프론트엔드 단위 테스트 및 `go test -race` 백엔드 테스트 통과 확인.
2. `Makefile` 작성 및 4대 타깃 빌드 검증:
   - `darwin/arm64` (Apple Silicon macOS)
   - `darwin/amd64` (Intel macOS)
   - `windows/amd64` (Windows 64-bit `.exe`)
   - `linux/amd64` (클라우드/서버 배포용)
3. 실제 Go 서버 실행 후 **브라우저 실동작 E2E 검증** (데스크톱 + 모바일 뷰포트 확인, 실제 플레이·조작·진화·랭킹 등록 검증 및 발견된 이슈 즉시 수정).

### Phase 5: 사용자 가이드 및 설치 문서 작성
- [USER_GUIDE.ko.md](./USER_GUIDE.ko.md) ([English](./USER_GUIDE.md)): 플레이어 중심 조작법, CB-Spider 진화표, 적군·보스 도감, 고득점 공략, ID별 랭킹 안내.
- [INSTALL_GUIDE.ko.md](./INSTALL_GUIDE.ko.md) ([English](./INSTALL_GUIDE.md)): 운영자용 소스 빌드, 퍼블릭 클라우드 VM 배포(`start.sh`/`stop.sh`/`systemd`), 포트·보안 설정, 선택적 Capacitor 패키징 가이드.

---

## 5. 품질 및 완료 기준 (Definition of Done)

- [x] 원본 CB-Spider 아이콘의 시각 정체성을 반영한 Lv.1~Lv.6+ 진화 아이콘이 모두 선명하게 렌더링되고, 레벨 클리어 시 실제 캐릭터 외형·무기·HUD 배지가 진화한다.
- [ ] Level 1~5 전체 스테이지 및 보스전 + Lv.6+ 무한 오버클럭 모드가 오류 없이 동작한다.
- [ ] 플레이어 ID 입력 후 게임 종료 시 Go 서버에 점수가 영구 저장되고, ID별 순위가 정확히 산출·표시된다.
- [ ] Go 백엔드 테스트(`go test -race`) 및 프론트엔드 테스트(`vitest`) 100% 통과.
- [ ] Windows(`.exe`), macOS(`arm64`/`amd64`), Linux 바이너리 교차 컴파일 성공 및 PWA(Android/iOS) 메타·매니페스트·서비스워커 검증 완료.
- [ ] 실제 브라우저 실행 및 화면/상호작용 검증 완료 후 사용자 가이드 문서 작성 완료.
