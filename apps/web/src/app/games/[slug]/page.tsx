import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { catalog } from '@/lib/catalog';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return (await catalog.listVisible()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = await catalog.findVisibleBySlug((await params).slug);
  return game ? { title: game.title, description: game.summary } : {};
}

/** Permanent, indexable page for each game. */
export default async function GamePage({ params }: Props) {
  const game = await catalog.findVisibleBySlug((await params).slug);
  if (!game) notFound();

  return (
    <article>
      <h1 className="text-3xl font-black">{game.title}</h1>
      <p className="mt-2 text-indigo-200">{game.summary}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {game.modes.includes('online') && (
          <Link className="btn" href={`/games/${game.slug}/play?mode=online`}>
            Play with a friend
          </Link>
        )}
        {game.modes.includes('local') && (
          <Link className="btn" href={`/games/${game.slug}/play?mode=local`}>
            Same device
          </Link>
        )}
      </div>

      <h2 className="mt-8 text-xl font-extrabold">How to play</h2>
      <ul className="mt-2 list-disc pl-5 text-indigo-200">
        {game.instructions.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </article>
  );
}
