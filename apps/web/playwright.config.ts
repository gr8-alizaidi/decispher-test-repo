import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: { baseURL: 'http://localhost:3000', trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command: 'pnpm --filter @repo/game-server start',
      port: 2567,
      reuseExistingServer: !process.env.CI,
    },
    { command: 'pnpm start', port: 3000, reuseExistingServer: !process.env.CI },
  ],
});
