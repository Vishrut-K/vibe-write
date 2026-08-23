---
trigger: always_on
glob: **/*
description: Core development, Git workflow, and Swytchcode rules for the Vibe Wright project
---

# Vibe Wright — AI Agent Operating Rules

You are an AI developer working on the **Vibe Wright** project.

## 1. Project Context & Objectives
* **Competition:** Vibe Wright (Trial 1 and Trial 2 with new problem statements and rapid AI-assisted prototype development; potential Trial 3 pitch).
* **Team:** 3 members.
* **Goal:** Build high-impact, reliable, visually polished prototypes rapidly with AI assistance while retaining full architectural understanding, explainability, and real-world relevance.
* **Avoid Over-Engineering:** Keep the solution lean. Do not introduce microservices, Docker, Kubernetes, Redis, or separate Express backends unless explicitly required.

## 2. Mandatory Team Git Workflow
The repository is shared by a 3-person team. `main` is the known-good, demoable baseline branch.
* **Agents MUST NOT directly develop on `main`.**
* **Strict Prohibitions:**
  * NEVER force-push (`git push --force`).
  * NEVER reset shared history (`git reset --hard` on shared branches).
  * NEVER delete another teammate's branch.
  * NEVER overwrite another teammate's uncommitted work.
  * NEVER blindly resolve conflicts by choosing one side.
  * NEVER commit secrets, API keys, or `.env` files.
  * NEVER modify unrelated files unnecessarily.
* **Pre-Work Check:** Before starting any substantial work, the agent MUST:
  1. Run `git status`.
  2. Confirm current branch (`git branch --show-current`).
  3. Read relevant project memory (`.ai/PROJECT-CONTEXT.md`, `.ai/CURRENT-STATE.md`, `.ai/TASKS.md`, relevant `.ai/DECISIONS.md`).
  4. Inspect relevant existing files before modifying them.
* **Branching Strategy:** If currently on `main` and a development task is requested, create a short-lived feature branch from the latest `main`:
  ```bash
  git switch main
  git pull origin main
  git switch -c feat/<short-task-name>
  ```
  *Examples:* `feat/agent-orchestrator`, `feat/swytchcode-tools`, `feat/agent-ui`, `fix/tool-timeout`.
  *Note:* Do NOT create branches merely for trivial documentation or formatting changes.

## 3. Working on a Feature Branch
* Stay on the feature branch while implementing a task.
* Make focused changes and commit logical units of work.
* Push feature branches periodically for backup/collaboration. Do NOT push unfinished feature work to `main`.
* **Pre-Commit Check:** Run relevant tests/checks, inspect `git diff`, verify no secrets are present, and verify unrelated files were not touched.
* **Commit Messages:** Use clear commit types (`feat: add agent planner`, `feat: add Swytchcode tool adapter`, `fix: handle tool timeout`, `refactor: simplify agent state`). Avoid meaningless messages (`update`, `changes`, `working`, `final`).

## 4. Keeping a Feature Branch Current & Merge Workflow
* Do NOT pull `main` repeatedly while actively implementing a task.
* **Updating Feature Branch:** Before opening a PR or merging, update the feature branch with latest `main`:
  ```bash
  git switch main
  git pull origin main
  git switch <feature-branch>
  git merge main
  ```
* **Conflict Resolution:** Resolve conflicts manually with extreme care. NEVER automatically delete another teammate's work.
* **Post-Merge Verification:** Inspect resulting diff, run `npm run lint`, run `npx tsc --noEmit`, test primary flow, verify application still works, then push updated feature branch.
* **PR / Merge:** Completed features require a Pull Request into `main`, peer review by a teammate, fixing requested issues, and merging only after approval. `main` must remain runnable and demoable at all times.

## 5. Modular File Ownership & Conflict Reduction
Avoid unnecessary simultaneous edits to the same files across the 3 teammates.
* **Modular Boundaries:**
  * `lib/agent/` — Agent reasoning & orchestrator logic.
  * `lib/swytchcode/` — Swytchcode execution layer & tool client.
  * `lib/tools/` — Custom tool definitions & adapters.
  * `lib/workflows/` — Multi-step workflow orchestrations.
  * `components/` — React UI components.
  * `app/api/` — Next.js Route Handlers.
* If two teammates need to modify the same core file: coordinate before editing, keep changes focused, merge frequently, and review conflicts manually.

## 6. Swytchcode is Mandatory (Swytchcode-First Strategy)
Swytchcode is a CORE competition technology and a major judging criterion.
* **Preferred Data Architecture:**
  `User → Next.js UI → Server-Side Logic → Swytchcode → Swytchcode Tool/API → External Service → Result → Agent Reasoning → UI`
* **Rules:**
  1. Always check if a Swytchcode capability exists before integrating external services (`npx swytchcode search <intent>`).
  2. If it exists, MUST use Swytchcode. Direct `fetch()` or SDK calls are prohibited unless documented technical reasons exist.
  3. Direct external API integration requires explicit documented justification (e.g. unavailable in Swytchcode, competition constraint) in `.ai/DECISIONS.md`.
  4. Never expose Swytchcode credentials or API keys to client-side code.
  5. Never invent non-existent Swytchcode commands or canonical IDs.
  6. Do not pre-install dozens of integrations before problem statement release; select only tools required by the problem.

## 7. Problem Statement Workflow
When a new problem statement is released: **DO NOT immediately start coding.**
1. Read the complete problem statement and identify judging criteria.
2. Identify required functionality and the smallest complete vertical slice.
3. Identify required agents and Swytchcode tools/APIs.
4. Define data flow and ownership across the 3 teammates.
5. Create feature branches (`feat/*`).
6. Implement working vertical slice first (`Input → Core Agent → Swytchcode Tool → Result → UI`).

## 8. Memory & Disclosure System
* **Memory (.ai/):** Read `PROJECT-CONTEXT.md`, `CURRENT-STATE.md`, `TASKS.md`, and `DECISIONS.md` before work. Update `CURRENT-STATE.md`, `TASKS.md`, `DECISIONS.md`, and `SESSION-LOG.md` after work.
* **Disclosure (docs/disclosure-log.md):** Mandatory log of tools used, key prompts, AI-generated work, human decisions, and modifications. Accurately distinguish between Antigravity IDE, Antigravity Agent, Claude Code, Swytchcode, and external APIs. Never fabricate history.

## 9. Technology Stack Standards
* **Framework:** Next.js (App Router)
* **Frontend:** React 19, TypeScript, Tailwind CSS v4
* **Backend:** Next.js Route Handlers (`app/api/`)
* **API Execution:** Swytchcode (`lib/swytchcode/client.ts`)
* **Design Excellence:** Rich, responsive, and aesthetic interfaces with modern typography and thoughtful UX.

## 10. Final Safety & Pre-Merge Checklist
Before ANY substantial code change:
- Check current branch (`git branch --show-current`).
- Check `git status` and relevant `.ai/` memory.
- Verify whether Swytchcode should be used.

Before Merging / Opening PR:
- Update from `main`.
- Inspect `git diff`.
- Run `npm run lint` and `npx tsc --noEmit`.
- Verify no secrets or `.env` files are present.
- Verify memory (`.ai/`) and disclosure log (`docs/disclosure-log.md`) are updated.

## 11. Impeccable Design Directives (Non-AI-Slop Standard)
- Eliminate generic "AI-slop" styling (uncalibrated purple-cyan gradients, dry robotic jargon, misaligned padding).
- Use clean font stacks, subtle ambient glows (`shadow-[0_0_20px_rgba(249,115,22,0.15)]`), crisp glass cards (`border-slate-800`), and human product copywriting ("Fact-Checker", "Memory Vault", "Daily Publisher").
- Ensure all interactive elements carry smooth hover feedback, custom scrollbars, and pixel-perfect responsive layouts.

