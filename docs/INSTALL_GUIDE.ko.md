# SpiderShot — 서버 설치 및 배포 가이드

> **Language:** [English](./INSTALL_GUIDE.md) | **한국어**

이 문서는 SpiderShot 게임 및 실시간 ID 랭킹 서버를 직접 빌드하거나 로컬 PC·Public Cloud VM에 배포·운영하는 **관리자/개발자용 가이드**입니다.  
이미 운영 중인 서버 URL에 접속해 게임을 플레이하는 방법은 [게임 사용자 가이드](./USER_GUIDE.ko.md)를 참고하세요.

---

## 1. 소스에서 빌드하기

### 사전 요구 사항
- **Node.js** 20+ (`npm`)
- **Go** 1.25+
- `make`

### 빌드 및 테스트 명령
```bash
# 1. 클라이언트 패키지 설치
npm --prefix client install

# 2. 전체 단위·동시성 테스트 실행 (클라이언트 Vitest + Go 서버 -race)
make test

# 3. 로컬 단일 실행 바이너리 빌드 (client/dist를 //go:embed로 서버에 내장)
make build

# 4. 빌드 후 즉시 실행 및 브라우저 자동 열기 (기본 포트 10241)
make run

# 5. macOS(arm64/amd64), Windows(amd64), Linux(amd64) 교차 컴파일
make build-all
```

빌드 산출물은 `bin/` 디렉터리에 생성됩니다:
- `bin/spidershot-linux-amd64` — Public Cloud Linux VM 배포용
- `bin/spidershot-macos-arm64` / `bin/spidershot-macos-amd64` — macOS용
- `bin/spidershot-windows-amd64.exe` — Windows(64-bit)용

---

## 2. 로컬 실행 (Windows / macOS)

### macOS
```bash
./bin/spidershot-macos-arm64 -port 10241 -open   # Apple Silicon
./bin/spidershot-macos-amd64 -port 10241 -open   # Intel Mac
```

### Windows (64-bit)
```powershell
.\bin\spidershot-windows-amd64.exe -port 10241 -open
```

로컬 실행 시 콘솔에 `Mobile (Wi-Fi): http://<LAN-IP>:10241` 주소가 함께 출력되므로, 같은 Wi-Fi의 스마트폰에서도 바로 접속할 수 있습니다.

---

## 3. Public Cloud VM 배포 (Linux)

### 방법 A — 백그라운드 실행 스크립트 (`nohup`: `start.sh` / `stop.sh`)
VM에 `bin/spidershot-linux-amd64`, `start.sh`, `stop.sh`를 복사(또는 저장소 클론 후 빌드)하여 실행합니다.

```bash
chmod +x spidershot-linux-amd64 start.sh stop.sh

# 백그라운드 실행 (SSH 터미널 종료 후에도 계속 유지)
./start.sh

# PID 기반 안전 종료
./stop.sh

# 포트/데이터 파일 경로 커스텀 실행
PORT=10241 DATA_FILE=./data/leaderboard.json ./start.sh
```

### 방법 B — `systemd` 서비스 등록 (VM 재부팅 시 자동 재시작 권장)
`/etc/systemd/system/spidershot.service` 파일을 생성합니다.

```ini
[Unit]
Description=SpiderShot Game & Leaderboard Server
After=network.target

[Service]
Type=simple
User=ubuntu
WorkingDirectory=/opt/spidershot
ExecStart=/opt/spidershot/spidershot-linux-amd64 -port 10241 -data /opt/spidershot/data/leaderboard.json
Restart=always
RestartSec=3
LimitNOFILE=65535

[Install]
WantedBy=multi-user.target
```

서비스 활성화 및 관리:
```bash
sudo systemctl daemon-reload
sudo systemctl enable --now spidershot
sudo systemctl status spidershot
journalctl -u spidershot -f
```

### 클라우드 보안그룹 및 운영 권장 사항
- **TCP `10241`**: 플레이어 접속용으로 개방(`0.0.0.0/0`), 또는 앞단에 **Caddy / Nginx + Let's Encrypt HTTPS(`443`)** 를 배치하면 모바일 PWA 설치 및 Service Worker 캐싱까지 완벽히 동작합니다.
- **TCP `22` (SSH)**: 반드시 관리자 IP(`/32`)만 허용하고 키 인증 전용(`PasswordAuthentication no`, `PermitRootLogin no`)으로 설정하세요.
- **일반 계정 실행**: `root`가 아닌 전용 일반 사용자 계정으로 실행하세요.
- **내장 보안·성능 기능**:
  - `POST /api/scores` IP별 Rate Limit (분당 15회)
  - 상위 5,000 ID 용량 상한 + 원자적 JSON 영속화(`leaderboard.json`)
  - 정적 에셋 `gzip` 자동 압축 (초기 JS 전송량 약 4배 절감)
  - 동일 출처 기본 정책(`CORS *` 비활성화), HTTP 타임아웃(`10s/15s/15s/60s`), 보안 헤더, `500` 내부 에러 마스킹

---

## 4. 서버 CLI 옵션

```bash
./bin/spidershot \
  -host 0.0.0.0 \
  -port 10241 \
  -data ./data/leaderboard.json \
  -open
```

| 옵션 | 기본값 | 설명 |
| :--- | :--- | :--- |
| `-host` | `0.0.0.0` | 바인드 주소 |
| `-port` | `10241` | HTTP 대기 포트 (`PORT` 환경변수 지원) |
| `-data` | `data/leaderboard.json` | 랭킹 JSON 저장 경로 (상위 5,000개 ID 유지) |
| `-cors-origin` | `""` (비활성화) | 프론트엔드와 API를 별도 도메인으로 분리 운영할 때만 명시적 Origin 지정 |
| `-open` | `false` | 서버 시작 시 기본 브라우저 자동 열기 |

---

## 5. (선택) 네이티브 모바일 앱 패키징 (Capacitor `.apk` / `.ipa`)

기본적으로는 Android Chrome·iOS Safari에서 바로 플레이 및 **홈 화면에 추가(PWA)** 로 전체 화면 실행이 가능합니다. 스토어 배포용 네이티브 래퍼가 필요한 경우 [`client/capacitor.config.ts`](../client/capacitor.config.ts)를 활용합니다.

```bash
cd client
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npm run build
npx cap add android   # 또는 npx cap add ios
npx cap sync
npx cap open android  # 또는 npx cap open ios
```

---

## 6. 서버 운영 FAQ
- **모바일에서 서버 주소로 접속이 안 됩니다.**  
  클라우드 보안그룹과 OS 방화벽(`ufw`, Windows 방화벽, macOS 방화벽)에서 TCP `10241` 인바운드가 허용되어 있는지 확인하세요.
- **랭킹을 초기화하고 싶습니다.**  
  서버를 중지(`./stop.sh`)한 뒤 `data/leaderboard.json` 파일을 삭제하고 다시 시작(`./start.sh`)하세요.
