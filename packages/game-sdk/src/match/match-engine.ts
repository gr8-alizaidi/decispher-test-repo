import type { GameModule } from '../game-module';
import type { GameResult, PlayerId } from '../types';

/** Holds the state of one match and enforces its rules. Used by local play and by the server. */
export class MatchEngine<State, Input> {
  #state: State;

  constructor(
    private readonly module: GameModule<State, Input>,
    seed: number,
  ) {
    this.#state = module.logic.initialize(seed);
  }

  get state(): State {
    return this.#state;
  }

  get result(): GameResult | null {
    const { logic } = this.module;
    return logic.isFinished(this.#state) ? logic.getResult(this.#state) : null;
  }

  /** Applies the input if the rules allow it. Returns whether it was applied. */
  submit(input: Input, playerId: PlayerId): boolean {
    const { logic } = this.module;
    if (logic.isFinished(this.#state) || !logic.validateInput(this.#state, input, playerId)) {
      return false;
    }
    this.#state = logic.applyInput(this.#state, input, playerId);
    return true;
  }

  /** Advances a real-time simulation. Returns whether the state changed. */
  tick(deltaMs: number): boolean {
    const { logic } = this.module;
    if (logic.isFinished(this.#state)) return false;
    const next = logic.tick(this.#state, deltaMs);
    const changed = next !== this.#state;
    this.#state = next;
    return changed;
  }
}
