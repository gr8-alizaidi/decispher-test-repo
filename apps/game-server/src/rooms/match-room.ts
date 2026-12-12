import { randomInt } from 'node:crypto';
import { Room, ServerError, type Client } from '@colyseus/core';
import { MatchEngine, type AnyGameModule, type MatchStatus } from '@repo/game-sdk';
import { ClientMessage, ServerMessage, type SnapshotPayload } from '@repo/multiplayer/protocol';
import { z } from 'zod';
import type { GameRegistry } from '../game-registry';
import { SeatMap } from './seat-map';

const RECONNECT_WINDOW_SECONDS = 30;
const MAX_MESSAGES_PER_SECOND = 60;

const roomOptions = z.object({ gameId: z.string() });

/**
 * Transport adapter for one private match. Rules live in the game module and match state in
 * `MatchEngine`; this class only translates room events into calls on them.
 */
export function createMatchRoom(games: GameRegistry) {
  return class MatchRoom extends Room {
    #module!: AnyGameModule;
    #seats!: SeatMap;
    #engine: MatchEngine<unknown, unknown> | null = null;
    #abandoned = false;

    override async onCreate(options: unknown): Promise<void> {
      const parsed = roomOptions.safeParse(options);
      const module = parsed.success ? games.find(parsed.data.gameId) : null;
      if (!module) throw new ServerError(400, 'Unknown game');

      this.#module = module;
      this.#seats = new SeatMap(module.maxPlayers);
      this.maxClients = module.maxPlayers;
      this.maxMessagesPerSecond = MAX_MESSAGES_PER_SECOND;
      // Invite-only: private rooms are never offered by matchmaking.
      await this.setPrivate();

      this.onMessage(ClientMessage.ready, (client) => this.#sendSnapshot(client));
      this.onMessage(ClientMessage.input, (client, raw) => this.#handleInput(client, raw));
      this.onMessage(ClientMessage.rematch, () => this.#handleRematch());

      if (module.tickRateHz !== null) {
        this.setSimulationInterval((deltaMs) => {
          if (this.#engine?.tick(deltaMs)) this.#broadcastSnapshot();
        }, 1000 / module.tickRateHz);
      }
    }

    override onJoin(client: Client, options: unknown): void {
      const parsed = roomOptions.safeParse(options);
      if (!parsed.success || parsed.data.gameId !== this.#module.id) {
        throw new ServerError(400, 'This invite is for a different game');
      }
      this.#seats.assign(client.sessionId);
      if (this.#seats.size >= this.#module.minPlayers && !this.#engine) this.#startMatch();
    }

    override onDrop(client: Client): void {
      this.allowReconnection(client, RECONNECT_WINDOW_SECONDS).catch(() => {
        // The window expired; onLeave handles the departure.
      });
    }

    override onReconnect(client: Client): void {
      this.#sendSnapshot(client);
    }

    override async onLeave(client: Client): Promise<void> {
      this.#seats.release(client.sessionId);
      if (!this.#engine || this.#engine.result) return;

      this.#engine = null;
      this.#abandoned = true;
      await this.lock();
      this.#broadcastSnapshot();
    }

    #startMatch(): void {
      this.#engine = new MatchEngine(this.#module, randomInt(2 ** 31));
      this.#broadcastSnapshot();
    }

    #handleInput(client: Client, raw: unknown): void {
      const seat = this.#seats.get(client.sessionId);
      const input: unknown = this.#module.parseInput(raw);
      if (!seat || input === null) return;
      if (this.#engine?.submit(input, seat)) this.#broadcastSnapshot();
    }

    #handleRematch(): void {
      if (this.#engine?.result && this.#seats.size >= this.#module.minPlayers) this.#startMatch();
    }

    #broadcastSnapshot(): void {
      for (const client of this.clients) this.#sendSnapshot(client);
    }

    #sendSnapshot(client: Client): void {
      const seat = this.#seats.get(client.sessionId);
      if (!seat) return;
      const payload: SnapshotPayload = {
        seat,
        status: this.#status(),
        state: this.#engine?.state ?? null,
        result: this.#engine?.result ?? null,
      };
      client.send(ServerMessage.snapshot, payload);
    }

    #status(): MatchStatus {
      if (this.#abandoned) return 'abandoned';
      if (!this.#engine) return 'waiting';
      return this.#engine.result ? 'finished' : 'playing';
    }
  };
}
