import type { MatchSession, MatchSnapshot } from '@repo/game-sdk';
import { useSyncExternalStore } from 'react';

export function useMatchSnapshot<State, Input>(
  session: MatchSession<State, Input>,
): MatchSnapshot<State> {
  return useSyncExternalStore(session.subscribe, session.getSnapshot, session.getSnapshot);
}
