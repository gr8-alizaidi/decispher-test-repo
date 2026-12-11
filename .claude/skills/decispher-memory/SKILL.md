---
name: decispher-memory
description: >-
  Save, recall, correct, or forget durable personal and team memory with Decispher.
  Use whenever the user says "remember this", "note that I prefer...", "forget that",
  "what do you remember about me", or states a lasting preference, environment fact,
  or who-owns-what that should carry across sessions and agents.
---

# Decispher memory

Decispher Memory is durable, personally-owned context that Decispher injects into
the right session automatically, with receipts. It is separate from branch-story
capture: decisions, constraints, and abandoned approaches go through
`session_record`, not here.

## When to act

Two triggers. The first is the human asking; the second is the human repeating
themselves, which is the one agents miss.

**They asked.** Trigger on durable, first-person or team facts, not transient
task state.

- Preferences and working style: "I prefer pnpm", "keep PRs small".
- Environment facts: "staging runs on port 4000", "the DB is Postgres 16".
- Person and team facts: "Ali owns billing", "we deploy on Fridays".
- Corrections: "actually, use tabs now" replaces the old memory.

**They repeated themselves.** When the human corrects you on the same thing a second
time, propose it: call `remember` WITHOUT `userRequested`. Once per fact per session,
and only for how they work (preference, working style, team norm). Do not propose facts
about systems or people, which are true or false regardless of who repeats them.

Do not save routine progress, one-off task details, or secrets.

## How to act

Use the Decispher MCP tools. Saving a memory costs a small credit (it embeds and
runs a fusion check); recall and dereference are free.

- **Save** with `remember`, one durable statement per call.
  - Set `userRequested: true` ONLY when the human explicitly asked you to
    remember it. That saves it active immediately.
  - Omit `userRequested` when you are volunteering on the second occurrence.
    That files a proposal.

A proposal is inert. It is never served into any session until the human confirms it, so
proposing costs them nothing and staying silent costs them the memory. Default scope is
the human's private memory. Project or company scope files a share request for an admin
to approve, never an instant team memory.

  - The write embeds and fuses before returning, so it can take a few seconds.
    Wait for the reply rather than retrying; it is idempotent, and an equivalent
    memory folds into a confirm.
- **Report the response.** Report what came back, never what you attempted. The response
  carries `status`, `gist` and `outcome`: say "saved" only for an active write, and
  "proposed, confirm it in your dashboard" for a proposal. Saying "I saved that" after a
  failed call tells the human something untrue about their own record.
- **Correct or forget**: there is no agent delete tool, by design. To change a
  fact, `remember` the new truth and it supersedes the old one. To remove a
  memory outright, ask the user to delete it in the dashboard under Memory, My
  Memory. Never claim you deleted something you cannot.
- **Recall**: you do not search memory. Relevant memories arrive in your session
  automatically as a `[decispher memory]` block. When that block is a manifest,
  `get_memory(memoryId)` dereferences a single entry.
- **Counting questions:** The injected block is assembled without a model call, so it is
  a fast approximation. When the human asks HOW MANY, HOW MUCH, HOW LONG, HOW OFTEN, WHICH
  CAME FIRST, or asks you to compare two amounts, call `ask_knowledge_base` with their
  question instead of counting the injected memories yourself. That path enumerates the
  matching rows and counts them, which is exact; reading the block and adding it up is an
  estimate over whatever happened to be injected.
- **Attach a set**: a named group of memories rides the session when the task
  text contains `@memory:<slug>`, or when the user runs `/decispher:<slug>`.

## Slash commands (any MCP-capable agent)

- `/decispher:remember <text>` saves a memory as the human's explicit request.
- `/decispher:memory-status` shows who this session attributes to, whether memory
  is on, the sets available, and the most recent injection receipt.

## Attribution

Memory is per person. On a shared or CI key with no identity, personal memory is
off: the session still reads company and shared memory but cannot write private
memory. If the user expects their memory and it is missing, have them run
`decispher setup-memory`, or `decispher whoami` to check which identity resolved.
