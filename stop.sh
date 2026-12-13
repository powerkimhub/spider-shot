#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PID_FILE="${PID_FILE:-$SCRIPT_DIR/spidershot.pid}"

if [[ ! -f "$PID_FILE" ]]; then
  echo "SpiderShot server is not running (PID file not found: $PID_FILE)."
  exit 0
fi

PID="$(cat "$PID_FILE" 2>/dev/null || true)"
if [[ -z "$PID" ]]; then
  rm -f "$PID_FILE"
  echo "Removed empty PID file."
  exit 0
fi

if ! kill -0 "$PID" 2>/dev/null; then
  rm -f "$PID_FILE"
  echo "SpiderShot server is not running (cleaned up stale PID $PID)."
  exit 0
fi

echo "Stopping SpiderShot server (PID: $PID)..."
kill "$PID"

for _ in {1..50}; do
  if ! kill -0 "$PID" 2>/dev/null; then
    rm -f "$PID_FILE"
    echo "SpiderShot server stopped cleanly."
    exit 0
  fi
  sleep 0.1
done

echo "Force stopping SpiderShot server (PID: $PID)..."
kill -9 "$PID" 2>/dev/null || true
rm -f "$PID_FILE"
echo "SpiderShot server stopped."
