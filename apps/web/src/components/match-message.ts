import type { PlayMode } from '@repo/game-catalog';
import type { MatchSnapshot, PlayerId } from '@repo/game-sdk';
import type { AnyPlayableGame } from '@/lib/game-loaders';

const playerName = (seat: PlayerId) => `Player ${seat.slice(1)}`;

/** One line describing the match from this device's point of view. */
export function matchMessage(
  snapshot: MatchSnapshot<unknown>,
  { module }: AnyPlayableGame,
  mode: PlayMode,
): string {
  const { status, state, result, localSeats } = snapshot;
  const isMe = (seat: PlayerId) => mode === 'online' && localSeats.includes(seat);

  if (status === 'waiting') return 'Waiting for your friend to join…';
  if (status === 'abandoned') return 'The other player left the match.';
  if (result) {
    if (result.outcome.kind === 'draw') return "It's a draw!";
    const winner = result.outcome.winnerIds[0]!;
    return isMe(winner) ? 'You win!' : `${playerName(winner)} wins!`;
  }
  const active = state === null ? null : module.getActivePlayer?.(state);
  if (!active) return 'Go!';
  return isMe(active) ? 'Your turn' : `${playerName(active)}'s turn`;
}
