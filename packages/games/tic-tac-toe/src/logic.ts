import type { GameLogic, PlayerId } from '@repo/game-sdk';
import { CELL_COUNT, type TicTacToeInput, type TicTacToeState } from './types';

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

const hasLine = (board: TicTacToeState['board'], player: PlayerId): boolean =>
  WINNING_LINES.some((line) => line.every((cell) => board[cell] === player));

export const ticTacToeLogic: GameLogic<TicTacToeState, TicTacToeInput> = {
  initialize: (seed) => ({
    board: Array<PlayerId | null>(CELL_COUNT).fill(null),
    turn: seed % 2 === 0 ? 'p1' : 'p2',
    winner: null,
  }),

  validateInput: (state, { cell }, playerId) =>
    state.turn === playerId && state.board[cell] === null,

  applyInput: (state, { cell }, playerId) => {
    const board = state.board.map((owner, index) => (index === cell ? playerId : owner));
    return {
      board,
      turn: playerId === 'p1' ? 'p2' : 'p1',
      winner: hasLine(board, playerId) ? playerId : null,
    };
  },

  tick: (state) => state,

  isFinished: (state) => state.winner !== null || state.board.every((cell) => cell !== null),

  getResult: ({ winner }) =>
    winner
      ? { outcome: { kind: 'win', winnerIds: [winner] }, scores: { [winner]: 1 } }
      : { outcome: { kind: 'draw' }, scores: {} },
};
