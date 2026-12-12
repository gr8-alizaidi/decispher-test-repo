import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const config: NextConfig = {
  // Agent instructions are managed at the repo root; stop Next writing its own.
  agentRules: false,
  experimental: { agentUpgrade: false },
  transpilePackages: [
    '@repo/advertisements',
    '@repo/analytics',
    '@repo/game-catalog',
    '@repo/game-sdk',
    '@repo/game-tic-tac-toe',
    '@repo/game-ui',
    '@repo/multiplayer',
  ],
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default config;
