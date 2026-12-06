# Portfolio Website — UI & Structure Plan

**Goal:** a site that gets a recruiter or hiring manager to "I want to interview this person" in under 2 minutes.
**Positioning (from your resume + ~/Code projects):** **Backend / distributed-systems engineer.** Event-driven
backends and data pipelines on AWS, owned end to end from ingestion to UI, with side projects in infra
(Kubernetes) and AI (LLM, voice).

**Draft hero:**
> **H Shri Harsha** — Software Engineer at Boeing
> I build event-driven backends that don't lose messages: 10,000+ events a day on AWS SQS with
> idempotency, retries and dead-letter queues.
> IIIT Dharwad '26 · Bengaluru *(confirm)* · [Resume] [GitHub] [LinkedIn] [Email]

**Proof points to surface (all from the resume):**
| Number | Context |
|---|---|
| 10,000+ events/day | SQS workflow backend, transactional outbox |
| 2 days → < 2 hours | Release execution time |
| 400+ users | Engineering quality platform (auditors, leaders) |
| −35% | Audit response latency |
| 2M+ variables | Simulation datasets moved server-side, modelled as a Neo4j graph |
| 8.68 CGPA | B.Tech CSE, IIIT Dharwad (2022–2026) |
---

## 1. Who reads it and what they need

| Reader | Time spent | What they need to see |
|---|---|---|
| Recruiter | 10–30 s | Name, role, location/availability, 3 top projects, resume button, contact |
| Hiring manager / engineer | 2–5 min | Real architecture, trade-offs, numbers, code quality (GitHub links) |
| Interviewer before the call | 10+ min | One deep case study to ask you about |

The site is designed in three depths, one per reader: **scan → skim → deep dive**.

---

## 2. UI directions (pick one)

### A. "Systems Console" (dark, technical)
```
┌──────────────────────────────────────────────────────────────┐
│ ~/shriharsha        projects  writing  resume   [⌘K]  ◐      │
├──────────────────────────────────────────────────────────────┤
│ $ whoami                                                     │
│ Shriharsha — backend & infra engineer                        │
│ I build systems that run on Kubernetes and explain them.     │
│ [ Resume ↓ ]  [ GitHub ]  [ Email ]          ● open to work  │
├──────────────────────────────────────────────────────────────┤
│ ● opssense        ● container-profiler    ● leo-voice-tutor  │
│ AI incident dx    image → k8s resources    STT→LLM→TTS       │
│ k8s · py · helm   gVisor · k6 · trivy      whisper · ws      │
└──────────────────────────────────────────────────────────────┘
```
- Monospace accents, status dots, a ⌘K command palette to jump anywhere.
- **Good for:** infra, DevOps, systems roles. **Risk:** gimmicky if overdone. Keep body text in a normal sans font.

### B. "Engineering Notebook" (light, editorial)
```
┌──────────────────────────────────────────────────────────────┐
│ Shriharsha                     Work   Writing   Resume   ◐   │
│                                                              │
│  I build backend and infrastructure systems,                 │
│  and write about how they work.                              │
│  Bengaluru · Open to SDE / Infra roles · [Resume]            │
│                                                              │
│  Selected work ─────────────────────────────────────────     │
│  ┌──────────────┐  OpsSense                                  │
│  │ [arch diag]  │  A self-trained model that diagnoses       │
│  └──────────────┘  Kubernetes incidents. Read case study →   │
└──────────────────────────────────────────────────────────────┘
```
- Serif headings, lots of white space, architecture diagrams as the hero image of each project.
- **Good for:** every company; easiest to read. **Risk:** can look generic without strong diagrams.

### C. "Live Architecture Map" (interactive)
```
┌──────────────────────────────────────────────────────────────┐
│        [Kafka]───►[Notification svc]───►[Cassandra]          │
│           ▲                                                  │
│   [K8s cluster]──►[OpsSense]   click any node → project      │
│           │                                                  │
│   [llama.cpp]──►[Leo voice tutor]                            │
└──────────────────────────────────────────────────────────────┘
```
- Hero is a clickable diagram of your projects as one system.
- **Good for:** standing out, startups. **Risk:** slower to build, weaker on mobile, recruiters may not click.

