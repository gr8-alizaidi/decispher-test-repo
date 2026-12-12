import { Server } from '@colyseus/core';
import { WebSocketTransport } from '@colyseus/ws-transport';
import { MATCH_ROOM } from '@repo/multiplayer/protocol';
import type { GameRegistry } from './game-registry';
import { createMatchRoom } from './rooms/match-room';

/** Composition root: wires dependencies without starting to listen, so tests can reuse it. */
export function createGameServer(games: GameRegistry): Server {
  const server = new Server({ transport: new WebSocketTransport(), greet: false });
  server.define(MATCH_ROOM, createMatchRoom(games));
  return server;
}
