'use client';

import type { PlayMode } from '@repo/game-catalog';
import { useEffect, useState } from 'react';
import { createSession, type CreatedSession } from './create-session';
import { loadGame, type AnyPlayableGame } from './game-loaders';

export type PlaySessionState =
  | { readonly phase: 'loading' }
  | { readonly phase: 'error' }
  | ({ readonly phase: 'ready'; readonly game: AnyPlayableGame } & CreatedSession);

/** Loads a game and owns its session for the lifetime of the screen. */
export function usePlaySession(
  gameId: string,
  mode: PlayMode,
  roomCode: string | null,
): PlaySessionState {
  const [state, setState] = useState<PlaySessionState>({ phase: 'loading' });

  useEffect(() => {
    let cancelled = false;
    let created: CreatedSession | null = null;

    const start = async () => {
      try {
        const game = await loadGame(gameId);
        const result = await createSession(game, mode, roomCode);
        if (cancelled) return result.session.dispose();
        created = result;
        setState({ phase: 'ready', game, ...result });
      } catch {
        if (!cancelled) setState({ phase: 'error' });
      }
    };
    // Deferred so React's development double-mount does not take two seats in a room.
    const timer = setTimeout(start);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      created?.session.dispose();
    };
  }, [gameId, mode, roomCode]);

  return state;
}