### Chosen: **B, Engineering Notebook** (mockup `mockups/1-notebook.png`, picked 2026-12-06)
Clean, readable editorial layout (B) + mono labels, tech-stack chips, ⌘K palette and dark mode (A).
Optionally a small version of C as one section ("How my projects fit together"), not the hero.

### Design system (for the recommended direction)
- **Type:** Inter (body), Instrument Serif or Fraunces (headings), JetBrains Mono (labels, code).
- **Colour:** near-black `#0E0E10` / off-white `#FAFAF7`, one accent (e.g. signal green `#22C55E` or blue `#3B82F6`).
- **Layout:** 12-column grid, max width ~1100 px, 8 px spacing scale.
- **Motion:** subtle only (fade/slide on scroll, hover lift). Respect `prefers-reduced-motion`.
- **Dark/light toggle**, mobile-first, WCAG AA contrast.

---

## 3. Site structure

```
/                     Home (everything a recruiter needs, one scroll)
/projects             All projects, filterable by tag (Backend, Infra, ML, C++)
/projects/<slug>      Case study per project
/writing              Your study notes / technical write-ups (a differentiator: you have many)
/writing/<slug>
/resume               HTML resume + PDF download
/404
```

### Home page, section by section
Your Boeing experience is the strongest thing you have, so **Experience comes before Projects**.

1. **Nav:** name · Experience · Projects · Writing · Resume · ⌘K · theme toggle
2. **Hero:** see draft above, plus a row of 4 metric tiles (10k+ events/day · 2d→2h · 400+ users · −35% latency)
3. **Experience (Boeing):** two roles as cards, each with 2–3 impact bullets and stack chips.
   - *Software Engineer I (2026–present):* event-driven workflow backend, end-to-end data flow, quality platform.
   - *Software Developer Apprentice (2025–2026):* CI/CD pipeline analytics dashboard, simulation-data graph explorer.
   - Each card expands into a **generic pattern diagram** (e.g. "transactional outbox → SQS → idempotent
     consumer → DLQ"), drawn from public concepts, **not** Boeing's internal architecture.
3b. **Tools I built to make work easier** (internal tools, built on my own initiative). Two cards, each linking
   to a sanitised case study. This section shows initiative and engineering judgement, which recruiters rarely see.

   **Agent-driven issue tracker for GitLab** *(TypeScript · Node.js · MCP · GitLab GraphQL + REST · Vitest + fast-check)*
   - *Problem:* updating epics, issues and merge requests by clicking through the GitLab UI every day.
   - *What it does:* one TypeScript core with two front ends: an **MCP server**, so an AI assistant can drive it
     from plain-English prompts ("move epic 42 to In progress and note the test plan is done"), and a **CLI**
     for scripting. It reads epics, issues and their children, changes status, posts notes with image
     attachments, edits issues, and opens merge requests that close the issue.
   - *Engineering highlights:*
     - Every write uses **preview-then-confirm**: the tool returns a write plan; the change happens only when
       the plan is confirmed. Plans are single-use and expire, and stale previews are rejected.
     - Read-only mode, ownership and scope checks (you can only write to your own items), an append-only audit
       log, and token redaction in logs.
     - GraphQL for work items, REST for merge requests and uploads. GET requests retry 429/5xx with exponential
       backoff; mutations are **never auto-retried**, so a change is never applied twice.
     - **43 correctness properties** written into the design and tested with property-based tests (fast-check).
   - *Resume bullet (draft):* Built an MCP server and CLI in TypeScript that lets an AI assistant read and update
     GitLab epics, issues and merge requests from natural-language prompts. Every write is a single-use,
     expiring plan that must be confirmed, with ownership checks, an audit log, and 43 correctness properties
     verified by property-based tests. *(Add usage or time saved if you have it.)*

   **MDtoPDF: Markdown to PDF in the browser** *(HTML · CSS · plain JavaScript · Mermaid)*
   - *Problem:* stakeholders want PDFs, the locked-down work laptop blocks Pandoc and LaTeX, and confidential
     docs cannot go to online converters.
   - *What it does:* a zero-install single page, about 450 lines of JS with one dependency. It opens files or a
     whole folder, shows a live preview, resolves relative image paths, renders Mermaid diagrams, fits wide
     code blocks on the page, and names the PDF after the source file. Nothing leaves the machine.
   - *Engineering highlights:* its own XSS-safe Markdown parser (a pure function, tested in Node); worked around
     Chromium's tainted-canvas block by drawing code with the Canvas 2D text API; uses the browser's own print
     for selectable, searchable PDFs.
   - **Can be a live demo on the portfolio.** It is fully client-side with no company data, so visitors can try it.
   - Its impact numbers are still placeholders (`[N]` documents, `[X]` minutes). Fill them in or drop the line.

   **Sanitised drafts:** `content/work-tools/agent-issue-tracker.md` and `content/work-tools/mdtopdf.md`.
   Internal hosts, groups, project and board IDs, internal project names and tool names are replaced with
   generic ones ("self-hosted GitLab", "an AI assistant", "epic 42"). No source code is published.

4. **Selected projects (3–4):** diagram thumbnail, one-line problem, stack chips, one real number
5. **Skills:** the resume's six groups (Languages · Cloud & Infra · Data & Messaging · Distributed Systems ·
   Backend & APIs · Frontend), as chips, no progress bars
