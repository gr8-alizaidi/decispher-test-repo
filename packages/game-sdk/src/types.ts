/** Seat identifier. Players are anonymous: a seat is the only identity a game sees. */
export type PlayerId = `p${number}`;

export const seatId = (index: number): PlayerId => `p${index + 1}`;

export type GameOutcome =
  { readonly kind: 'win'; readonly winnerIds: readonly PlayerId[] } | { readonly kind: 'draw' };

export interface GameResult {
  readonly outcome: GameOutcome;
  readonly scores: Readonly<Partial<Record<PlayerId, number>>>;
}
