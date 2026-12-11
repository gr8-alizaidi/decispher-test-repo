# Agent guide

<!-- decispher:session-tools -->
## Decispher session tools (branch memory)

This repo records engineering context per branch with Decispher. The MCP tools
below are how you read and contribute that memory — call them through your MCP
client. (Repo: `gr8-alizaidi/decispher-test-repo`.)

- **At the start of a session**, call `store_read` with
  `{ repo: "gr8-alizaidi/decispher-test-repo", branch: "<current git branch>" }` and treat the returned
  briefing — last state, key decisions, open questions, rejected attempts — as
  prior context. If it is empty or unavailable, continue silently.
- **When you make a non-obvious decision, discover a constraint the hard way, or
  abandon an approach**, call `session_record`
  (`{ type, statement, reasoning }`) — the rejected-attempt history no one else
  captures.
- **Before you stop**, call `store_write` with a one-line state/handoff so the
  next session (human or agent) starts warm.
- `store_link` ties an existing corpus decision to this branch; `store_list`
  finds the branches your key can see.

### Capture and fetch context

- **When the session establishes durable context that is not in the record**
  (a decision, convention, constraint, rationale, ownership fact, failed
  attempt, or plan), call `capture_decision` with that `type`. Capture the WHY,
  not the diff. A near-duplicate returns the existing unit, so capturing is safe.
- **When a rules file, PR comment, or briefing names a unit id**, call
  `get_decision` for the real body. The committed files are a thin manifest;
  guessing from a title is how a stale summary becomes wrong code.
- Responses carry `related`, the unit's graph neighbours. A `scoped: false`
  entry on `SUPERSEDES` or `CONTRADICTS` means a unit outside your scope
  contests this one: treat it as contested rather than trusting it silently.

Record each fact once (deduped server-side), never include secrets, and treat
recording as fire-and-forget — if a tool errors, move on without surfacing it.
<!-- /decispher:session-tools -->

<!-- decispher:memory-tools -->
## Decispher memory (durable preferences & facts)

Decispher serves the human's durable preferences, environment facts and team
norms into your session, and takes new ones from you.

- **Memory is served, not searched.** Relevant memories arrive in your briefing
  and as labeled `[decispher memory]` sidecars on tool responses. You never
  search for them, and there is deliberately no memory search tool.
- **Counting questions go to `ask_knowledge_base`.** The injected block is
  assembled without a model call, so it is a fast approximation. When the human
  asks HOW MANY, HOW MUCH, HOW LONG, HOW OFTEN, WHICH CAME FIRST, or asks you to
  compare two amounts, call `ask_knowledge_base` with their question instead of
  counting the injected memories yourself. That path enumerates the matching
  rows and counts them, which is exact; reading the block and adding it up is an
  estimate over whatever happened to be injected.
- **When they ask, save it.** When the human tells you to remember something
  durable about how they work ("always use pnpm here", "staging DB is on port
  5433"), call `remember` with `userRequested: true`. That saves it active
  immediately.
- **When they repeat themselves, propose it.** When the human corrects you on
  the same thing a second time, propose it: call `remember` WITHOUT
  `userRequested`. Once per fact per session, and only for how they work
  (preference, working style, team norm). Do not propose facts about systems or
  people, which are true or false regardless of who repeats them.
- **Report the response.** Report what came back, never what you attempted. The
  response carries `status`, `gist` and `outcome`: say "saved" only for an
  active write, and "proposed, confirm it in your dashboard" for a proposal.
  Saying "I saved that" after a failed call tells the human something untrue
  about their own record.

A proposal is inert. It is never served into any session until the human
confirms it, so proposing costs them nothing and staying silent costs them the
memory. Default scope is the human's private memory. Project or company scope
files a share request for an admin to approve, never an instant team memory.

Use `get_memory` to dereference one memory id from a served `[decispher memory:
manifest]` entry. A set can be attached to a session with the
`@memory:<slug>` convention or, in Claude Code, the native `/decispher:<slug>`
slash command.

Subtypes you may propose: `preference`, `working_style`, `team_norm`.
<!-- /decispher:memory-tools -->
