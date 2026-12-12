'use client';

import type { PlayMode } from '@repo/game-catalog';
import type { MatchSession } from '@repo/game-sdk';
import { GameStage, useMatchSnapshot } from '@repo/game-ui/react';
import { useEffect } from 'react';
import type { AnyPlayableGame } from '@/lib/game-loaders';
import { ads, analytics } from '@/lib/services';
import { matchMessage } from './match-message';

interface Props {
  game: AnyPlayableGame;
  session: MatchSession<unknown, unknown>;
  mode: PlayMode;
  title: string;
}

/** Shared shell around every game: status, rematch, analytics and ad placement. */
export function MatchView({ game, session, mode, title }: Props) {
  const snapshot = useMatchSnapshot(session);
  const { status } = snapshot;
  const gameId = game.module.id;

  useEffect(() => {
    if (status === 'playing') analytics.track({ name: 'match_started', gameId, mode });
    if (status === 'finished') {
      analytics.track({ name: 'match_finished', gameId, mode });
      void ads.showMatchEndAd({ isPremium: false, isMultiplayerMatchActive: false });
    }
  }, [status, gameId, mode]);

  return (
    <div className="flex flex-col items-center gap-4">
      <p role="status" className="text-xl font-extrabold">
        {matchMessage(snapshot, game, mode)}
      </p>
      <GameStage
        session={session}
        createRenderer={game.createRenderer}
        label={`${title} board`}
        className="aspect-square w-full max-w-md"
      />
      {status === 'finished' && (
        <button type="button" className="btn" onClick={() => session.rematch()}>
          Play again
        </button>
      )}
    </div>
  );
}
