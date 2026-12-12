import type { AnyGameModule } from '@repo/game-sdk';

export class GameRegistry {
  readonly #modules: ReadonlyMap<string, AnyGameModule>;

  constructor(modules: readonly AnyGameModule[]) {
    this.#modules = new Map(modules.map((module) => [module.id, module]));
  }

  find(gameId: string): AnyGameModule | null {
    return this.#modules.get(gameId) ?? null;
  }
}
