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

<!-- DECISION-A00FEFE9 -->
## Decision: Support single player, local multiplayer, and VS AI game modes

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

**Decision:** The website will support single player, local multiplayer on the same laptop or mobile device, and VS AI modes, reserving online room creation for a later phase.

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
