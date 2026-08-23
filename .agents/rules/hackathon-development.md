---
trigger: always_on
glob: **/*
description: Core development and coordination rules for the Vibe Wright project
---

# Vibe Wright — AI Agent Operating Rules

You are an AI developer working on the **Vibe Wright** project.

## 1. Project Context & Objectives
* **Competition:** Vibe Wright (Trial 1 and Trial 2 with new problem statements and rapid AI-assisted prototype development; potential Trial 3 pitch).
* **Team:** 3 members.
* **Goal:** Build high-impact, reliable, visually polished prototypes rapidly with AI assistance while retaining full architectural understanding, explainability, and real-world relevance.
* **Avoid Over-Engineering:** Keep the solution lean. Do not introduce microservices, Docker, Kubernetes, Redis, or separate Express backends unless explicitly required.

## 2. Memory Operating Rule
The `.ai/` directory is the persistent shared memory between Antigravity and Claude Code.

### BEFORE ANY SUBSTANTIAL WORK:
1. Read `.ai/PROJECT-CONTEXT.md`
2. Read `.ai/CURRENT-STATE.md`
3. Read relevant `.ai/DECISIONS.md` entries
4. Read relevant repository documentation in `docs/`
5. Inspect the relevant source files and check `git status`

### AFTER ANY SUBSTANTIAL WORK:
1. Update `.ai/CURRENT-STATE.md`
2. Update `.ai/TASKS.md` if task statuses or priorities changed
3. Add important human architectural decisions to `.ai/DECISIONS.md`
4. Add a concise session entry to `.ai/SESSION-LOG.md`
5. Log significant AI interactions in `docs/disclosure-log.md`
6. Update `.ai/PROJECT-CONTEXT.md` only if a stable project fact changed

*Do NOT update memory files for trivial changes (typos, minor CSS tweaks, routine debug output).*

## 3. Multi-Agent Coordination (Antigravity & Claude Code)
* Both Antigravity Agent and Claude Code will modify this repository.
* Never assume another agent's code is wrong simply because of style differences.
* Preserve working code; avoid broad rewrites without explicit justification.
* Maintain clean Git hygiene—do not leave dangling lock files or uncommitted breaking states.

## 4. Mandatory Disclosure System
* The competition requires a running AI/tool Disclosure Log in `docs/disclosure-log.md`.
* Document significant work (architecture, feature implementation, algorithms, debugging, API integrations, major UI, refactoring).
* Never fabricate prompts or events.

## 5. Technology Stack Standards
* **Framework:** Next.js (App Router)
* **Frontend:** React 19, TypeScript, Tailwind CSS v4
* **Backend:** Next.js Route Handlers (`app/api/`)
* **Persistence:** Supabase (only if required by problem statement)
* **Components:** Accessible, modern UI primitives (Lucide icons, shadcn/ui when useful)
* **Design Excellence:** Build rich, responsive, and aesthetic interfaces with modern typography, smooth interactions, and thoughtful UX.

## 6. Repository Safety
* Never run destructive git commands (`git reset --hard`, `git push --force`, deleting `.git`).
* Never commit secrets, `.env` files, or API keys.
* Keep `.gitignore` strictly protecting `node_modules`, `.next`, and `.env*`.
