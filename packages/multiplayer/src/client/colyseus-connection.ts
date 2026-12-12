import { Client, type Room } from '@colyseus/sdk';
import {
  ClientMessage,
  MATCH_ROOM,
  ServerMessage,
  type MatchRoomOptions,
  type SnapshotPayload,
} from '../protocol';
import type { MatchConnection } from './connection';

/** Creates a private room. */
export async function hostMatch(serverUrl: string, gameId: string): Promise<MatchConnection> {
  const options: MatchRoomOptions = { gameId };
  return toConnection(await new Client(serverUrl).create(MATCH_ROOM, options));
}

/** Joins a friend's room using the code from their invite link. */
export async function joinMatch(
  serverUrl: string,
  gameId: string,
  roomCode: string,
): Promise<MatchConnection> {
  const options: MatchRoomOptions = { gameId };
  return toConnection(await new Client(serverUrl).joinById(roomCode, options));
}

function toConnection(room: Room): MatchConnection {
  return {
    roomCode: room.roomId,
    onSnapshot: (listener) => {
      room.onMessage<SnapshotPayload>(ServerMessage.snapshot, listener);
    },
    onClosed: (listener) => {
      room.onLeave(() => listener());
    },
    ready: () => room.send(ClientMessage.ready),
    sendInput: (input) => room.send(ClientMessage.input, input),
    requestRematch: () => room.send(ClientMessage.rematch),
    close: () => {
      void room.leave();
    },
  };
}
