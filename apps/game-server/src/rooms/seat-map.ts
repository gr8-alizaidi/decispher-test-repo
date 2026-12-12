import { seatId, type PlayerId } from '@repo/game-sdk';

/** Maps connections to seats. A freed seat goes to the next player who joins. */
export class SeatMap {
  readonly #seats = new Map<string, PlayerId>();

  constructor(private readonly capacity: number) {}

  get size(): number {
    return this.#seats.size;
  }

  assign(sessionId: string): PlayerId {
    const taken = new Set(this.#seats.values());
    for (let index = 0; index < this.capacity; index++) {
      const seat = seatId(index);
      if (!taken.has(seat)) {
        this.#seats.set(sessionId, seat);
        return seat;
      }
    }
    throw new Error('No free seat');
  }

  get(sessionId: string): PlayerId | undefined {
    return this.#seats.get(sessionId);
  }

  release(sessionId: string): void {
    this.#seats.delete(sessionId);
  }
}
