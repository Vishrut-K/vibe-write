# Architecture & Project Decisions

This document records high-level human architectural and technology decisions for Vibe Wright. Detailed day-to-day decisions are also mirrored in `.ai/DECISIONS.md`.

---

## ADR-001: Next.js App Router Full-Stack Foundation
* **Date:** 2026-08-23
* **Status:** Accepted
* **Context:** The team needs a unified, rapid development platform for Trial 1 & Trial 2 prototypes.
* **Decision:** Use Next.js 16 (App Router), React 19, TypeScript 5, and Tailwind CSS v4.
* **Consequences:** Eliminates context switching between separate backend and frontend repositories; allows instant Vercel deployments; provides native Route Handlers for API endpoints.

---

## ADR-002: Multi-Agent AI Workflow with Shared Memory
* **Date:** 2026-08-23
* **Status:** Accepted
* **Context:** The team utilizes both Antigravity IDE and Claude Code CLI for AI-assisted development.
* **Decision:** Establish a persistent `.ai/` memory directory and a centralized `docs/disclosure-log.md` with explicit Memory Operating Rules.
* **Consequences:** Prevents knowledge fragmentation and ensures seamless agent handoffs across tasks.
