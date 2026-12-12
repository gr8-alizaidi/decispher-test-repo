import type { GameCatalogEntry } from './types';

export const catalogEntries: readonly GameCatalogEntry[] = [
  {
    id: 'tic-tac-toe',
    slug: 'tic-tac-toe',
    title: 'Tic Tac Toe',
    summary: 'Three in a row. Play on one device or invite a friend with a link.',
    instructions: [
      'Players take turns marking a square.',
      'The first to line up three marks (across, down or diagonally) wins.',
      'A full board with no line is a draw.',
    ],
    category: 'board',
    modes: ['local', 'online'],
    visibility: 'public',
    tier: 'free',
  },
];
