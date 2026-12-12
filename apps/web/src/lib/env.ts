/** Public configuration. Next inlines `NEXT_PUBLIC_*` values at build time. */
export const env = {
  gameServerUrl: process.env.NEXT_PUBLIC_GAME_SERVER_URL ?? 'ws://localhost:2567',
} as const;
