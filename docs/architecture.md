# Architecture

## Layout

```
apps/
  web/            Next.js site: catalog, SEO game pages, play screens
  game-server/    Colyseus authoritative server (private rooms)
packages/
  game-sdk/       GameLogic and GameModule contracts, MatchEngine, local play. No dependencies.
  games/<id>/     One package per game: rules (".") and renderer ("./renderer")
  game-ui/        Renderer contract and the React bindings that host a renderer
  multiplayer/    Wire protocol ("./protocol") and online session ("./client")
  game-catalog/   Game metadata, visibility and free/premium tier
  analytics/      Typed, anonymous events behind a sink interface
  advertisements/ Ad placement policy behind a provider interface
  typescript-config/
```

## Dependency rules

```
apps ──> packages ──> game-sdk
```

- Packages never import apps.
- `game-sdk` imports nothing.
- Game rules never import React, Phaser, Colyseus or networking code. Only `renderer/` may use
  Phaser.

ESLint enforces these (`eslint.config.mjs`).

## How a match works

`MatchSession` is the only thing the UI talks to.

| Mode        | Implementation       | Where `MatchEngine` runs |
| ----------- | -------------------- | ------------------------ |
| Same device | `LocalMatchSession`  | Browser                  |
| Online      | `OnlineMatchSession` | Game server              |

Online, the client sends inputs and the server validates them and returns snapshots. The client
never decides an outcome. A renderer only draws state and reports input.

## Adding a game

1. Create `packages/games/<id>` using `tic-tac-toe` as the template: `GameLogic`, `GameModule`,
   tests, and a renderer.
2. Add an entry to `packages/game-catalog/src/entries.ts`.
3. Register the module in `apps/game-server/src/games.ts` (only if it has online play).
4. Register a loader in `apps/web/src/lib/game-loaders.ts`, and add the package to the web app's
   dependencies and `transpilePackages`.

No existing game, room or screen should need to change. If one does, fix the abstraction.

## SOLID, concretely

- **Single responsibility:** rules (`logic.ts`), drawing (`renderer/`), match state
  (`MatchEngine`), transport (`MatchRoom`) are separate units.
- **Open/closed:** games are added by registration.
- **Liskov:** local and online sessions are interchangeable.
- **Interface segregation:** small contracts (`GameRenderer`, `AnalyticsSink`, `AdProvider`,
  `MatchConnection`).
- **Dependency inversion:** hosts inject seeds, tickers, connections, providers and repositories.

## Coding standards

- Strict TypeScript. Parse untrusted input (network, env, URL) at the boundary.
- Depend on an interface where there is a real second implementation or a test needs one. Do not
  add layers for hypothetical needs.
- Keep game logic deterministic and immutable.
- Unit-test rules and policies; integration-test the server; end-to-end test user flows.
- `pnpm check` must pass before merging.

## Child privacy (mandatory)

The audience includes children. Do not add public chat, free-text or display names, accounts that
are required to play, cash prizes, or personal data collection. Analytics events are a closed,
typed union with no identifiers. Ads go through `AdController`, never appear during a multiplayer
match, and the provider must request child-directed treatment.

## Not built yet

- Database (PostgreSQL) and Redis: add when there is data to persist or a second server process.
  `CatalogRepository` is the seam for the database.
- Ad and analytics providers: currently no-ops.
- Before public launch: restrict server CORS to the site's origin, rate-limit room creation, add a
  Content Security Policy, structured logging and error monitoring, and a privacy review.
- Real-time games: the 30 Hz tick path exists, but it sends full snapshots. Measure before
  choosing delta sync and client prediction.
- PWA/offline support, bots, ghost challenges, tournaments.
