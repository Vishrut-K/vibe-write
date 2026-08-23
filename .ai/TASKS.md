# Project Tasks

## Critical
* [ ] Await Trial 1 problem statement release.
* [ ] Discover and enable problem-specific Swytchcode tools (`npx swytchcode search <intent>`) once problem statement is released.
* [ ] Architect Trial 1 prototype domain model and core user flow once problem statement is available.
* [ ] Implement Trial 1 core MVP features with high visual polish and reliability.

## Important
* [ ] Keep `docs/disclosure-log.md` up-to-date with all AI agent interactions and prompts.
* [ ] Route all server-side external tool calls through `lib/swytchcode/client.ts`.
* [ ] Set up component library primitives (e.g. `lucide-react`, shadcn/ui components) as required during Trial 1.
* [ ] Test end-to-end user workflow locally before any presentation or deployment.

## Optional
* [ ] Set up Supabase integration template if database persistence is needed for the problem statement.
* [ ] Prepare Vercel preview deployment configuration.

## Completed
* [x] Scaffold Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4.
* [x] Migrate application from `next-temp/` to repository root.
* [x] Configure `.gitignore` to prevent secret and artifact leaks.
* [x] Establish `.ai/` persistent memory system (`PROJECT-CONTEXT.md`, `CURRENT-STATE.md`, `DECISIONS.md`, `TASKS.md`, `SESSION-LOG.md`).
* [x] Configure `.agents/rules/hackathon-development.md` for multi-agent Vibe Wright workflow.
* [x] Initialize documentation (`docs/disclosure-log.md`, `docs/architecture.md`, `docs/decisions.md`, `README.md`).
* [x] Install official Swytchcode CLI (`swytchcode` v2.20.15) and `@swytchcode/runtime` (v1.1.6).
* [x] Initialize Swytchcode configuration (`tooling.json`, `GEMINI.md`) via `swytchcode init`.
* [x] Create server-side reusable execution layer in `lib/swytchcode/` (`client.ts`, `types.ts`, `README.md`).

