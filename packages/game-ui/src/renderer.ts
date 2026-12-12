import type { PlayerId } from '@repo/game-sdk';

/** Draws a game and reports what the player did. Knows nothing about rules or networking. */
export interface GameRenderer<State> {
  update(state: State): void;
  destroy(): void;
}

export interface RendererOptions<Input> {
  readonly onInput: (input: Input, seat?: PlayerId) => void;
}

export type GameRendererFactory<State, Input> = (
  host: HTMLElement,
  options: RendererOptions<Input>,
) => GameRenderer<State>;
