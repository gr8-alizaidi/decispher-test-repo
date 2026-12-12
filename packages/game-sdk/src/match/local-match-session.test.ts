import { describe, expect, it, vi } from 'vitest';
import type { GameModule } from '../game-module';
import { createRandom } from '../random';
import { LocalMatchSession } from './local-match-session';

interface CountState {
  readonly count: number;
}

/** Minimal real-time game: finishes once the count reaches 3. */
const counter: GameModule<CountState, 'add'> = {
  id: 'counter',
  minPlayers: 1,
  maxPlayers: 1,
  tickRateHz: 30,
  logic: {
    initialize: () => ({ count: 0 }),
    validateInput: () => true,
    applyInput: (state) => ({ count: state.count + 1 }),
    tick: (state) => ({ count: state.count + 1 }),
    isFinished: (state) => state.count >= 3,
    getResult: () => ({ outcome: { kind: 'draw' }, scores: {} }),
  },
  parseInput: (raw) => (raw === 'add' ? raw : null),
};

describe('LocalMatchSession', () => {
  it('advances real-time games and stops the ticker when they finish', () => {
    let onTick: (deltaMs: number) => void = () => {};
    const stop = vi.fn();
    const session = new LocalMatchSession(counter, {
      createSeed: () => 1,
      startTicker: (callback) => {
        onTick = callback;
        return stop;
      },
    });

    for (let i = 0; i < 3; i++) onTick(33);

    expect(session.getSnapshot().status).toBe('finished');
    expect(stop).toHaveBeenCalledOnce();
  });

  it('refuses a real-time game without a ticker', () => {
    expect(() => new LocalMatchSession(counter, { createSeed: () => 1 })).toThrow(/ticker/);
  });
});

describe('createRandom', () => {
  it('produces the same sequence for the same seed', () => {
    const a = createRandom(42);
    const b = createRandom(42);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });
});
