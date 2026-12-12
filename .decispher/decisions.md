<!-- DECISION-0D121DF7 -->
## Decision: Avoid public chat, data collection, and cash prizes for child privacy compliance

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Critical

**Rules**:
```json
{
  "conditions": [
    {
      "type": "file",
      "pattern": "**/*",
      "content_rules": [
        {
          "mode": "string",
          "patterns": [
            "chat",
            "public_chat",
            "prize",
            "cash_prize",
            "tournament",
            "user_tracking",
            "collect_data"
          ]
        }
      ]
    }
  ],
  "match_mode": "any"
}
```

### Context

**Decision:** The platform must omit open public chat features, excessive personal data gathering, and cash-prize tournaments to comply with child-directed privacy regulations.

---

<!-- DECISION-0595503A -->
## Decision: Child safety and privacy: no open chat, minimal data, no cash prizes

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Critical

**Files**:
- `**/*`

### Context

**Decision:** Because mini-games attract children, account for child-directed advertising and privacy requirements from the start. Avoid unrestricted public chat, avoid collecting unnecessary personal data, and avoid cash-prize tournaments. Product must work with no registration.

---

<!-- DECISION-CD4C07E0 -->
## Decision: Define core user experience flow as four-step instant play

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Critical

**Rules**:
```json
{
  "conditions": [
    {
      "type": "file",
      "pattern": "**/*",
      "content_rules": [
        {
          "mode": "full_file"
        }
      ]
    }
  ],
  "match_mode": "all"
}
```

### Context

**Decision:** The core user experience flow for the gaming website must be simplified to four steps: Open website, Select game, Share link, and Play together.

---

<!-- DECISION-6F4DE3FE -->
## Decision: Licensing: verify code/asset licenses; don't copy JindoBlu; check Poki exclusivity

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Critical

**Files**:
- `**/*`

### Context

**Decision:** Check the license of every open-source repo, graphic, font and sound before integrating (open source is not automatically commercially usable; check Kenney asset licenses individually). Do not copy JindoBlu's artwork or proprietary game code. Review Poki's partnership contract before signing: its standard deal can require web exclusivity, which could prevent hosting the same game on our own site.

---

<!-- DECISION-A2636DB9 -->
## Decision: Poki standard partnership web exclusivity constraint

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Critical

**Rules**:
```json
{
  "conditions": [
    {
      "type": "file",
      "pattern": "**/*",
      "content_rules": [
        {
          "mode": "regex",
          "pattern": "(?i)(Poki|partnership|contract|exclusivity)",
          "patterns": [
            "Poki",
            "exclusivity"
          ]
        }
      ]
    }
  ],
  "match_mode": "all"
}
```

### Context

**Decision:** Standard partnership contracts with Poki can mandate web exclusivity, which may prohibit hosting and publishing the same game on your own product website.

---

<!-- DECISION-E233E375 -->
## Decision: Build a website for playing lightweight games

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Rules**:
```json
{
  "conditions": [
    {
      "type": "file",
      "pattern": "**/*",
      "content_rules": [
        {
          "mode": "full_file"
        }
      ]
    }
  ],
  "match_mode": "all"
}
```

### Context

**Decision:** The team will build a website where users can play various lightweight games to relieve boredom.

---

<!-- DECISION-96F3B111 -->
## Decision: Design monetization directly into shared game SDK

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Rules**:
```json
{
  "conditions": [
    {
      "type": "file",
      "pattern": "**/*",
      "content_rules": [
        {
          "mode": "regex",
          "start": 1,
          "pattern": "(?i)(?<!sdk\\/)(advertisement|ad_placement|monetization_logic|ad_interstitial)"
        }
      ]
    }
  ],
  "match_mode": "all"
}
```

### Context

**Decision:** Monetization features and advertisement placements must be built into the shared game SDK rather than added separately to individual games.

---

<!-- DECISION-1C03AAE8 -->
## Decision: First 12 games to implement and their priority

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Files**:
- `**/*`

### Context

**Decision:** P0 (build first): Tic Tac Toe, Connect Four, Reaction Race (very easy); Memory Duel, Math Race, Dots and Boxes, Battleship (easy); Air Hockey, Ping Pong (medium). P1: Fruit Merge, Spin Battle, Football Duel (medium). Prioritize games that reuse the same networking and rendering infrastructure; avoid visually complex games first. Long-term target: 50 games in five categories (competitive arcade, strategy/board, reflex/brain, single-player casual, social/party).

---

<!-- DECISION-67D780B3 -->
## Decision: Keep gamebase data separate for visibility and monetization control

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Rules**:
```json
{
  "conditions": [
    {
      "type": "file",
      "pattern": "**/*",
      "content_rules": [
        {
          "mode": "full_file"
        }
      ]
    }
  ],
  "match_mode": "all"
}
```

