import { describe, expect, it } from 'vitest';
import { catalogEntries } from './entries';
import { StaticCatalogRepository } from './static-catalog';

describe('StaticCatalogRepository', () => {
  it('never exposes hidden games', async () => {
    const [entry] = catalogEntries;
    const repository = new StaticCatalogRepository([{ ...entry!, visibility: 'hidden' }]);

    expect(await repository.listVisible()).toEqual([]);
    expect(await repository.findVisibleBySlug(entry!.slug)).toBeNull();
  });
});
