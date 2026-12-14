#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${PORT:-10241}"
DATA_FILE="${DATA_FILE:-$SCRIPT_DIR/data/leaderboard.json}"
LOG_FILE="${LOG_FILE:-$SCRIPT_DIR/spidershot.log}"
PID_FILE="${PID_FILE:-$SCRIPT_DIR/spidershot.pid}"

MODE="text"
WATCH_INTERVAL=0
TAIL_LINES=0

usage() {
  cat <<EOF
Usage: ./status.sh [options]

Inspect live SpiderShot server health, active connected players (IDs & counts),
upgrade readiness, memory/goroutines, leaderboard DB status, and host info.

Options:
  --json           Print raw JSON from /api/admin/status (localhost only)
  --watch [SEC]    Continuously refresh status every SEC seconds (default: 3)
  --tail [N]       Show last N lines of the server log file (default: 10)
  -h, --help       Show this help message

Environment overrides:
  PORT             Server port to query (default: 10241)
  PID_FILE         Path to PID file (default: ./spidershot.pid)
  LOG_FILE         Path to log file (default: ./spidershot.log)
  DATA_FILE        Path to leaderboard DB (default: ./data/leaderboard.json)
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --json)
      MODE="json"
      shift
      ;;
    --watch|-w)
      if [[ $# -ge 2 && "$2" =~ ^[0-9]+$ ]]; then
        WATCH_INTERVAL="$2"
        shift 2
      else
        WATCH_INTERVAL=3
        shift
      fi
      ;;
    --tail|-t)
      if [[ $# -ge 2 && "$2" =~ ^[0-9]+$ ]]; then
        TAIL_LINES="$2"
        shift 2
      else
        TAIL_LINES=10
        shift
      fi
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      usage >&2
      exit 2
      ;;
  esac
done

ADMIN_URL="http://127.0.0.1:${PORT}/api/admin/status"

print_process_and_host_info() {
  local pid=""
  if [[ -f "$PID_FILE" ]]; then
    pid="$(cat "$PID_FILE" 2>/dev/null || true)"
  fi

  if [[ -n "$pid" ]] && kill -0 "$pid" 2>/dev/null; then
    local ps_line
    ps_line="$(ps -p "$pid" -o pid=,pcpu=,pmem=,rss=,etime= 2>/dev/null || true)"
    if [[ -n "$ps_line" ]]; then
      read -r p_pid p_cpu p_mem p_rss p_etime <<< "$ps_line"
      local rss_mb
      rss_mb="$(awk -v r="${p_rss:-0}" 'BEGIN { printf "%.1f MB", r/1024 }')"
      echo "  OS Process     : RUNNING (PID $p_pid | CPU ${p_cpu}% | MEM ${p_mem}% / ${rss_mb} | Elapsed ${p_etime})"
    else
      echo "  OS Process     : RUNNING (PID $pid)"
    fi
  else
    echo "  OS Process     : PID file missing or not managed by start.sh ($PID_FILE)"
  fi

  local data_dir
  data_dir="$(dirname "$DATA_FILE")"
  [[ -d "$data_dir" ]] || data_dir="$SCRIPT_DIR"
  local disk_avail
  disk_avail="$(df -h "$data_dir" 2>/dev/null | awk 'NR==2 { printf "%s free / %s (%s used)", $4, $2, $5 }' || echo "unknown")"
  echo "  Host Disk      : $disk_avail ($data_dir)"

  local load_avg
  load_avg="$(uptime 2>/dev/null | sed 's/.*load average[s]*: //' || echo "unknown")"
  echo "  Host Load Avg  : $load_avg"

  if [[ -f "$LOG_FILE" ]]; then
    local log_size
    log_size="$(ls -lh "$LOG_FILE" 2>/dev/null | awk '{print $5}' || echo "?")"
    echo "  Log File       : $LOG_FILE ($log_size)"
  else
    echo "  Log File       : $LOG_FILE (not created yet)"
  fi
  echo "======================================================================"

  if [[ "$TAIL_LINES" -gt 0 && -f "$LOG_FILE" ]]; then
    echo ""
    echo "--- Recent Log (last $TAIL_LINES lines: $LOG_FILE) ---"
    tail -n "$TAIL_LINES" "$LOG_FILE"
  fi
}

render_once() {
  if [[ "$MODE" == "json" ]]; then
    if ! curl -fsS --noproxy '*' --max-time 3 "$ADMIN_URL"; then
      echo "{\"error\":\"SpiderShot server is not reachable on $ADMIN_URL\"}" >&2
      return 1
    fi
    return 0
  fi

  local body
  if ! body="$(curl -fsS --noproxy '*' --max-time 3 "${ADMIN_URL}?format=text" 2>/dev/null)"; then
    echo "======================================================================"
    echo "  SpiderShot Server Status: STOPPED / UNREACHABLE"
    echo "======================================================================"
    echo "  Endpoint       : $ADMIN_URL"
    if [[ -f "$PID_FILE" ]]; then
      local pid
      pid="$(cat "$PID_FILE" 2>/dev/null || true)"
      if [[ -n "$pid" ]] && kill -0 "$pid" 2>/dev/null; then
        echo "  Notice         : Process PID $pid is alive, but HTTP admin endpoint did not respond on port $PORT."
      else
        echo "  Notice         : Stale PID file found ($PID_FILE -> PID ${pid:-empty})."
      fi
    else
      echo "  Notice         : Server is not running. Start it with ./start.sh"
    fi
    echo "======================================================================"
    return 1
  fi

  # Strip trailing separator so host/OS summary integrates seamlessly into one block.
  printf '%s\n' "$body" | sed '$d'
  print_process_and_host_info
}

if [[ "$WATCH_INTERVAL" -gt 0 ]]; then
  while true; do
    clear 2>/dev/null || true
    echo "[SpiderShot Live Monitor — refreshing every ${WATCH_INTERVAL}s | Ctrl+C to quit | $(date '+%Y-%m-%d %H:%M:%S')]"
    render_once || true
    sleep "$WATCH_INTERVAL"
  done
else
  render_once
fi
