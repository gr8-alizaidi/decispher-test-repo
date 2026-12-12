import { describe, expect, it, vi } from 'vitest';
import type { SnapshotPayload } from '../protocol';
import type { MatchConnection } from './connection';
import { OnlineMatchSession } from './online-match-session';

function fakeConnection() {
  let push: (payload: SnapshotPayload) => void = () => {};
  let drop: () => void = () => {};
  const connection: MatchConnection = {
    roomCode: 'abc',
    onSnapshot: (listener) => (push = listener),
    onClosed: (listener) => (drop = listener),
    ready: vi.fn(),
    sendInput: vi.fn(),
    requestRematch: vi.fn(),
    close: vi.fn(),
  };
  return { connection, push: (p: SnapshotPayload) => push(p), drop: () => drop() };
}

describe('OnlineMatchSession', () => {
  it('mirrors server snapshots and reports a lost connection', () => {
    const { connection, push, drop } = fakeConnection();
    const session = new OnlineMatchSession(connection);
    expect(connection.ready).toHaveBeenCalledOnce();

    push({ status: 'playing', state: { turn: 'p1' }, result: null, seat: 'p2' });
    expect(session.getSnapshot()).toMatchObject({ status: 'playing', localSeats: ['p2'] });

    drop();
    expect(session.getSnapshot().status).toBe('abandoned');
  });
});
