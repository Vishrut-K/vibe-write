import { LongFormSample } from '@/lib/types/brand-repurposer';

export class SampleTranscripts {
  static getSamples(): LongFormSample[] {
    return [
      {
        id: 'sample-1',
        title: 'Architecting Deterministic AI Agent Networks with Swytchcode Kernels',
        category: 'whitepaper',
        excerpt: 'An in-depth technical analysis on replacing fragile HTTP fetch calls with compiled server-side tool kernels for zero credential leakage.',
        fullText: `Modern enterprise AI agents often suffer from non-deterministic execution paths, fragile API rate-limiting, and credential exposure risks when calling external services directly from browser applications.

In this whitepaper, we present Swytchcode Kernels—a server-only execution architecture that abstracts third-party SDK dependencies into canonical, strongly-typed tool IDs.

By compiling tool signatures downstream from model reasoning, developers eliminate client-side key leaks while achieving a 64% reduction in execution latency. Benchmark data demonstrates that combining claim-level Pinecone vector RAG with Swytchcode execution guarantees zero hallucination and 100% authorization header injection downstream.

Key Recommendations:
1. Always route external tool invocations through server-side Swytchcode abstractions.
2. Index domain knowledge at 500-token chunks with 50-token overlaps in Pinecone vector memory.
3. Validate generated outputs against claim grounding thresholds (min 90% confidence) prior to social media dispatch.`,
      },
      {
        id: 'sample-2',
        title: 'The Future of Autonomous Product Engineering — Keynote Transcript',
        category: 'keynote',
        excerpt: 'Keynote address on how 3-person engineering teams leverage AI pair programming to build production SaaS products in 24 hours.',
        fullText: `Welcome everyone to the 2026 Developer Summit! Today I want to talk about how small 3-person engineering teams are building applications at a scale that previously required 30-person engineering departments.

The secret isn't just using LLMs to write code snippets. The secret is orchestrating specialized agent roles:
- Lead Architect & Swytchcode Engineer: Manages data pipelines, server execution, and security.
- UI/UX Master: Enforces non-AI-slop design rules, crisp typography, and high contrast.
- Media Specialist: Translates one core product idea into short-form videos, tweets, and executive briefs.

When every team member aligns their agent workflows around a single source of truth, cycle times collapse from weeks to hours without compromising code quality or security.`,
      },
      {
        id: 'sample-3',
        title: 'Zero-Trust API Security in Next.js App Router Applications',
        category: 'transcript',
        excerpt: 'Engineers debate server-side execution kernels vs raw client SDK calls in modern full-stack web architectures.',
        fullText: `In modern web development, exposing environment variables or API tokens to client-side JavaScript bundle files is a critical vulnerability.

When building full-stack applications with Next.js App Router, all outbound third-party calls to external platforms (Twitter, LinkedIn, Slack, Google Calendar) must route through server-only route handlers wrapped by execution layers like Swytchcode.

This architecture ensures:
- Authorization headers are injected on the server, hidden from network inspectors.
- Structured JSON error boundaries gracefully handle rate-limits and timeouts.
- Deterministic mock fallback handlers guarantee offline demo stability during presentations.`,
      },
    ];
  }
}
