import { AdController, noopAdProvider } from '@repo/advertisements';
import { createAnalytics, noopSink } from '@repo/analytics';

// Swap the no-op implementations here when providers are chosen.
export const analytics = createAnalytics(noopSink);
export const ads = new AdController(noopAdProvider);
