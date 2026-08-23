# Vibe Wright

Rapid AI-assisted prototype development repository for the **Vibe Wright** competition.

---

## Team & Structure
* **Team Size:** 3 Members
* **Competition Phases:** Trial 1 & Trial 2 rapid prototyping, optional Trial 3 pitch.
* **AI Tooling:** Antigravity IDE & Antigravity Agent, Claude Code.

---

## Tech Stack
* **Framework:** [Next.js](https://nextjs.org/) (App Router, React Server Components)
* **Language:** TypeScript 5
* **UI & Styling:** React 19, [Tailwind CSS v4](https://tailwindcss.com/)
* **Backend:** Next.js Route Handlers (`app/api/`)
* **Persistence (if needed):** Supabase / PostgreSQL
* **Deployment:** Vercel

---

## Getting Started

### Prerequisites
* **Node.js:** Node v20 LTS or v22 LTS recommended
* **npm:** v10+

### Development Server
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Linting & Typecheck
```bash
npm run lint
npx tsc --noEmit
```

---

## Project Structure
```
vibe-write/
├── .ai/                    # Persistent shared AI memory (Context, State, Tasks, Sessions)
├── .agents/rules/          # Antigravity IDE agent operating rules
├── docs/                   # Disclosure log, architecture records, decisions
├── app/                    # Next.js App Router (Pages, Layouts, APIs)
├── public/                 # Static assets
├── package.json            # Scripts & dependencies
└── tsconfig.json           # TypeScript configuration
```

---

## Documentation & AI Disclosure
* **AI Disclosure Log:** See [`docs/disclosure-log.md`](docs/disclosure-log.md)
* **Architecture:** See [`docs/architecture.md`](docs/architecture.md)
* **Decisions:** See [`docs/decisions.md`](docs/decisions.md)
* **AI Memory:** See [`.ai/PROJECT-CONTEXT.md`](.ai/PROJECT-CONTEXT.md) and [`.ai/CURRENT-STATE.md`](.ai/CURRENT-STATE.md)
