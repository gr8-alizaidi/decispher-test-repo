import type { GameCatalogEntry } from '@repo/game-catalog';
import Link from 'next/link';

export function GameCard({ game }: { game: GameCatalogEntry }) {
  return (
    <Link
      href={`/games/${game.slug}`}
      className="bg-panel hover:ring-accent block h-full rounded-2xl p-5 transition hover:ring-4"
    >
      <h2 className="text-xl font-extrabold">{game.title}</h2>
      <p className="mt-2 text-indigo-200">{game.summary}</p>
    </Link>
  );
}
