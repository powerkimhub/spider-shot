# SpiderShot — 게임 사용자 가이드

> **Language:** [English](./USER_GUIDE.md) | **한국어**

> **실행 방식**: 웹(브라우저) · PWA(홈 화면 앱) 기반 크로스 플랫폼 (Windows · macOS · Android · iOS)  
> **장르**: 레벨별 아이콘 진화 × 로그라이트 아케이드 탄막 슈팅  
> **컨셉 & 개발**: [SpiderShot GitHub (https://github.com/powerkimhub/spider-shot)](https://github.com/powerkimhub/spider-shot)  
> **주요 특징**: ID별 실시간 랭킹 · 5단계 CB-Spider 진화 아이콘 · 5레벨 캠페인 + Lv.6+ 무한 오버클럭 모드 · 5개 언어 지원(한국어 기본 / English / 中文 / 日本語 / Ilokano)

> **플랫폼 지원 범위 안내**: 본 게임은 Go 단일 바이너리 서버가 제공하는 **웹/PWA 방식**으로 동작합니다. Windows/macOS에서는 실행 파일로 로컬 서버를 띄워 브라우저(또는 PWA 창)로 플레이하고, Android/iOS에서는 모바일 브라우저(Chrome/Safari) 접속 및 **홈 화면에 추가(PWA 전체 화면 앱)** 로 플레이합니다. 네이티브 설치 패키지(`.apk`, `.ipa`)는 기본 제공되지 않으며, 필요 시 2.5절의 Capacitor 절차로 별도 빌드할 수 있습니다.

---

## 1. 게임 소개

**SpiderShot**은 멀티 클라우드 연동 프레임워크 **[CB-Spider](https://github.com/cloud-barista/cb-spider)** 가 되어 독점 AI **MONOLITH-ZERO**의 침공으로부터 멀티 클라우드 연합망을 수호하는 크로스 플랫폼 슈팅 게임입니다.

- **레벨 클리어 진화**: 각 레벨 보스를 격파할 때마다 CB-Spider 아이콘 자체가 외형·화력·특수 능력이 강화된 상위 진화형 스파이더로 업그레이드됩니다.
- **ID별 랭킹 시스템**: 플레이어 ID로 최고 점수, 도달 레벨, 최종 진화 단계, 클리어 여부가 서버에 영구 저장되며 실시간 등수를 겨룰 수 있습니다.
- **게임 소개 & 자동 플레이 데모**: 타이틀 화면의 **🎬 게임 소개 & 자동 데모**를 누르면 3단계 소개 슬라이드(`다음 ➔` 클릭 진행) 후, 방향키·`SPACE` 점등 가이드와 함께 실제 자동 플레이 데모(랭킹 미반영)를 볼 수 있습니다.

---

## 2. 플랫폼별 실행 및 설치 방법

### 2.1 macOS (Apple Silicon / Intel)
1. 프로젝트 루트에서 바로 실행하거나 빌드된 단일 바이너리를 실행합니다.
   ```bash
   # 소스에서 빌드 후 자동 브라우저 열기
   make run

   # 또는 미리 빌드된 바이너리 직접 실행 (Apple Silicon)
   ./bin/spidershot-macos-arm64 -port 10241 -open

   # Intel Mac
   ./bin/spidershot-macos-amd64 -port 10241 -open
   ```
2. 브라우저가 자동으로 `http://localhost:10241`을 엽니다.
3. **앱처럼 설치(PWA)**: Chrome 또는 Edge 주소창 오른쪽의 **앱 설치(⊕)** 아이콘을 누르면 macOS 독립 앱 창으로 실행할 수 있습니다.

### 2.2 Windows (64-bit)
1. `bin\spidershot-windows-amd64.exe` 파일을 복사해 실행합니다.
   - PowerShell 또는 명령 프롬프트(CMD):
     ```powershell
     .\bin\spidershot-windows-amd64.exe -port 10241 -open
     ```
2. 기본 브라우저에서 `http://localhost:10241`이 자동으로 열립니다.
3. **앱처럼 설치(PWA)**: Edge 또는 Chrome 주소창 오른쪽 **앱으로 설치** 버튼을 클릭하면 바탕화면·시작 메뉴에서 독립 프로그램처럼 실행할 수 있습니다.

### 2.3 Android (스마트폰 / 태블릿)
1. PC/Mac(또는 클라우드 서버)에서 게임 서버를 실행하면 콘솔에 모바일 접속 주소가 출력됩니다.
   ```text
   Mobile (Wi-Fi): http://<서버-IP>:10241
   ```
2. 같은 Wi-Fi에 연결된 Android 폰의 **Chrome** 브라우저에서 위 주소(또는 배포된 HTTPS 서버 URL)를 엽니다.
3. **홈 화면 앱 설치 (권장)**:
   - Chrome 우측 상단 메뉴(`⋮`) → **홈 화면에 추가 / 앱 설치** 선택
   - 홈 화면의 **CB-Spider** 아이콘을 탭하면 주소창 없는 **전체 화면(Standalone)** 게임 앱으로 실행됩니다.

### 2.4 iOS (iPhone / iPad)
1. 같은 Wi-Fi에 연결된 iPhone/iPad의 **Safari** 브라우저에서 `http://<서버-IP>:10241`(또는 배포된 HTTPS URL)에 접속합니다.
2. **홈 화면 앱 설치 (권장)**:
   - Safari 하단 **공유 버튼(□↑)** 탭 → **홈 화면에 추가** 선택 → **추가**
   - 홈 화면에 생성된 **CB-Spider** 아이콘을 실행하면 iOS 네이티브 앱처럼 전체 화면으로 플레이할 수 있습니다.

### 2.5 (선택) 네이티브 모바일 앱 패키징 (.apk / .ipa)
스토어 배포나 오프라인 네이티브 래퍼가 필요한 경우, 미리 준비된 [capacitor.config.ts](../client/capacitor.config.ts)를 사용해 Android Studio / Xcode 프로젝트로 패키징할 수 있습니다.
```bash
cd client
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npm run build
npx cap add android   # 또는 npx cap add ios
npx cap sync
npx cap open android  # 또는 npx cap open ios
```
> *참고*: 네이티브 앱으로 빌드해 외부에서 랭킹 서버를 공유하려면, `bin/spidershot-linux-amd64`를 클라우드 서버에 배포하고 리버스 프록시 또는 API 주소를 연결하세요.

---

## 3. 조작 방법 (Controls)

사격은 **자동 사격(Auto-Fire)** 으로 진행되므로 회피와 포지셔닝, 오버드라이브 타이밍에 집중할 수 있습니다.

| 기능 | PC (Windows / macOS) | 모바일 (Android / iOS) |
| :--- | :--- | :--- |
| **기체 이동** | `W`/`A`/`S`/`D` 또는 `↑`/`↓`/`←`/`→` 또는 마우스 좌클릭 드래그 | 화면 **아무 곳이나 터치 후 드래그** (상대 이동 방식이라 손가락이 기체를 가리지 않습니다) |
| **정밀 저속 이동** | `Shift` 누른 상태 이동 (코어 히트박스 강조) | 손가락을 천천히 드래그 |
| **오버드라이브 (WEB-PULSE EMP)** | `Space` / `X` / 마우스 우클릭 / 우하단 `EMP` 버튼 클릭 | 제자리 **더블탭** 또는 우하단 **`EMP READY!`** 버튼 탭 |
| **일시정지** | `P` / `Esc` / 우상단 `⏸` 버튼 (탭 전환 시 자동 일시정지) | 우상단 `⏸` 버튼 탭 (백그라운드 전환 시 자동 일시정지) |

---

## 4. CB-Spider 진화 단계 안내

레벨을 클리어할 때마다 **EVOLUTION 연출**과 함께 CB-Spider 아이콘이 다음 단계로 진화합니다.

| 단계 | 명칭 | 무기 및 강화 효과 |
| :---: | :--- | :--- |
| **Lv.1** | **Scout Spider** (정찰 스파이더) | 원본 CB-Spider 기반 기본형. 고속 직선 단일 연사 |
| **Lv.2** | **Twin-Link Spider** (트윈링크 스파이더) | 듀얼 안테나 & 쌍발 블래스터 장착, 연사속도 +15% |
| **Lv.3** | **Mesh-Guard Spider** (메시가드 스파이더) | 코발트 외골격 & 육각 쉴드 전개, 3방향 확산 웹 캐논, 최대 HP +1 |
| **Lv.4** | **Hyper-Cluster Spider** (하이퍼클러스터 스파이더) | 좌우 궤도 드론 2기 합체, 5방향 고화력 + 자동 유도 패킷 발사 |
| **Lv.5** | **Sovereign Omni-Spider** (소버린 옴니 스파이더) | 최종 각성 형태. **관통 중앙 레일빔** + 5방향 플라즈마 + 고속 유도 드론 |
| **Lv.6+** | **Overclock Sovereign** (무한 오버클럭) | 5레벨 클리어 후 선택 가능. 랭킹 최고 기록 경신용 무한 도전 루프 |

---

## 5. 레벨 클리어 업그레이드 카드 (로그라이트 3지선다)

보스를 격파하고 진화할 때마다 무작위 3종의 모듈 카드 중 1개를 선택해 나만의 전투 빌드를 완성하세요.

- **연사 클럭 가속 (TURBO CLOCK)**: 무기 연사 속도 +18% (중첩 가능)
- **플라즈마 화력 증폭 (PLASMA OVERVOLT)**: 모든 공격 피해량 +22% (중첩 가능)
- **멀티 클라우드 보호막 (CLOUD SHIELD)**: 최대 HP +1 증가 및 현재 HP +2 회복
- **유도 마이크로 패킷 (HOMING MICRO-BOTS)**: 가장 가까운 적을 자동 추적하는 유도탄 발사/강화
- **오버드라이브 축전기 (OVERDRIVE CAPACITOR)**: EMP 충전 속도 +35% 및 즉시 +50% 충전
- **데이터 자석 메쉬 (MAGNET MESH)**: 아이템 흡수 반경 확대 + 획득 점수 +15%

---

## 6. 고득점 및 ID별 랭킹 공략 팁

1. **ID 등록 규칙**: 영문, 숫자, 한글, `_`, `-` 조합 **2~16자**를 입력합니다. 같은 ID로 여러 번 플레이하면 **최고 점수(Best Score)** 가 자동 유지되고 누적 플레이 횟수가 기록됩니다.
2. **코어 히트박스 활용**: 거미 몸체 전체가 아니라 **중앙의 밝은 노란 코어 점**에 맞을 때만 피해를 입습니다.
3. **스치기(GRAZE) 노리기**: 적 탄막을 코어 주변으로 아슬아슬하게 피하면 `GRAZE` 보너스 점수와 함께 **콤보 유지 + EMP 게이지**가 빠르게 찹니다.
4. **탄막이 꽉 찼을 때 WEB-PULSE EMP 발동**: 화면에 적 탄막이 가장 많을 때 오버드라이브를 쓰면 모든 적 탄막이 **데이터 코인(+75점/개)** 으로 바뀌며 대량 득점과 동시에 1.6초 무적으로 위기를 돌파할 수 있습니다.
5. **노히트 & 보스 타임어택 보너스**: 레벨 중 한 번도 피격되지 않으면 막대한 **노히트 보너스**, 보스를 빠르게 격파할수록 **타임 보너스**가 추가됩니다.
6. **근접 집중 사격 (Lv.3+)**: Lv.2부터 적과 보스의 체력·탄막이 단계적으로 강해집니다. 보스전에서는 탄막 틈을 노려 가까이 붙으면 3~5방향 확산탄을 전탄 명중시켜 훨씬 빠르게 격파할 수 있습니다!

---

## 7. 서버 실행 옵션 및 문제 해결

### 백그라운드 실행/종료 스크립트 (`start.sh` / `stop.sh`)
```bash
# nohup 백그라운드 실행 (spidershot.pid / spidershot.log 자동 생성)
./start.sh

# PID 기반 안전 종료
./stop.sh
```

### 서버 CLI 옵션
```bash
./bin/spidershot \
  -host 0.0.0.0 \
  -port 10241 \
  -data ./data/leaderboard.json \
  -open
```
- `-port`: 대기 포트 변경 (환경변수 `PORT`도 지원)
- `-data`: 랭킹 JSON 파일 저장 경로 지정 (서버 재시작 후에도 영구 유지, 상위 5,000개 ID 상한 유지)
- `-cors-origin`: 필요 시 명시적 CORS Origin 허용 헤더 지정 (기본 비활성화 — 동일 출처 보안)
- `-open`: 서버 시작 시 기본 브라우저 자동 실행

### 자주 묻는 질문 (FAQ)
- **Q. 모바일에서 Wi-Fi 주소로 접속이 안 됩니다.**  
  - PC/Mac과 스마트폰이 **동일한 Wi-Fi 네트워크**에 연결되어 있는지 확인하고, Windows 방화벽 또는 macOS 방화벽에서 `10241` 포트 인바운드 연결을 허용해 주세요.
- **Q. 소리가 나지 않습니다.**  
  - 모바일(iOS/Android) 브라우저 정책상 첫 터치/클릭 이후 오디오가 활성화됩니다. 타이틀 화면의 **🔊 사운드 ON** 상태와 기기 무음 스위치를 확인해 주세요.
- **Q. 랭킹을 초기화하고 싶습니다.**  
  - 서버를 종료한 뒤 `data/leaderboard.json` 파일을 삭제하고 다시 실행하면 깔끔하게 초기화됩니다.
