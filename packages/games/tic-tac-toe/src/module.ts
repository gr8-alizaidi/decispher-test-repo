import type { GameModule } from '@repo/game-sdk';
import { ticTacToeLogic } from './logic';
import { CELL_COUNT, type TicTacToeInput, type TicTacToeState } from './types';

function parseInput(raw: unknown): TicTacToeInput | null {
  if (typeof raw !== 'object' || raw === null || !('cell' in raw)) return null;
  const { cell } = raw;
  const isCell =
    typeof cell === 'number' && Number.isInteger(cell) && cell >= 0 && cell < CELL_COUNT;
  return isCell ? { cell } : null;
}

export const ticTacToe: GameModule<TicTacToeState, TicTacToeInput> = {
  id: 'tic-tac-toe',
  minPlayers: 2,
  maxPlayers: 2,
  tickRateHz: null,
  logic: ticTacToeLogic,
  parseInput,
  getActivePlayer: (state) => state.turn,
};
