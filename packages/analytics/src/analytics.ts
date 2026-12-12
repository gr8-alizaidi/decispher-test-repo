import type { AnalyticsEvent } from './events';

/** Destination for events. Implement this to plug in a provider. */
export interface AnalyticsSink {
  send(event: AnalyticsEvent): void;
}

export interface Analytics {
  track(event: AnalyticsEvent): void;
}

export const noopSink: AnalyticsSink = { send: () => {} };

export function createAnalytics(sink: AnalyticsSink): Analytics {
  return {
    track(event) {
      try {
        sink.send(event);
      } catch {
        // Measurement must never break gameplay.
      }
    },
  };
}
