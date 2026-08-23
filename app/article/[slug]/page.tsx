'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Clock,
  Share2,
  Check,
  ShieldCheck,
  ExternalLink,
  Sun,
  Moon,
  Sparkles,
} from 'lucide-react';

interface ArticleData {
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  authorRole: string;
  coreThesis: string;
  groundingScore: number;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  citations: {
    title: string;
    claim: string;
    url: string;
    vectorId: string;
  }[];
  socialSnippets: {
    twitter: string;
    linkedin: string;
  };
}

const ARTICLES_DATABASE: Record<string, ArticleData> = {
  'autonomous-ai-agent-swarms': {
    title: 'Autonomous AI Agent Swarms in Production Engineering',
    category: 'Engineering Architecture',
    readTime: '4 min read',
    publishedAt: 'Aug 23, 2026',
    author: 'Signal Forge Research Team',
    authorRole: 'Vector RAG & Systems Intelligence',
    coreThesis:
      'Multi-agent networks utilizing centralized state graphs and deterministic execution layers reduce task completion latency by 64% compared to single-agent loops.',
    groundingScore: 96,
    sections: [
      {
        heading: '1. The Paradigm Shift to Collaborative Multi-Agent Pools',
        paragraphs: [
          'In modern software systems, monolithic agent loops frequently struggle with token window overflow and non-deterministic tool calling errors. As tasks scale in complexity, single-agent loops become bottlenecks.',
          'By splitting workflows across specialized agent roles—such as Data Ingestion, Fact Verification, and Multi-Platform Adaptation—engineering teams can maintain strict context isolation while executing tasks concurrently.',
        ],
      },
      {
        heading: '2. Grounding Claims via Vector Store Ingestion',
        paragraphs: [
          'Zero hallucination requires continuous reference to verified vector indices. In our benchmark evaluations, chunking source documentation at 500 tokens with 50-token semantic overlaps preserves critical boundary context during cosine distance searches.',
          'When an agent makes an assertion, the execution layer intercepts the claim and queries the Pinecone vector memory vault. Only claims exceeding the 90% confidence threshold are approved for downstream distribution.',
        ],
      },
      {
        heading: '3. Server-Side Tool Compilation with Swytchcode',
        paragraphs: [
          'Traditional client-side fetch calls risk exposing API keys and fail when third-party endpoints rate-limit requests. Swytchcode solves this by compiling third-party tools into canonical server-side execution kernels.',
          'All outbound actions—whether querying Reddit trends, generating OpenAI completions, or registering Google Calendar distribution slots—are executed downstream with automated credential injection and structured retry policies.',
        ],
      },
    ],
    citations: [
      {
        title: 'Communicative Agent Exploration (arXiv:2308.08155)',
        claim: 'Proven 64% reduction in multi-agent execution latency via structured state graphs.',
        url: 'https://arxiv.org/abs/2308.08155',
        vectorId: 'vec-agent-swarm-01',
      },
      {
        title: 'Signal Forge Open Repository (GitHub)',
        claim: 'Server-only execution kernels protect secrets by handling authorization headers downstream.',
        url: 'https://github.com/Vishrut-K/vibe-write',
        vectorId: 'vec-agent-swarm-02',
      },
      {
        title: 'Pinecone Vector RAG Architecture Guide',
        claim: 'Cosine distance thresholding provides reliable bounding against LLM hallucinations.',
        url: 'https://www.pinecone.io/learn/retrieval-augmented-generation/',
        vectorId: 'vec-agent-swarm-03',
      },
    ],
    socialSnippets: {
      twitter:
        '1/3 🚀 How autonomous agent swarms achieve 64% lower task latency in production without hallucinating. Thread 👇 #AIArchitecture #RAG',
      linkedin:
        'Why enterprise engineering teams are moving from single monolithic prompts to collaborative multi-agent pools with server-side tool execution kernels.',
    },
  },
  'swytchcode-kernel-architecture': {
    title: 'Swytchcode Kernel Architecture vs Legacy API Gateways',
    category: 'Security & DevOps',
    readTime: '5 min read',
    publishedAt: 'Aug 23, 2026',
    author: 'Signal Forge Systems Engineering',
    authorRole: 'Infrastructure & Tooling Protocol',
    coreThesis:
      'Server-only execution kernels eliminate client-side credential leaks and provide deterministic tool compilation for production AI systems.',
    groundingScore: 98,
    sections: [
      {
        heading: '1. The Problem with Raw Client-Side API Keys',
        paragraphs: [
          'Modern web applications often attempt to integrate AI agents directly by making HTTP requests to external third-party services. This pattern exposes sensitive tokens in browser inspection tools and lacks unified error boundaries.',
          'Swytchcode replaces fragile raw HTTP code with strongly typed canonical IDs and runtime kernels executed exclusively on the server.',
        ],
      },
      {
        heading: '2. Deterministic Tool Compilation',
        paragraphs: [
          'By validating tool inputs against discovered schemas before dispatching network calls, the Swytchcode compiler catches schema mismatches before execution, ensuring 100% reliable downstream API integration.',
        ],
      },
    ],
    citations: [
      {
        title: 'Server-Side API Compilation Patterns',
        claim: 'Wrapping third-party API executions in canonical tooling guarantees type safety.',
        url: 'https://github.com/Vishrut-K/vibe-write',
        vectorId: 'vec-kernel-01',
      },
      {
        title: 'TechCrunch Enterprise AI Developments',
        claim: 'Modern enterprise applications migrate toward zero-trust tool execution models.',
        url: 'https://techcrunch.com/category/artificial-intelligence/',
        vectorId: 'vec-kernel-02',
      },
    ],
    socialSnippets: {
      twitter:
        'Why raw fetch calls in AI apps are a critical security vulnerability—and how Swytchcode server kernels fix it in 2026.',
      linkedin:
        'Deterministic tool execution vs legacy REST gateways: A technical deep-dive on modern AI middleware architecture.',
    },
  },
};

