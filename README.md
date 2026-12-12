# PlayHub

Browser mini-games you can share with a link. "PlayHub" is a placeholder name.

## Requirements

Node 24 (22.12+ works) and pnpm 10.

## Getting started

```sh
pnpm install
pnpm dev          # web on http://localhost:3000, game server on :2567
```

## Commands

| Command         | Purpose                                       |
| --------------- | --------------------------------------------- |
| `pnpm check`    | Format, lint, typecheck, unit tests and build |
| `pnpm test`     | Unit and server integration tests             |
| `pnpm test:e2e` | Browser tests (builds first)                  |
| `pnpm format`   | Apply Prettier                                |

Before the first browser-test run: `pnpm --filter @repo/web exec playwright install chromium`.

Configuration is listed in [.env.example](.env.example). Design and coding rules are in
[docs/architecture.md](docs/architecture.md).
