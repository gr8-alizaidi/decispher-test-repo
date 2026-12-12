import { describe, expect, it } from 'vitest';
import { createAnalytics } from './analytics';

describe('createAnalytics', () => {
  it('swallows sink failures', () => {
    const analytics = createAnalytics({
      send: () => {
        throw new Error('provider down');
      },
    });

    expect(() => analytics.track({ name: 'invite_link_copied', gameId: 'x' })).not.toThrow();
  });
});