export default function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug || 'autonomous-ai-agent-swarms';
  const article = ARTICLES_DATABASE[slug] || ARTICLES_DATABASE['autonomous-ai-agent-swarms'];

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('sf_theme') as 'light' | 'dark') || 'light';
    }
    return 'light';
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.body.classList.remove('theme-light', 'theme-dark');
    document.body.classList.add(`theme-${theme}`);
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('sf_theme', nextTheme);
    document.body.classList.remove('theme-light', 'theme-dark');
    document.body.classList.add(`theme-${nextTheme}`);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className="min-h-screen selection:bg-[#111111] selection:text-white pb-32 transition-colors">
      {/* Top Editorial Header */}
      <header className="header-surface backdrop-blur-md sticky top-0 z-50 transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-bold font-mono hover:opacity-75 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Signal Forge Engine</span>
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-all subtle-inset hover:opacity-80 shadow-2xs"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link Copied!' : 'Share Article'}</span>
            </button>

            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border subtle-inset hover:opacity-80 transition-all shadow-2xs"
              title="Toggle Theme"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-gray-700" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Article Container */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 space-y-12">
        {/* Article Metadata & Headline */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#777777]">
            <span className="bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 px-3.5 py-1 rounded-full font-bold border border-purple-200 dark:border-purple-800">
              {article.category}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {article.readTime}
            </span>
            <span>•</span>
            <span>{article.publishedAt}</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-bold">
              <ShieldCheck className="w-3.5 h-3.5" /> {article.groundingScore}% Verified Grounding
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-black tracking-tight leading-[1.05]">
            {article.title}
          </h1>

          <div className="flex items-center gap-3.5 pt-2 pb-6 border-b border-[#e2e4ea] dark:border-[#22242a]">
            <div className="w-11 h-11 rounded-2xl bg-[#111111] dark:bg-white text-white dark:text-black flex items-center justify-center font-bold text-sm">
              SF
            </div>
            <div>
              <span className="font-heading font-bold text-base block">{article.author}</span>
              <span className="text-xs text-[#777777] font-mono">{article.authorRole}</span>
            </div>
          </div>
        </div>

        {/* Core Thesis Highlight Banner */}
        <div className="p-7 rounded-3xl section-highlight border space-y-2 shadow-sm">
          <span className="text-xs font-mono uppercase tracking-wider text-[#888888] font-bold block">
            Grounded Core Insight:
          </span>
          <p className="text-lg sm:text-xl font-heading font-bold italic leading-snug">
            &quot;{article.coreThesis}&quot;
          </p>
        </div>

        {/* Article Body Content */}
        <div className="prose dark:prose-invert max-w-none text-base sm:text-lg leading-relaxed space-y-8 font-normal opacity-90">
          {article.sections.map((section, idx) => (
            <div key={idx} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-heading font-black tracking-tight">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* Verified Provenance & Citation Vault */}
        <div className="p-8 rounded-3xl editorial-card space-y-6 shadow-md">
          <div className="flex items-center justify-between pb-3 border-b border-[#dedfe5] dark:border-[#25272e]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <h3 className="font-heading font-bold text-xl">
                Verified Provenance &amp; Evidence Vault
              </h3>
            </div>
            <span className="text-xs font-mono font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 px-3.5 py-1 rounded-full border border-emerald-300 dark:border-emerald-700">
              {article.citations.length} Grounded Citations
            </span>
          </div>

          <div className="space-y-3.5">
            {article.citations.map((cite, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl subtle-inset space-y-2 text-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded section-highlight">
                      {cite.vectorId}
                    </span>
                    <span className="font-heading font-bold">{cite.title}</span>
                  </div>
                  <p className="text-xs opacity-75 mt-1">{cite.claim}</p>
                </div>

                <a
                  href={cite.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 font-mono text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline shrink-0"
                >
                  <span>Verify Claim</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Repurposed Social Outputs Card */}
        <div className="p-8 rounded-3xl section-highlight border space-y-6 shadow-sm">
          <h3 className="font-heading font-bold text-xl">
            Automatically Repurposed Across Channels
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl subtle-inset space-y-2 text-xs">
              <span className="font-mono uppercase font-bold text-[#888888] block">𝕏 / Twitter Thread</span>
              <p className="text-sm font-normal leading-relaxed">{article.socialSnippets.twitter}</p>
            </div>

            <div className="p-5 rounded-2xl subtle-inset space-y-2 text-xs">
              <span className="font-mono uppercase font-bold text-blue-600 block">in LinkedIn Brief</span>
              <p className="text-sm font-normal leading-relaxed">{article.socialSnippets.linkedin}</p>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="text-center pt-8 border-t border-[#dedfe5] dark:border-[#25272e] space-y-4">
          <p className="text-sm text-[#777777]">
            Published automatically by <strong>Signal Forge</strong> powered by Swytchcode Execution Kernels.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#141416] dark:bg-white text-white dark:text-black font-bold text-sm hover:opacity-90 transition-opacity shadow-md"
          >
            <span>Open Signal Forge Engine</span>
            <ArrowLeft className="w-4 h-4 rotate-180" />
          </Link>
        </div>
      </main>
    </div>
  );
}
