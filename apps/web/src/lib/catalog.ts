import {
  catalogEntries,
  StaticCatalogRepository,
  type CatalogRepository,
} from '@repo/game-catalog';

export const catalog: CatalogRepository = new StaticCatalogRepository(catalogEntries);
