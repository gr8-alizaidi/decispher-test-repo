import type { GameResult, PlayerId } from './types';

/**
 * The rules of a game, and nothing else.
 *
 * Implementations must be deterministic (all randomness derives from the seed) and must not
 * mutate the state they receive. This lets the same code run locally and on the server.
 */
export interface GameLogic<State, Input> {
  initialize(seed: number): State;
  validateInput(state: State, input: Input, playerId: PlayerId): boolean;
  applyInput(state: State, input: Input, playerId: PlayerId): State;
  /** Real-time games advance the simulation here; turn-based games return the state unchanged. */
  tick(state: State, deltaMs: number): State;
  isFinished(state: State): boolean;
  /** Only meaningful once `isFinished` returns true. */
  getResult(state: State): GameResult;
}
