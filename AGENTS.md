<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Vibe Wright AI Agent Directives

1. **Persistent Memory System:**
   - Before any work, read `.ai/PROJECT-CONTEXT.md` and `.ai/CURRENT-STATE.md`.
   - After substantial work, update `.ai/CURRENT-STATE.md`, `.ai/TASKS.md`, `.ai/DECISIONS.md`, and `.ai/SESSION-LOG.md`.
2. **Team Git Workflow (3-Person Shared Repository):**
   - Never develop directly on `main` (`main` is the known-good, demoable branch).
   - Create short-lived feature branches (`feat/<short-task-name>`) from latest `main`.
   - Never force-push, reset shared history, overwrite uncommitted work, or commit secrets.
   - Merge `main` into feature branches and resolve conflicts manually before PR/merge.
3. **Swytchcode-First API Strategy:**
   - Swytchcode is a CORE technology and major judging criterion.
   - Always route server-side tool calls through Swytchcode (`lib/swytchcode/client.ts`).
   - Direct HTTP calls require explicit documented justification in `.ai/DECISIONS.md`.
4. **Problem Statement Workflow:**
   - Do NOT start coding immediately upon new problem statement release.
   - Analyze requirements, define vertical slice, map agents & Swytchcode tools, and create feature branches first.
5. **AI Disclosure Logging:**
   - Log meaningful AI tasks/prompts in `docs/disclosure-log.md`.
6. **Repository Rules:**
   - See `.agents/rules/hackathon-development.md` for complete operating rules and constraints.
7. **Impeccable Design System Directives:**
   - **No AI-Slop**: Avoid generic rainbow gradients, dry robotic jargon, and uncalibrated spacing.
   - **Component Primitives**: Use `shadcn/ui` components (`components/ui/card.tsx`, `components/ui/badge.tsx`, `components/ui/button.tsx`) as base visual building blocks.
   - **Typography & Hierarchy**: Use clean Inter/Outfit typography, crisp status pills, and human-crafted copywriting.
   - **Single Accent Color System**: Use Slate neutrals with purposeful single accent colors (Orange for Signal Radar, Emerald for RAG Grounding, Sky for Twitter, Blue for LinkedIn).


