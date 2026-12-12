import type { GameModule } from '@repo/game-sdk';
import type { GameRendererFactory } from '@repo/game-ui/renderer';

export interface PlayableGame<State, Input> {
  readonly module: GameModule<State, Input>;
  readonly createRenderer: GameRendererFactory<State, Input>;
}

/** `any` for the same reason as `AnyGameModule`. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyPlayableGame = PlayableGame<any, any>;

/**
 * Register new games here. Each is loaded on demand, so visitors only download the game they
 * open, and Phaser never runs during server rendering.
 */
const loaders: Readonly<Record<string, () => Promise<AnyPlayableGame>>> = {
  'tic-tac-toe': async () => {
    const [{ ticTacToe }, { createTicTacToeRenderer }] = await Promise.all([
      import('@repo/game-tic-tac-toe'),
      import('@repo/game-tic-tac-toe/renderer'),
    ]);
    return { module: ticTacToe, createRenderer: createTicTacToeRenderer };
  },
};

export function loadGame(gameId: string): Promise<AnyPlayableGame> {
  const load = loaders[gameId];
  return load ? load() : Promise.reject(new Error(`No loader for game "${gameId}"`));
}
