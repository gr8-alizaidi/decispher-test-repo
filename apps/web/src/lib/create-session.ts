import type { PlayMode } from '@repo/game-catalog';
import { LocalMatchSession, type MatchSession, type StartTicker } from '@repo/game-sdk';
import { hostMatch, joinMatch, OnlineMatchSession } from '@repo/multiplayer/client';
import { env } from './env';
import type { AnyPlayableGame } from './game-loaders';

export interface CreatedSession {
  readonly session: MatchSession<unknown, unknown>;
  /** Present for online matches. */
  readonly roomCode: string | null;
}

const startTicker: StartTicker = (onTick, rateHz) => {
  let last = performance.now();
  const timer = setInterval(() => {
    const now = performance.now();
    onTick(now - last);
    last = now;
  }, 1000 / rateHz);
  return () => clearInterval(timer);
};

const createSeed = () => crypto.getRandomValues(new Uint32Array(1))[0]!;

export async function createSession(
  { module }: AnyPlayableGame,
  mode: PlayMode,
  roomCode: string | null,
): Promise<CreatedSession> {
  if (mode === 'local') {
    return {
      session: new LocalMatchSession(module, { createSeed, startTicker }),
      roomCode: null,
    };
  }
  const connection = roomCode
    ? await joinMatch(env.gameServerUrl, module.id, roomCode)
    : await hostMatch(env.gameServerUrl, module.id);
  return { session: new OnlineMatchSession(connection), roomCode: connection.roomCode };
}