5b. **Problem solving (LeetCode)** — [leetcode.com/u/harsha140572](https://leetcode.com/u/harsha140572/)
   *(stats as of 2026-12-06; at build time, fetch them from LeetCode's public GraphQL API so they stay current)*
   - **758 solved:** 286 Easy · 437 Medium · 35 Hard, shown as a small Easy/Medium/Hard split bar
   - **Contest rating 1647**, top 19% (16 contests)
   - **365-day badge**, plus 50/100-day streak badges every year 2023–2026, which shows consistency
   - Keep it to one compact card. Recruiters at product companies like it, but it shouldn't outrank Boeing work.
6. **Education:** IIIT Dharwad B.Tech CSE 2022–2026, CGPA 8.68 (school results only on the resume page)
7. **Writing:** latest 3 notes
8. **Contact:** email, LinkedIn, GitHub, short "what I'm looking for" line
9. **Footer:** built-with, source link, last updated

### Privacy and confidentiality rules
- **No phone number in the site's pages** (it stays in the approved resume PDF). Email via a
  `mailto:` link, optionally obfuscated against scrapers.
- **Employer work:** generalise everything. The site may name the employer and job titles, and use the
  resume's aggregate numbers, but never internal project names, hosts, group paths, IDs, internal tool names,
  screenshots, code or real architecture diagrams. Check your employer's policy on public portfolios before launch.
- **Automatic check:** `scripts/check-confidential.sh` scans `content/`, `src/`, `public/`, `dist/` and this plan
  for internal terms. The term list is kept outside the repo (`~/.config/portfolio/confidential-terms.txt`), so
  the list itself is never published. Run it before every deploy (it will be wired into the build).

### Case study template (every project page)
1. TL;DR card: problem · role · stack · duration · links (GitHub, demo, video)
2. **Problem and constraints**
3. **Architecture diagram** (the most important element)
4. **Key decisions and trade-offs** ("chose Cassandra over Postgres because…")
5. **Hard parts / bugs I hit**
6. **Results** (numbers, screenshots, demo GIF)
7. **What I'd do next**

### Candidate featured projects (from ~/Code)
Recommended home-page picks, chosen to reinforce the event-driven backend story first and show range second:
**OpsSense** (flagship, first card) · **MLera** (on resume) · **Notification Microservice** · **Leo**.

**OpsSense is presented as finished** (case study: `content/projects/opssense.md`). Its result numbers are
`{{placeholders}}` showing the spec's targets; replace them with measured figures before launch, and the build
should refuse to publish while any `{{…}}` remains.

| Project | Angle |
|---|---|
| **MLera** *(on resume)* | No-code ML teaching platform; AWS VPC + ALB + Lambda, SQS-buffered DB writes, Redis, RDS, SNS/SQS notifications |
| **OpsSense** | Self-trained AI that diagnoses Kubernetes incidents (chaos, Helm, Jenkins, Ansible) |
| **Container Profiler** | Image → static + runtime analysis (gVisor, k6, Trivy) → K8s resource recommendations |
| **Leo** | Voice tutor for system design: faster-whisper → Claude → Kokoro TTS, live Mermaid whiteboard |
| **Notification Microservice** | FastAPI + Kafka + Cassandra, DLQ, email/FCM/APN |
| **JobUpdate** | Nightly job-opening tracker across Greenhouse/Lever/Ashby/Workday |
| **DevBoard** | System-design community platform |
| **C++ Chatroom / LLD in C++** | Systems/C++ depth |

Pick 3–4 for the home page; the rest go on `/projects`.

---

## 4. Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Astro** + MDX | Static, near-zero JS, perfect Lighthouse scores, write case studies in Markdown |
| Styling | Tailwind CSS | Fast to build a consistent design system |
| Interactive bits | React islands (⌘K palette, theme toggle, project filter) | JS only where needed |
| Diagrams | Mermaid / Excalidraw exported to SVG | Crisp, light, dark-mode friendly |
| Hosting | Vercel (already connected) | Free, preview deploy per branch, custom domain |
| Analytics | Vercel Web Analytics | See which projects recruiters open |
| SEO | OG images per page, sitemap, JSON-LD `Person` | Good link previews when you share it |

### Folder structure
```
Portfolio/
├── src/
│   ├── content/
│   │   ├── projects/   opssense.mdx, container-profiler.mdx, leo.mdx …
│   │   └── writing/    *.mdx
│   ├── data/           profile.ts, skills.ts, experience.ts
│   ├── components/     Hero, ProjectCard, Timeline, SkillGroup, CommandPalette, ThemeToggle
│   ├── layouts/        Base.astro, CaseStudy.astro
│   └── pages/          index.astro, projects/, writing/, resume.astro, 404.astro
├── public/             resume.pdf, diagrams/, og/, favicon
└── astro.config.mjs
```
All personal content lives in `src/content` and `src/data`, so updating the site means editing text, not code.

---

## 5. Build phases

| Phase | Deliverable |
|---|---|
| 1. Content | Pitch line, project picks, numbers, resume PDF, photo (optional) |
| 2. Skeleton | Astro + Tailwind, layouts, design tokens, dark mode |
| 3. Home page | All 8 sections with real content |
| 4. Case studies | 3–4 deep project pages with diagrams |
| 5. Polish | ⌘K palette, motion, OG images, SEO, accessibility, Lighthouse ≥ 95 |
| 6. Ship | Vercel deploy, custom domain, analytics |

---

## 6. Open questions for you
Answered by the resume: target role (backend / distributed systems), experience, education.

1. Are the recommended 4 projects right (MLera, Notification, OpsSense, Leo)?
2. Which UI direction (A, B, C or the recommended mix)?
3. Domain name (e.g. `shriharsha.dev`)?
4. Location and LinkedIn URL to show? (LeetCode and GitHub `github.com/Harsha-03-Shri`: added.
   Public repos to link: OpsSense, Notification, MLeraBackend, jobupdate, Database-Sys. MLera's content repo is
   under a teammate's account, so credit it as a team project.)
5. ~~Public resume PDF~~ Answered: the current resume is approved for public use as-is (`public/resume.pdf`).
6. Real impact numbers for the issue tracker and MDtoPDF (users, time saved)?
7. Can MDtoPDF run as a live demo (is its code yours to publish)?
