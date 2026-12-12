import type { GameResult, PlayerId } from '../types';

export type MatchStatus = 'waiting' | 'playing' | 'finished' | 'abandoned';

export interface MatchSnapshot<State> {
  readonly status: MatchStatus;
  readonly state: State | null;
  readonly result: GameResult | null;
  /** Seats controlled from this device. */
  readonly localSeats: readonly PlayerId[];
}

/**
 * A match as the UI sees it. Local and online play both implement this, so screens and
 * renderers never need to know where the rules are being executed.
 */
export interface MatchSession<State, Input> {
  getSnapshot(): MatchSnapshot<State>;
  subscribe(listener: () => void): () => void;
  /** `seat` is only needed when one device controls several players at the same time. */
  send(input: Input, seat?: PlayerId): void;
  rematch(): void;
  dispose(): void;
}
