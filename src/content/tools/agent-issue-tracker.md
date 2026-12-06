---
title: "Agent-driven issue tracker for GitLab"
summary: "An MCP server and CLI that let an AI assistant read and update epics, issues and merge requests from plain-English prompts, without ever writing anything the user has not confirmed."
role: "Sole developer · internal productivity tool, built on my own initiative"
stack: ["TypeScript", "Node.js 20", "Model Context Protocol (MCP)", "GitLab GraphQL API", "GitLab REST API", "zod", "Vitest", "fast-check"]
links: {}   # internal tool: no source or demo link
---

> Built at work to cut down daily tracker housekeeping. All names, hosts, groups and IDs below are
> generic examples; no employer systems or data are shown.

## The problem

Keeping work items up to date meant clicking through the GitLab UI every day: moving epics between board
columns, posting progress notes with screenshots, editing issues and opening merge requests that close them.
It is small work, but it happens constantly and it breaks concentration.

AI coding assistants can call external tools through the **Model Context Protocol (MCP)**. If the tracker were
a tool, a single sentence such as *"move epic 42 to In progress and note that the test plan is drafted"* could
replace a dozen clicks.

**The catch:** an LLM that can write to a shared tracker can also write the wrong thing. The tool had to be
useful **and** impossible to misuse by accident.

## Constraints

- Shared board: a wrong status or comment is visible to the whole team.
- No admin rights: the tool runs with my own access token and permissions only.
- Self-hosted GitLab with a private certificate authority, so TLS verification must stay on.
- Must run on a locked-down Windows laptop: Node.js only, few dependencies.

## Architecture

```mermaid
graph TD
    U[Prompt in an AI assistant] -->|MCP tool calls| MCP[MCP server]
    P[Terminal user] --> CLI[CLI]
    MCP --> CORE[Service layer]
    CLI --> CORE
    CORE --> PLAN[Write-plan store<br/>single-use · expiring]
    CORE --> GQL[GraphQL client<br/>epics, issues, notes]
    CORE --> REST[REST client<br/>merge requests, uploads]
    CORE --> AUD[(Append-only audit log)]
    GQL --> GL[(Self-hosted GitLab)]
    REST --> GL
```

**What to notice:** both front ends are thin. All the rules (scope, ownership, confirmation, auditing) live in
one service layer, so the AI path and the terminal path cannot behave differently.

## Key design: nothing is written without confirmation

Every write is split into two steps.

```mermaid
sequenceDiagram
    participant A as AI assistant
    participant T as Tracker
    participant G as GitLab
    A->>T: set_status(epic 42, "In progress")
    T->>G: read current state (GET only)
    T-->>A: preview + planId (no write yet)
    A->>A: shows preview, asks the user
    A->>T: confirm_write(planId)
    T->>G: re-check state, then one mutation
    T-->>A: done (audit record written)
```

- **Plans are single-use and expire** (default 10 minutes). Confirming twice, or confirming a discarded plan, fails
  and sends nothing.
- **Stale previews are rejected:** if the item changed between preview and confirm, the write is refused and the
  current state is shown.
- **A read-only switch** blocks every write, whatever the token allows.

## Engineering decisions

| Decision | Alternative | Why |
|---|---|---|
| Preview-then-confirm for every write | Let the LLM write directly | An LLM can misread a prompt; a human approves every change |
| LLM interprets language, the tool exposes small typed operations | Parse free text inside the tool | Keeps the tool deterministic and testable |
| GraphQL for work items, REST for merge requests and uploads | One API only | Each resource is only fully supported by one API |
| Retry reads on 429/5xx with exponential backoff; **never** retry writes | Retry everything | A retried mutation can apply twice (for example two merge requests) |
| Status read from the board's own columns | Hard-coded status names | Survives board changes; unrelated labels are never touched |
| Only built-in `fetch`, `FormData`, `Blob` | An HTTP / GraphQL client library | Fewer dependencies to get approved |

## Security

- **Scope and ownership:** writes are allowed only inside one configured group, and only on items assigned to
  the user (or children of their epics). The check runs on the parsed reference, on the fetched item and again
  at apply time.
- **Token hygiene:** the token comes only from an environment variable and is redacted from every error, log
  line, preview and audit record.
- **Prompt-injection safety:** issue text returned to the LLM is labelled as data, never executed or placed in a
  shell command; GraphQL uses variables and REST paths are encoded.
- **Attachments:** paths are resolved with `realpath` and must stay inside one folder (blocks path traversal and
  symlink tricks); only real image files are accepted, checked by file signature, so the tool cannot be steered
  into uploading keys or config files.
- **No branch or commit writes:** the REST client has an endpoint allow-list, so "merge requests from existing
  branches only" is enforced by structure, not convention.

## Testing

- **43 correctness properties** written into the design (for example *"no write without confirmation"*, *"a plan
  applies at most once"*, *"unrelated labels are preserved"*, *"the token never appears in output"*).
- Each property is checked with **property-based tests** (fast-check + Vitest) against a recording fake
  transport that asserts no write happens before confirmation and at most one write per plan.
- Opt-in live tests: read-only smoke tests, and write tests that run only against a sandbox item and restore it.

## Results

- Daily tracker updates now happen from one prompt inside the editor instead of the web UI.
- *(Add a real figure if you have one, e.g. "about N minutes saved a day" or "used by N teammates".)*

## What I'd do next

- Weekly status summaries generated from the audit log.
- Packaging as an installable MCP server for teammates.
