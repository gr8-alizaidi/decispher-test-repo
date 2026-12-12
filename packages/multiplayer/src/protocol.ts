/** The wire contract shared by the client and the game server. */
import type { GameResult, MatchStatus, PlayerId } from '@repo/game-sdk';

export const MATCH_ROOM = 'match';

export const ClientMessage = {
  /** Sent once listeners are attached; the server replies with a snapshot. */
  ready: 'ready',
  input: 'input',
  rematch: 'rematch',
} as const;

export const ServerMessage = { snapshot: 'snapshot' } as const;

export interface MatchRoomOptions {
  readonly gameId: string;
}

export interface SnapshotPayload {
  readonly status: MatchStatus;
  readonly state: unknown;
  readonly result: GameResult | null;
  /** The recipient's own seat. */
  readonly seat: PlayerId;
}
