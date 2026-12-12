import { Client, type Room } from '@colyseus/sdk';
import {
  ClientMessage,
  MATCH_ROOM,
  ServerMessage,
  type SnapshotPayload,
} from '@repo/multiplayer/protocol';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createGameServer } from './app';
import { games } from './games';

const PORT = 2599;
const server = createGameServer(games);
const client = () => new Client(`ws://localhost:${PORT}`);
const options = { gameId: 'tic-tac-toe' };

/** Records snapshots so a test can wait for the one it expects. */
function watch(room: Room) {
  let latest: SnapshotPayload | null = null;
  room.onMessage<SnapshotPayload>(ServerMessage.snapshot, (payload) => (latest = payload));
  room.send(ClientMessage.ready);
  return async (predicate: (p: SnapshotPayload) => boolean): Promise<SnapshotPayload> => {
    await expect.poll(() => latest !== null && predicate(latest)).toBe(true);
    return latest!;
  };
}

const turnOf = (payload: SnapshotPayload) => (payload.state as { turn: string }).turn;

beforeAll(async () => {
  await server.listen(PORT);
});
afterAll(() => server.gracefullyShutdown(false));

describe('match room', () => {
  it('runs an authoritative match between two invited players', async () => {
    const host = await client().create(MATCH_ROOM, options);
    const waitHost = watch(host);
    await waitHost((p) => p.status === 'waiting');

    const guest = await client().joinById(host.roomId, options);
    const waitGuest = watch(guest);
    const started = await waitHost((p) => p.status === 'playing');
    await waitGuest((p) => p.status === 'playing');

    const [mover, other, waitOther] =
      turnOf(started) === 'p1' ? [host, guest, waitGuest] : [guest, host, waitHost];

    // Out of turn and malformed inputs are ignored; the legal move is applied.
    other.send(ClientMessage.input, { cell: 0 });
    mover.send(ClientMessage.input, { cell: 99 });
    mover.send(ClientMessage.input, { cell: 4 });

    const moved = await waitOther((p) => turnOf(p) !== turnOf(started));
    const { board } = moved.state as { board: (string | null)[] };
    expect(board.filter(Boolean)).toHaveLength(1);
    expect(board[4]).toBe(turnOf(started));

    await mover.leave();
    await waitOther((p) => p.status === 'abandoned');
    await other.leave();
  });

  it('rejects unknown games', async () => {
    await expect(client().create(MATCH_ROOM, { gameId: 'nope' })).rejects.toThrow();
  });

  it('is never reachable through public matchmaking', async () => {
    const host = await client().create(MATCH_ROOM, options);

    await expect(client().join(MATCH_ROOM, options)).rejects.toThrow();
    await host.leave();
  });
});
