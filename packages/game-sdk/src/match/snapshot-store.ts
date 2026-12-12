import type { MatchSnapshot } from './match-session';

/** Observable holder for the latest snapshot, shared by session implementations. */
export class SnapshotStore<State> {
  readonly #listeners = new Set<() => void>();
  #snapshot: MatchSnapshot<State>;

  constructor(initial: MatchSnapshot<State>) {
    this.#snapshot = initial;
  }

  get = (): MatchSnapshot<State> => this.#snapshot;

  set(snapshot: MatchSnapshot<State>): void {
    this.#snapshot = snapshot;
    for (const listener of this.#listeners) listener();
  }

  subscribe = (listener: () => void): (() => void) => {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  };

  clear(): void {
    this.#listeners.clear();
  }
}
