# Vibe Wright — Project Context

## Overview & Competition Structure
* **Project Name:** Vibe Wright
* **Team Size:** 3 Members
* **Competition Format:**
  * **Trial 1 & Trial 2:** Rapid AI-assisted prototype development for new problem statements.
  * **Trial 3 (Possible):** Final pitch and prototype demonstration.
* **Core Goal:** Build high-impact, reliable, visually polished prototypes rapidly with AI assistance while retaining full architectural understanding and explainability.

## AI Agents & Tooling
* **IDE:** Antigravity IDE
* **Primary AI Agents:**
  * **Antigravity Agent:** In-IDE coding assistant.
  * **Claude Code:** Terminal/CLI coding agent.
* **Disclosure System:** Mandatory running log in `docs/disclosure-log.md` documenting tools used, key prompts/tasks, AI-generated artifacts, human decisions, and modifications.

## Core Philosophy
1. **Rapid AI-Assisted Prototyping:** Leverage AI agents for fast iterations, UI generation, and boilerplate, guided by deliberate human architectural choices.
2. **Reliability & Simplicity:** Avoid over-engineering. Keep dependencies lean and solutions focused.
3. **Exceptional UX & Visual Polish:** Ensure interfaces feel modern, responsive, and intuitive.
4. **Explainability & Ownership:** The team must thoroughly understand every line of code and architectural decision for evaluation and pitching.
5. **Swytchcode-First API Strategy:** Swytchcode is a core competition technology and API/tool integrations should follow a Swytchcode-first strategy when an appropriate integration exists.


## Technology Stack
* **Framework:** Next.js (App Router, React Server Components & Client Components)
* **Frontend:** React 19, TypeScript 5
* **Styling:** Tailwind CSS v4, Lucide React (icons), shadcn/ui (as needed for modular accessible components)
* **Backend / API:** Next.js Route Handlers (`app/api/...`)
* **API / Tool Execution Layer:** Swytchcode CLI (`swytchcode` v2.20.15) & `@swytchcode/runtime` (v1.1.6)
* **Database / Persistence (if required by problem statement):** Supabase / PostgreSQL
* **Deployment Target:** Vercel


### Prohibited / Avoided Over-Engineering
Unless explicitly required by the problem statement:
* No separate Express / microservice servers
* No Docker / Kubernetes orchestration
* No Redis / heavy caching layers
* No complex redundant state managers (Zustand/Redux) if React state / URL state suffices

## Repository Conventions & Coordination
* **Team Git Branching Workflow:**
  * `main` is the shared, known-good, demoable baseline branch.
  * Development MUST occur on short-lived feature branches (`feat/<short-task-name>`).
  * Direct development on `main`, force-pushing, or resetting shared history is strictly forbidden.
  * Feature branches are updated from `main` (`git merge main`), conflict-resolved manually, validated, and merged via PR after review.
* **Persistent AI Memory (`.ai/`):** Shared source of truth between Antigravity and Claude Code.
* **Agent Etiquette:**
  * Always read `.ai/PROJECT-CONTEXT.md` and `.ai/CURRENT-STATE.md` before starting tasks.
  * Update `.ai/CURRENT-STATE.md`, `.ai/TASKS.md`, `.ai/DECISIONS.md`, and `.ai/SESSION-LOG.md` after substantial work.
  * Respect working code and peer agent contributions—do not rewrite without justification.
* **Repository Safety:**
  * Never commit `.env` or API credentials.
  * Do not run destructive Git commands (`git reset --hard`, `git push --force`, deleting `.git`).

