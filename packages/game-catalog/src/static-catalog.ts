import type { CatalogRepository, GameCatalogEntry } from './types';

export class StaticCatalogRepository implements CatalogRepository {
  constructor(private readonly entries: readonly GameCatalogEntry[]) {}

  async listVisible(): Promise<readonly GameCatalogEntry[]> {
    return this.entries.filter((entry) => entry.visibility === 'public');
  }

  async findVisibleBySlug(slug: string): Promise<GameCatalogEntry | null> {
    return (await this.listVisible()).find((entry) => entry.slug === slug) ?? null;
  }
}
