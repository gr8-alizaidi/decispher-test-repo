export type GameCategory = 'arcade' | 'board' | 'reflex' | 'casual' | 'party';
export type PlayMode = 'local' | 'online';

/**
 * Presentation and business data about a game. Deliberately separate from the game's rules so
 * visibility and free/premium tier can change without touching game code.
 */
export interface GameCatalogEntry {
  /** Matches `GameModule.id`. */
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly instructions: readonly string[];
  readonly category: GameCategory;
  readonly modes: readonly PlayMode[];
  readonly visibility: 'public' | 'hidden';
  readonly tier: 'free' | 'premium';
}

/** Async so a database-backed implementation can replace the static one without API changes. */
export interface CatalogRepository {
  listVisible(): Promise<readonly GameCatalogEntry[]>;
  findVisibleBySlug(slug: string): Promise<GameCatalogEntry | null>;
}
