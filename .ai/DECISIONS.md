# Human Decisions Log

## Decision: Core Project Scaffolding with Next.js App Router and Tailwind CSS v4

Date: 2026-08-23
Status: Approved
Decision: Standardize on Next.js 16 (App Router), React 19, TypeScript 5, and Tailwind CSS v4 as the unified base stack for Vibe Wright.
Reason: Provides the fastest path for rapid AI-assisted prototyping, rich UI components, server-side route handlers for API logic, and seamless deployment on Vercel without maintaining separate backend services.
Alternatives considered: Vite + React SPA + Express backend; Remix; Vanilla React.
Human decision-maker: Team Lead / Vishrut Kathwal
Consequences: All prototype features will reside within the Next.js App Router structure (`app/`), using Route Handlers for API endpoints.

## Decision: Multi-Agent AI Workflow with Persistent Memory System

Date: 2026-08-23
Status: Approved
Decision: Utilize Antigravity IDE and Claude Code in parallel with a shared `.ai/` persistent memory architecture (`PROJECT-CONTEXT.md`, `CURRENT-STATE.md`, `DECISIONS.md`, `TASKS.md`, `SESSION-LOG.md`) and a unified `docs/disclosure-log.md`.
Reason: Allows flexible collaboration between in-IDE AI coding and CLI-based coding agents without context loss, race conditions, or architecture divergence.
Alternatives considered: Single agent workflow; informal unversioned memory.
Human decision-maker: Team Lead / Vishrut Kathwal
Consequences: Both agents are bound by the Memory Operating Rule—reading context before work and updating state/session logs after work.