### Context

**Decision:** Gamebase data must be kept largely separate from other data to easily extend or control game visibility and toggle games between free and premium.

---

<!-- DECISION-C1E43C38 -->
## Decision: Launch platform with 12 core games before expanding catalog

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Rules**:
```json
{
  "conditions": [
    {
      "type": "file",
      "pattern": "**/*",
      "content_rules": [
        {
          "mode": "string",
          "patterns": [
            "50 games",
            "full catalog expansion",
            "bulk game import"
          ]
        }
      ]
    }
  ],
  "match_mode": "all"
}
```

### Context

**Decision:** Development will focus on releasing an initial set of 12 polished games alongside a reusable SDK and tournament system, deferring the remaining 38 games until user demand is verified.

---

<!-- DECISION-8F90B2B8 -->
## Decision: Monetization: ads built into the shared SDK via Google H5 Games Ads

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Files**:
- `packages/advertisements`

### Context

**Decision:** Implement ads once in the shared game SDK (packages/advertisements), not per game, using Google's H5 Games Ads program (Ad Placement API; interstitial and rewarded; requires approved AdSense account and program approval). Placements: display ads on homepage; side banners on desktop game pages away from controls; frequency-capped interstitial at match end; optional rewarded ads for single-player revival and cosmetic unlocks; NO ads during an active multiplayer match; premium membership for ad-free play. Revenue model is illustrative only (e.g. 25,000 DAU x 6 rounds, 75% served rate, $0.5-$5 CPM, planned at Rs 90/USD).

---

<!-- DECISION-601900C1 -->
## Decision: Monorepo layout and common GameLogic interface for every game

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Files**:
- `apps/web`
- `apps/game-server`
- `packages/game-sdk`
- `packages/games`

**Rules**:
```json
{
  "conditions": [
    {
      "type": "file",
      "pattern": "packages/games/**/*",
      "content_rules": [
        {
          "mode": "regex",
          "start": 1,
          "pattern": "implements GameLogic<"
        }
      ]
    }
  ],
  "match_mode": "all"
}
```

### Context

**Decision:** Monorepo layout: apps/web, apps/game-server; packages/game-sdk, game-ui, multiplayer, analytics, advertisements, and packages/games/<game> (tic-tac-toe, connect-four, air-hockey, reaction-race, ...). Every game implements GameLogic<State, Input> with: initialize(seed): State; validateInput(state, input, playerId): boolean; applyInput(state, input, playerId): State; tick(state, deltaMs): State; isFinished(state): boolean; getResult(state): GameResult. Turn-based games may make tick() a no-op; real-time games advance the simulation in tick(). A new game only supplies rules, controls, graphics and bot behavior; lobbies, ads, sound settings, scoring, analytics and tournaments are reusable.

---

<!-- DECISION-F286945E -->
## Decision: Multiplayer: private invite rooms only at launch, 30 Hz authoritative server for real-time

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Files**:
- `**/*`

### Context

**Decision:** Avoid public matchmaking in the initial release; use private invite rooms. Match networking cost to game type: single-player and same-device need no network; ghost challenges need only score/replay storage; turn-based games use events over WebSocket; real-time games use a 30 Hz authoritative server simulation with clients rendering up to 60 FPS, tuning sync frequency through testing. Public matchmaking, large public battles and TV party mode come after validation.

---

<!-- DECISION-3ECDD11B -->
## Decision: Product positioning: social mini-game platform, not a conventional portal

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Rules**:
```json
{
  "conditions": [
    {
      "type": "file",
      "pattern": "**/*",
      "content_rules": [
        {
          "mode": "string",
          "patterns": [
            "3D",
            "realistic",
            "download",
            "forced-registration"
          ]
        }
      ]
    }
  ],
  "match_mode": "any"
}
```

### Context

**Decision:** Build a browser-based social mini-game platform (JindoBlu "2 Player Games" + Poki + Human Benchmark + Mario Party). Five modes: Solo Play, 1v1, Same Device, Daily Challenge, and party/Olympics. Pillars: Instant (no download, no registration), Social (play together or challenge remotely), Replayable (new challenges and tournaments). Visuals are simple, colorful 2D; no realistic 3D initially. Start with 12 polished games and build the remaining ~38 (target 50 across competitive arcade, strategy/board, reflex/brain, single-player casual, social/party) only after users show they want them.

---

<!-- DECISION-915B8736 -->
## Decision: Roadmap (12 weeks) and success metrics

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Files**:
- `**/*`

### Context

