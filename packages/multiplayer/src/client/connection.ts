import type { SnapshotPayload } from '../protocol';

/** What an online session needs from a transport. Lets Colyseus be replaced or faked. */
export interface MatchConnection {
  /** Code a friend uses to join this room. */
  readonly roomCode: string;
  onSnapshot(listener: (payload: SnapshotPayload) => void): void;
  onClosed(listener: () => void): void;
  ready(): void;
  sendInput(input: unknown): void;
  requestRematch(): void;
  close(): void;
}
