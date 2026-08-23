# Architecture & Technical Foundation

## System Overview
**Vibe Wright** is built on a unified full-stack architecture leveraging Next.js (App Router) to maximize prototype velocity, visual polish, and runtime reliability without maintaining separate frontend and backend servers.

```
vibe-write/
├── .ai/                    # Shared persistent AI memory (Context, State, Tasks, Sessions)
├── .agents/rules/          # IDE agent behavior and operating rules
├── docs/                   # Disclosure log, architecture, and team documentation
├── app/                    # Next.js App Router (Pages, Layouts, Route Handlers)
│   ├── api/                # Backend API Route Handlers (REST endpoints)
│   ├── layout.tsx          # Root layout with fonts, metadata, and providers
│   ├── page.tsx            # Root landing page / main prototype view
│   └── globals.css         # Tailwind CSS v4 design tokens and global styles
├── components/             # Reusable UI components & feature blocks
├── lib/                    # Shared utility functions, DB clients, and helpers
├── public/                 # Static assets, SVG icons, and images
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration with `@/*` aliases
└── next.config.ts          # Next.js configuration (React Compiler enabled)
```

## Architectural Guidelines
1. **Full-Stack in Next.js:** Use Server Components for data fetching and Route Handlers (`app/api/*`) for backend operations and third-party API proxies.
2. **Client Components:** Isolate interactivity (`"use client"`) to component subtrees that require browser events, local state, or micro-animations.
3. **Styling & Design System:** Utilize Tailwind CSS v4 for rapid, consistent styling with clean CSS variables and modern typography.
4. **Data Persistence (Optional):** If required by the problem statement, connect directly to Supabase via `@supabase/supabase-js` or PostgreSQL via lightweight clients.
5. **No Overhead:** Avoid separate Node/Express servers, microservices, or complex containerization during hackathon prototyping.
