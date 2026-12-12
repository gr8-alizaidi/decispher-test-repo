import { SnapshotStore, type MatchSession, type MatchSnapshot } from '@repo/game-sdk';
import type { MatchConnection } from './connection';

/** Online play: the server is authoritative and this session mirrors what it sends. */
export class OnlineMatchSession<State, Input> implements MatchSession<State, Input> {
  readonly #store = new SnapshotStore<State>({
    status: 'waiting',
    state: null,
    result: null,
    localSeats: [],
  });

  constructor(private readonly connection: MatchConnection) {
    connection.onSnapshot(({ seat, state, status, result }) => {
      this.#store.set({ status, result, state: state as State | null, localSeats: [seat] });
    });
    connection.onClosed(() => {
      const current = this.#store.get();
      if (current.status !== 'finished') this.#store.set({ ...current, status: 'abandoned' });
    });
    connection.ready();
  }

  getSnapshot = (): MatchSnapshot<State> => this.#store.get();

  subscribe = (listener: () => void): (() => void) => this.#store.subscribe(listener);

  send(input: Input): void {
    this.connection.sendInput(input);
  }

  rematch(): void {
    this.connection.requestRematch();
  }

  dispose(): void {
    this.#store.clear();
    this.connection.close();
  }
}
