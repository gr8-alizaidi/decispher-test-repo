'use client';

import type { PlayMode } from '@repo/game-catalog';
import { usePlaySession } from '@/lib/use-play-session';
import { InviteLink } from './invite-link';
import { MatchView } from './match-view';

interface Props {
  gameId: string;
  title: string;
  mode: PlayMode;
  roomCode: string | null;
}

/** The link a friend opens to drop straight into this room. Only built in the browser. */
function inviteUrl(roomCode: string): string {
  const url = new URL(window.location.pathname, window.location.origin);
  url.searchParams.set('room', roomCode);
  return url.toString();
}

export function PlayScreen({ gameId, title, mode, roomCode }: Props) {
  const play = usePlaySession(gameId, mode, roomCode);

  if (play.phase === 'loading') return <p role="status">Loading…</p>;
  if (play.phase === 'error') {
    return (
      <p role="alert">
        Could not start the game. The invite may have expired or the room is already full.
      </p>
    );
  }

  const isHost = roomCode === null && play.roomCode !== null;

  return (
    <>
      {isHost && <InviteLink gameId={gameId} url={inviteUrl(play.roomCode!)} />}
      <MatchView game={play.game} session={play.session} mode={mode} title={title} />
    </>
  );
}
