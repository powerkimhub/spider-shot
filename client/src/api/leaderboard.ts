import { PLAYER_ID_REGEX } from '../config/constants';
import { t } from '../i18n/translations';

export interface RankedEntry {
  rank: number;
  playerId: string;
  bestScore: number;
  maxLevel: number;
  spiderLevel: number;
  cleared: boolean;
  maxCombo: number;
  grazeCount: number;
  plays: number;
  durationSec: number;
  updatedAt: string;
}

export interface LeaderboardResponse {
  entries: RankedEntry[];
  totalPlayers: number;
  playerEntry?: RankedEntry;
}

export interface ScoreSubmissionPayload {
  playerId: string;
  score: number;
  levelReached: number;
  spiderLevel: number;
  cleared: boolean;
  maxCombo: number;
  grazeCount: number;
  durationSec: number;
}

export interface ScoreSubmitResponse {
  entry: RankedEntry;
  previousRank: number;
  rankDelta: number;
  isNewRecord: boolean;
  totalPlayers: number;
}

export function validatePlayerId(raw: string): string | null {
  const tr = t();
  const trimmed = raw.trim();
  if (!trimmed) {
    return tr.idErrEmpty;
  }
  if (!PLAYER_ID_REGEX.test(trimmed)) {
    return tr.idErrInvalid;
  }
  return null;
}

export async function fetchLeaderboard(
  limit = 50,
  playerId?: string
): Promise<LeaderboardResponse> {
  const params = new URLSearchParams({ limit: String(limit) });
  if (playerId && playerId.trim()) {
    params.set('playerId', playerId.trim());
  }
  const resp = await fetch(`/api/leaderboard?${params.toString()}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    cache: 'no-store',
  });
  if (!resp.ok) {
    throw new Error(`랭킹 서버 응답 오류 (HTTP ${resp.status})`);
  }
  return (await resp.json()) as LeaderboardResponse;
}

export async function submitScore(
  payload: ScoreSubmissionPayload
): Promise<ScoreSubmitResponse> {
  const resp = await fetch('/api/scores', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!resp.ok) {
    let msg = `점수 등록 실패 (HTTP ${resp.status})`;
    try {
      const errBody = (await resp.json()) as { error?: string };
      if (errBody.error) {
        msg = errBody.error;
      }
    } catch {
      // Keep HTTP status message when response body is not JSON.
    }
    throw new Error(msg);
  }
  return (await resp.json()) as ScoreSubmitResponse;
}
