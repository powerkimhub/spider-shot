#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
HOST="${HOST:-0.0.0.0}"
PORT="${PORT:-10241}"
DATA_FILE="${DATA_FILE:-$SCRIPT_DIR/data/leaderboard.json}"
LOG_FILE="${LOG_FILE:-$SCRIPT_DIR/spidershot.log}"
PID_FILE="${PID_FILE:-$SCRIPT_DIR/spidershot.pid}"

resolve_binary() {
  if [[ -n "${BIN_PATH:-}" ]]; then
    echo "$BIN_PATH"
    return
  fi

  local os arch
  os="$(uname -s)"
  arch="$(uname -m)"

  local candidates=(
    "$SCRIPT_DIR/bin/spidershot"
    "$SCRIPT_DIR/spidershot"
  )

  if [[ "$os" == "Linux" ]]; then
    candidates+=(
      "$SCRIPT_DIR/spidershot-linux-amd64"
      "$SCRIPT_DIR/bin/spidershot-linux-amd64"
    )
  elif [[ "$os" == "Darwin" ]]; then
    if [[ "$arch" == "arm64" ]]; then
      candidates+=(
        "$SCRIPT_DIR/spidershot-macos-arm64"
        "$SCRIPT_DIR/bin/spidershot-macos-arm64"
      )
    else
      candidates+=(
        "$SCRIPT_DIR/spidershot-macos-amd64"
        "$SCRIPT_DIR/bin/spidershot-macos-amd64"
      )
    fi
  fi

  for candidate in "${candidates[@]}"; do
    if [[ -x "$candidate" ]]; then
      echo "$candidate"
      return
    fi
  done
  echo ""
}

if [[ -f "$PID_FILE" ]]; then
  EXISTING_PID="$(cat "$PID_FILE" 2>/dev/null || true)"
  if [[ -n "$EXISTING_PID" ]] && kill -0 "$EXISTING_PID" 2>/dev/null; then
    echo "SpiderShot server is already running (PID: $EXISTING_PID)."
    exit 0
  fi
  rm -f "$PID_FILE"
fi

BIN="$(resolve_binary)"
if [[ -z "$BIN" ]]; then
  echo "Error: spidershot binary not found. Run 'make build' first or set BIN_PATH." >&2
  exit 1
fi

mkdir -p "$(dirname "$DATA_FILE")"
mkdir -p "$(dirname "$LOG_FILE")"

nohup "$BIN" -host "$HOST" -port "$PORT" -data "$DATA_FILE" >> "$LOG_FILE" 2>&1 < /dev/null &
SERVER_PID=$!
echo "$SERVER_PID" > "$PID_FILE"

sleep 1
if ! kill -0 "$SERVER_PID" 2>/dev/null; then
  rm -f "$PID_FILE"
  echo "Error: SpiderShot server failed to start. Recent log:" >&2
  tail -n 20 "$LOG_FILE" >&2 || true
  exit 1
fi

echo "SpiderShot server started in background."
echo "  PID:  $SERVER_PID"
echo "  URL:  http://localhost:$PORT"
echo "  Log:  $LOG_FILE"
echo "  Data: $DATA_FILE"
