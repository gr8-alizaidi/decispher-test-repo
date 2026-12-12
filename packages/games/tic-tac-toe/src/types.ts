import type { PlayerId } from '@repo/game-sdk';

export interface TicTacToeState {
  /** 9 cells, row by row. */
  readonly board: readonly (PlayerId | null)[];
  readonly turn: PlayerId;
  readonly winner: PlayerId | null;
}

export interface TicTacToeInput {
  readonly cell: number;
}

export const BOARD_SIZE = 3;
export const CELL_COUNT = BOARD_SIZE * BOARD_SIZE;
