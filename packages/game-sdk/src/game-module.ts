import type { GameLogic } from './game-logic';
import type { PlayerId } from './types';

/** Everything a host (browser or server) needs to run a game. One per game package. */
export interface GameModule<State, Input> {
  readonly id: string;
  readonly minPlayers: number;
  readonly maxPlayers: number;
  /** Simulation rate for real-time games, `null` for turn-based games. */
  readonly tickRateHz: number | null;
  readonly logic: GameLogic<State, Input>;
  /** Turns untrusted data (for example a network message) into an input, or `null`. */
  parseInput(raw: unknown): Input | null;
  /** Whose turn it is. Lets same-device play attribute input in turn-based games. */
  getActivePlayer?(state: State): PlayerId | null;
}

/**
 * A module whose concrete types are unknown, for registries that hold many games.
 * `any` is deliberate: `State` and `Input` are invariant, so `unknown` would reject every
 * concrete module. Inputs from outside still pass through `parseInput`.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyGameModule = GameModule<any, any>;
