import type { GameModule } from '../game-module';
import { seatId, type PlayerId } from '../types';
import { MatchEngine } from './match-engine';
import type { MatchSession, MatchSnapshot } from './match-session';
import { SnapshotStore } from './snapshot-store';

/** Starts a repeating timer and returns a function that stops it. Injected by the host. */
export type StartTicker = (onTick: (deltaMs: number) => void, rateHz: number) => () => void;

export interface LocalMatchOptions {
  readonly createSeed: () => number;
  /** Required for real-time games. */
  readonly startTicker?: StartTicker;
}

/** Same-device play: every seat is local and the rules run in this process. */
export class LocalMatchSession<State, Input> implements MatchSession<State, Input> {
  readonly #store: SnapshotStore<State>;
  readonly #seats: readonly PlayerId[];
  #engine: MatchEngine<State, Input>;
  #stopTicker: (() => void) | null = null;

  constructor(
    private readonly module: GameModule<State, Input>,
    private readonly options: LocalMatchOptions,
  ) {
    if (module.tickRateHz !== null && !options.startTicker) {
      throw new Error(`Game "${module.id}" is real-time and needs a ticker`);
    }
    this.#seats = Array.from({ length: module.minPlayers }, (_, index) => seatId(index));
    this.#engine = this.#createEngine();
    this.#store = new SnapshotStore(this.#buildSnapshot());
    this.#startTicking();
  }

  getSnapshot = (): MatchSnapshot<State> => this.#store.get();

  subscribe = (listener: () => void): (() => void) => this.#store.subscribe(listener);

  send(input: Input, seat?: PlayerId): void {
    const playerId = seat ?? this.module.getActivePlayer?.(this.#engine.state);
    if (playerId && this.#engine.submit(input, playerId)) this.#publish();
  }

  rematch(): void {
    this.#stop();
    this.#engine = this.#createEngine();
    this.#publish();
    this.#startTicking();
  }

  dispose(): void {
    this.#stop();
    this.#store.clear();
  }

  #createEngine(): MatchEngine<State, Input> {
    return new MatchEngine(this.module, this.options.createSeed());
  }

  #startTicking(): void {
    const { tickRateHz } = this.module;
    if (tickRateHz === null || !this.options.startTicker) return;
    this.#stopTicker = this.options.startTicker((deltaMs) => {
      if (this.#engine.tick(deltaMs)) this.#publish();
    }, tickRateHz);
  }

  #stop(): void {
    this.#stopTicker?.();
    this.#stopTicker = null;
  }

  #publish(): void {
    const snapshot = this.#buildSnapshot();
    if (snapshot.status === 'finished') this.#stop();
    this.#store.set(snapshot);
  }

  #buildSnapshot(): MatchSnapshot<State> {
    const { result, state } = this.#engine;
    return { status: result ? 'finished' : 'playing', state, result, localSeats: this.#seats };
  }
}
