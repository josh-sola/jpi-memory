# jpi-memory

jpi-memory gives the Pi coding agent the same persistent, file-based memory
Claude Code has. Each fact the agent learns about you, your feedback, or a
project lives in its own small markdown file with frontmatter; an index file
lists them all; and jpi-memory tells the agent, in its system prompt, when
and how to read and write both. The agent does the reading and writing itself
with its normal file tools — jpi-memory adds no custom tools.

## Install

```
pi install git:github.com/josh-sola/jpi-memory
```

## How memory works

Memories live per-project at:

```
${PI_CODING_AGENT_DIR:-~/.pi/agent}/jpi/memories/<project-slug>/
```

`<project-slug>` is the session's working directory with every `/` and every
other character outside `[A-Za-z0-9._-]` turned into a `-` (the same scheme
Claude Code uses for `~/.claude/projects/-Users-...`). jpi-memory creates
this directory the moment a session starts.

Each memory is one markdown file holding one fact:

```markdown
---
name: prefers-small-commits
description: Split large diffs into reviewable chunks
metadata:
  type: user | feedback | project | reference
---

The user wants commits kept small and reviewable.

**Why:** a large diff took three review rounds to land in January.
**How to apply:** when a change touches more than a few files, propose
splitting it before writing the diff.
```

The `type` is one of:

- **user** — who the user is, their role and goals, so future responses can
  be tailored to them.
- **feedback** — guidance the user has given about how to work, both
  corrections and confirmations.
- **project** — ongoing work, goals, or incidents in this project that
  aren't derivable from the code or git history.
- **reference** — pointers to external resources: URLs, dashboards,
  tickets.

`MEMORY.md`, in the same directory, is the index: one line per memory,
formatted `- [Title](file.md) — one-line hook`, with no frontmatter of its
own. The agent is instructed to keep memory content in the per-fact files
and only pointers in the index.

Before every turn, jpi-memory reads `MEMORY.md` fresh and appends a "# Memory"
section to the system prompt: the save/update rules above, plus the index's
current contents (or a note that it's empty). If the index grows past 20KB
the section adds a warning to compact it; past 25KB the wording gets
stronger. The full index is always injected regardless — the cap exists to
keep the per-turn prompt cost sane, not to hide entries.

## The `/jpi-memory` command

Reports:

- the memory directory path
- whether `MEMORY.md` exists
- its size and entry count
- how many memory files exist (excluding `MEMORY.md` itself)
- the capacity status (`ok`, `warn`, or `over`)

## Development

```
npm install
npm test
```

To try a local checkout inside a Pi session:

```
pi -e .
```

## Out of scope (for now)

Consolidating or pruning memories, a recall-selection pass that picks which
memories are relevant to a given prompt, team/shared memory, and a global
(cross-project) memory store are all left for later.
