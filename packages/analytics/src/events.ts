/**
 * The closed set of events the product records. There are deliberately no free-form
 * properties and no user identifiers: the audience includes children (see docs/architecture.md).
 */
export type AnalyticsEvent =
  | { readonly name: 'match_started'; readonly gameId: string; readonly mode: 'local' | 'online' }
  | { readonly name: 'match_finished'; readonly gameId: string; readonly mode: 'local' | 'online' }
  | { readonly name: 'invite_link_copied'; readonly gameId: string };
