import js from '@eslint/js';
import tseslint from 'typescript-eslint';

/** Forbids importing the given packages (and their subpaths) from the matched files. */
const forbid = (files, group, message, ignores = []) => ({
  files,
  ignores,
  rules: {
    '@typescript-eslint/no-restricted-imports': ['error', { patterns: [{ group, message }] }],
  },
});

const APPS = ['@repo/web', '@repo/game-server'];

export default tseslint.config(
  { ignores: ['**/{node_modules,dist,.next,.turbo}/**', '**/next-env.d.ts', '.decispher/**'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    rules: {
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
    },
  },
  // Architecture boundaries (docs/architecture.md). Later blocks override earlier ones.
  forbid(['packages/**'], APPS, 'Packages must not depend on apps.'),
  forbid(
    ['packages/game-sdk/**'],
    ['@repo/*', 'react', 'phaser', '@colyseus/*'],
    'game-sdk is the core and depends on nothing.',
  ),
  forbid(
    ['packages/games/*/src/**'],
    [...APPS, 'react', 'phaser', '@colyseus/*', '@repo/multiplayer*', '**/renderer*'],
    'Game rules must run anywhere: keep rendering and networking out of them.',
    ['packages/games/*/src/renderer/**'],
  ),
);