**Decision:** Roadmap: (1) Weeks 1-2 platform foundation: SDK, website, design system, game registry, controls, audio. (2) Weeks 3-5 first 12 games with solo, bots, same-device, local scores. (3) Weeks 6-7 online multiplayer: private rooms, invites, server validation, reconnection. (4) Weeks 8-9 Olympics, ghost challenges, daily competitions, share cards. (5) Weeks 10-12 public launch: SEO, analytics, mobile testing, ad applications, distribution. (6) After validation: 50 games, TV party mode, public matchmaking, Android/iOS apps. Initial internal targets (not industry benchmarks): load under 3s, session 10+ min, 5+ rounds/session, D1 retention 25%+, D7 10%+, 15%+ sessions with friend invites, 95%+ match completion.

---

<!-- DECISION-A00FEFE9 -->
## Decision: Separate game logic from game rendering

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Rules**:
```json
{
  "conditions": [
    {
      "type": "file",
      "pattern": "**/*",
      "content_rules": [
        {
          "mode": "string",
          "patterns": [
            "WebSocket",
            "WebRTC",
            "PeerJS",
            "Socket.io",
            "online-multiplayer"
          ]
        }
      ]
    }
  ],
  "match_mode": "any"
}
```

### Context

**Decision:** Game logic must be decoupled from game rendering so that the core simulation can execute either locally for single-player and same-device matches or on an authoritative server for online matches.

---

<!-- DECISION-95A04255 -->
## Decision: Social differentiators: Mini-game Olympics, Ghost Challenge, Daily Championship, Phone as Controller

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Files**:
- `**/*`

### Context

**Decision:** Differentiating features: (1) Mini-game Olympics: 2-8 friends play five random 30-90s games with a cumulative leaderboard. (2) Ghost Challenge: record a run and send a link; friends beat the score/recording asynchronously. (3) Human vs Human skill games with a shareable combined skill score. (4) Co-op games with split roles. (5) Daily World Championship: same three seeded challenges for everyone with a daily leaderboard. (6) Phone as Controller: QR code turns phones into controllers on a laptop/TV (later phase, with TV party mode). Favorite combination: Olympics + Ghost Challenges + Phone as Controller. Shareable result cards (WhatsApp/Instagram/Discord) must carry a challenge link that drops the recipient straight into gameplay, not the homepage.

---

<!-- DECISION-E4CC3A2B -->
## Decision: Tech stack: Next.js + Phaser + Colyseus in a Turborepo/pnpm monorepo

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Files**:
- `**/*`

### Context

**Decision:** Stack: Next.js + TypeScript frontend, Tailwind CSS, Turborepo with pnpm, Phaser for 2D rendering, Phaser Arcade/Matter.js physics, Colyseus for multiplayer rooms, shared TypeScript game-logic modules, PostgreSQL, Redis for distributed rooms only when needed, Cloudflare CDN, PWA/service workers for offline, Vitest + Playwright for tests, Capacitor for mobile apps later. Scaffold Phaser with `npm create @phaserjs/game@latest` (Next.js template available). Reuse Phaser examples, boardgame.io (turn-based), and MIT-licensed sources like 2048 rather than building engines from scratch.

---

<!-- DECISION-9A611E7F -->
## Decision: Traffic strategy: SEO game pages, shareable challenge cards, platform distribution

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Files**:
- `**/*`

### Context

**Decision:** SEO: each game gets a permanent indexable page (/games/<slug>) with a playable game, instructions, keyboard/touch controls, available modes and related games, plus landing pages like /two-player-games, /same-device-games, /games-for-couples, /games-to-play-with-friends, /offline-browser-games, /office-break-games, /party-games. Use server-side rendering or prerendering. Candidate keywords (unverified): two-player games on the same phone, online games for long-distance couples, games to play on a video call, multiplayer games without downloading, browser games for office breaks. Sharing: auto-generated result cards with challenge links. Distribution: submit selected standalone games to CrazyGames (judged on average playtime, day-one retention, play conversion, click-through rate) to earn revenue and learn which mechanics perform.

---

<!-- DECISION-64A772C8 -->
## Decision: Use Colyseus for multiplayer room handling and state sync

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Warning

**Rules**:
```json
{
  "conditions": [
    {
      "type": "file",
      "pattern": "**/*",
      "content_rules": [
        {
          "mode": "full_file"
        }
      ],
      "content_match_mode": "all"
    }
  ],
  "match_mode": "all"
}
```

### Context

**Decision:** Colyseus will serve as the engine for authoritative servers, room management, matchmaking, reconnection handling, and real-time state synchronization.

---

<!-- DECISION-9C7D8FAA -->
## Decision: Design the website with a game-like UI theme

**Status**: Active  
**Date**: 2026-12-11  
**Severity**: Info

**Rules**:
```json
{
  "conditions": [
    {
      "type": "file",
      "pattern": "**/*"
    }
  ],
  "match_mode": "all"
}
```

### Context

**Decision:** The website user interface theme must be designed to look game-like.
