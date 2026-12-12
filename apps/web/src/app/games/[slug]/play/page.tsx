import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PlayScreen } from '@/components/play-screen';
import { catalog } from '@/lib/catalog';

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ mode?: string; room?: string }>;
}

export const metadata: Metadata = { robots: { index: false } };

export default async function PlayPage({ params, searchParams }: Props) {
  const [{ slug }, { mode, room }] = await Promise.all([params, searchParams]);
  const game = await catalog.findVisibleBySlug(slug);
  const playMode = room || mode === 'online' ? 'online' : 'local';
  if (!game || !game.modes.includes(playMode)) notFound();

  return (
    <>
      <h1 className="mb-4 text-2xl font-black">{game.title}</h1>
      <PlayScreen
        key={`${playMode}:${room ?? ''}`}
        gameId={game.id}
        title={game.title}
        mode={playMode}
        roomCode={room ?? null}
      />
    </>
  );
}
