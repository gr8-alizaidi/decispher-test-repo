import { MatchEngine } from '@repo/game-sdk';
import { describe, expect, it } from 'vitest';
import { ticTacToe } from './module';

/** Seed 0 means p1 moves first. */
const play = (cells: number[]) => {
  const engine = new MatchEngine(ticTacToe, 0);
  for (const cell of cells) engine.submit({ cell }, engine.state.turn);
  return engine;
};

describe('tic-tac-toe', () => {
  it('declares a winner and ignores later moves', () => {
    const engine = play([0, 3, 1, 4, 2]);

    expect(engine.result).toEqual({
      outcome: { kind: 'win', winnerIds: ['p1'] },
      scores: { p1: 1 },
    });
    expect(engine.submit({ cell: 8 }, 'p2')).toBe(false);
  });

  it('declares a draw on a full board', () => {
    expect(play([0, 1, 2, 4, 3, 5, 7, 6, 8]).result?.outcome).toEqual({ kind: 'draw' });
  });

  it('rejects moving out of turn or onto a taken cell', () => {
    const engine = play([0]);

    expect(engine.submit({ cell: 1 }, 'p1')).toBe(false);
    expect(engine.submit({ cell: 0 }, 'p2')).toBe(false);
  });

  it.each([null, {}, { cell: -1 }, { cell: 9 }, { cell: 1.5 }, { cell: '1' }])(
    'rejects malformed input %j',
    (raw) => {
      expect(ticTacToe.parseInput(raw)).toBeNull();
    },
  );
});
