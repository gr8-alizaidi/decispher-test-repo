import { GameCard } from '@/components/game-card';
import { catalog } from '@/lib/catalog';

export default async function HomePage() {
  const games = await catalog.listVisible();

  return (
    <>
      <h1 className="mb-6 text-3xl font-black">Pick a game, share a link, play together</h1>
      <ul className="grid gap-4 sm:grid-cols-2">
        {games.map((game) => (
          <li key={game.id}>
            <GameCard game={game} />
          </li>
        ))}
      </ul>
    </>
  );
}
