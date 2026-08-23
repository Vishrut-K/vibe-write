'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Header } from '@/components/header';
import { TrendRadar } from '@/components/trend-radar';
import { ProvenanceInspector } from '@/components/provenance-inspector';
import { ContentRepurposer } from '@/components/content-repurposer';
import { SchedulerTimeline } from '@/components/scheduler-timeline';
import { BrandSourceInput } from '@/components/brand-source-input';
import { RepurposedStudioOutput } from '@/components/repurposed-studio-output';
import {
  TrendItem,
  RAGEvidenceChunk,
  ContentRepurposePackage,
  ScheduledDispatch,
} from '@/lib/types/signal-forge';
import { BrandVoice, RepurposedOutputPackage } from '@/lib/types/brand-repurposer';
import { AlertCircle, RefreshCw, X } from 'lucide-react';

interface AppError {
  message: string;
  category?: 'network' | 'auth' | 'rate_limit' | 'validation' | 'internal';
  retryable?: boolean;
  action?: () => void;
}

export default function Home() {
  const [mode, setMode] = useState<'ps1' | 'ps2'>('ps1');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('sf_theme') as 'light' | 'dark') || 'light';
    }
    return 'light';
  });

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [appError, setAppError] = useState<AppError | null>(null);

  // PS1 State
  const [trends, setTrends] = useState<TrendItem[]>([]);
  const [selectedTrend, setSelectedTrend] = useState<TrendItem | null>(null);
  const [evidence, setEvidence] = useState<RAGEvidenceChunk[]>([]);
  const [contentPackage, setContentPackage] = useState<ContentRepurposePackage | null>(null);
  const [dispatches, setDispatches] = useState<ScheduledDispatch[]>([]);

  const [isLoadingTrends, setIsLoadingTrends] = useState<boolean>(true);
  const [isLoadingRAG, setIsLoadingRAG] = useState<boolean>(false);
  const [isGeneratingContent, setIsGeneratingContent] = useState<boolean>(false);
  const [isScheduling, setIsScheduling] = useState<boolean>(false);

  // PS2 State
  const [repurposedPackage, setRepurposedPackage] = useState<RepurposedOutputPackage | null>(null);
  const [isTranslatingPS2, setIsTranslatingPS2] = useState<boolean>(false);

  // Sync theme class on body
  useEffect(() => {
    document.body.classList.remove('theme-light', 'theme-dark');
    document.body.classList.add(`theme-${theme}`);
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('sf_theme', nextTheme);
  };

  // Bug 8 Fix: Clear both evidence and contentPackage immediately to prevent stale citations
  const handleSelectTrend = useCallback(async (trend: TrendItem) => {
    setSelectedTrend(trend);
    setEvidence([]);
    setContentPackage(null);
    setAppError(null);
    setIsLoadingRAG(true);

    try {
      const res = await fetch('/api/rag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trendId: trend.id }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.evidence)) {
        setEvidence(data.evidence);
      } else {
        throw new Error(data.error || 'Failed to retrieve RAG vector context from Pinecone');
      }
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Network error loading vector provenance.';
      console.error('Failed to load RAG evidence:', err);
      setAppError({
        message: `RAG Retrieval Error: ${errorMsg}`,
        category: 'network',
        retryable: true,
        action: () => handleSelectTrend(trend),
      });
    } finally {
      setIsLoadingRAG(false);
    }
  }, []);

  // Initial mount load
  useEffect(() => {
    let ignore = false;
    async function fetchInitialTrends() {
      try {
        const res = await fetch('/api/trends');
        const data = await res.json();
        if (!ignore && data.success && Array.isArray(data.trends)) {
          setTrends(data.trends);
          if (data.trends.length > 0) {
            handleSelectTrend(data.trends[0]);
          }
        } else if (!ignore) {
          throw new Error(data.error || 'Failed to fetch live trends.');
        }
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : 'Network connection failed.';
        console.error('Failed to fetch initial trends:', err);
        if (!ignore) {
          setAppError({
            message: `Trend Discovery Error: ${errorMsg}`,
            category: 'network',
            retryable: true,
            action: fetchInitialTrends,
          });
        }
      } finally {
        if (!ignore) setIsLoadingTrends(false);
      }
    }
    fetchInitialTrends();
    return () => {
      ignore = true;
    };
  }, [handleSelectTrend]);

  // Live filter for trends based on search query
  const filteredTrends = useMemo(() => {
    if (!searchQuery.trim()) return trends;
    const q = searchQuery.toLowerCase();
    return trends.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.snippet.toLowerCase().includes(q) ||
        t.source.toLowerCase().includes(q)
    );
  }, [trends, searchQuery]);

  // Content Generation with Error Handling
  const handleGenerateContent = async () => {
    if (!selectedTrend) return;
    setIsGeneratingContent(true);
    setAppError(null);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          trendId: selectedTrend.id,
          trendTitle: selectedTrend.title,
        }),
      });
      const data = await res.json();
      if (data.success && data.contentPackage) {
        setContentPackage(data.contentPackage);
      } else {
        throw new Error(data.error || 'Swytchcode synthesis execution timed out.');
      }
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to generate content package.';
      console.error('Failed to generate content:', err);
      setAppError({
        message: `Content Synthesis Error: ${errorMsg}`,
        category: 'retryable' as 'network',
        retryable: true,
        action: handleGenerateContent,
      });
    } finally {
      setIsGeneratingContent(false);
    }
  };

  // Bug 7 Fix: Deduplicate dispatches by contentId + channel
  const handleScheduleDispatch = async (channel: 'twitter' | 'linkedin' | 'telegram') => {
    if (!contentPackage || !selectedTrend) return;

    // Check if already scheduled for this channel
    const alreadyScheduled = dispatches.some(
      (d) => d.contentId === contentPackage.id && d.channel === channel
    );
    if (alreadyScheduled) {
      return;
    }

    setIsScheduling(true);
    setAppError(null);

    try {
      const res = await fetch('/api/schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contentId: contentPackage.id,
          trendTitle: selectedTrend.title,
          channel,
          scheduledTime: '09:00 AM IST (Daily Fixed Slot)',
        }),
      });
      const data = await res.json();
      if (data.success && data.dispatch) {
        setDispatches((prev) => [data.dispatch, ...prev]);
      } else {
        throw new Error(data.error || 'Google Calendar dispatch registration failed.');
      }
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Scheduling dispatch failed.';
      console.error('Failed to schedule dispatch:', err);
      setAppError({
        message: `Calendar Dispatch Error: ${errorMsg}`,
        category: 'network',
        retryable: true,
        action: () => handleScheduleDispatch(channel),
      });
    } finally {
      setIsScheduling(false);
    }
  };

  // PS2 Repurpose Translation with Error Handling
  const handleRepurposePS2 = async (text: string, title: string, voice: BrandVoice) => {
    setIsTranslatingPS2(true);
    setAppError(null);

    try {
      const res = await fetch('/api/repurpose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourceText: text,
          sourceTitle: title,
          brandVoice: voice,
        }),
      });
      const data = await res.json();
      if (data.success && data.repurposedPackage) {
        setRepurposedPackage(data.repurposedPackage);
      } else {
        throw new Error(data.error || 'Brand translation kernel failed to complete.');
      }
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Brand translation failed.';
      console.error('Failed to repurpose PS2:', err);
      setAppError({
        message: `Brand Repurposing Error: ${errorMsg}`,
        category: 'retryable' as 'network',
        retryable: true,
        action: () => handleRepurposePS2(text, title, voice),
      });
    } finally {
      setIsTranslatingPS2(false);
    }
  };

  const handleResetDemo = () => {
    setContentPackage(null);
    setDispatches([]);
    setRepurposedPackage(null);
    setSearchQuery('');
    setAppError(null);
    if (trends.length > 0) {
      handleSelectTrend(trends[0]);
    }
  };

  // Calculate channels currently scheduled for active contentPackage
  const scheduledChannelsForActivePkg = useMemo(() => {
    if (!contentPackage) return [];
    return dispatches
      .filter((d) => d.contentId === contentPackage.id)
      .map((d) => d.channel);
  }, [dispatches, contentPackage]);

  return (
    <div className="min-h-screen selection:bg-[#111111] selection:text-white pb-24">
      {/* Top Header */}
      <Header
        mode={mode}
        onChangeMode={setMode}
        theme={theme}
        onToggleTheme={toggleTheme}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onResetDemo={handleResetDemo}
      />

      {/* High-Visibility Error Banner (Bug 4 Fix) */}
      {appError && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 animate-fadeIn">
          <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-900 dark:text-red-200 flex flex-wrap items-center justify-between gap-3 text-xs shadow-sm">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
              <div>
                <span className="font-bold mr-1.5">{appError.message}</span>
                {appError.category && (
                  <span className="font-mono bg-red-100 dark:bg-red-900/60 px-2 py-0.5 rounded text-[10px] uppercase font-bold text-red-700 dark:text-red-300">
                    Category: {appError.category}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {appError.retryable && appError.action && (
                <button
                  onClick={() => {
                    const act = appError.action;
                    setAppError(null);
                    if (act) act();
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retry Action</span>
                </button>
              )}
              <button
                onClick={() => setAppError(null)}
                className="p-1.5 hover:bg-red-200 dark:hover:bg-red-900/40 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 text-center space-y-8">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2.5 text-xs font-mono opacity-80">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-semibold">Autonomous Content Engine</span>
          <span>•</span>
          <span className="subtle-inset px-3 py-0.5 rounded-full text-[11px] font-bold">
            Operational
          </span>
          <span>•</span>
          <span>Kernel Speed: 142ms</span>
        </div>

        {/* Hero Title */}
        <div className="space-y-3">
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-heading font-black tracking-tight uppercase leading-[0.9]">
            SIGNAL FORGE
          </h1>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight uppercase leading-[0.95] opacity-60">
            CONTENT INTELLIGENCE ENGINE
          </h2>
        </div>

        {/* Hero Showcase Card */}
        <div className="max-w-4xl mx-auto mt-10 p-8 rounded-3xl editorial-card text-left space-y-4 shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#f0f1f5] dark:border-[#1f2127]">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider">
                {mode === 'ps1' ? 'Live Market Trend Discovery' : 'Long-Form Brand Translation Studio'}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-mono">
              <span className="subtle-inset px-3.5 py-1 rounded-full font-medium">
                Vector Grounding: 96%
              </span>
              <span className="bg-[#141416] dark:bg-white text-white dark:text-black px-3.5 py-1 rounded-full font-bold">
                Kernel Speed: 142ms
              </span>
            </div>
          </div>

          <p className="text-base opacity-80 leading-relaxed font-normal">
            {mode === 'ps1'
              ? 'An autonomous trend intelligence and content distribution system. Discovers live market signals, verifies citations against Pinecone vector memory, synthesizes multi-platform social assets, and registers fixed daily distribution slots via Swytchcode.'
              : 'A brand-focused content translation engine. Ingests long-form whitepapers, technical documentation, or video transcripts and adapts them into high-performing YouTube Shorts scripts, Twitter threads, Instagram captions, and technical briefings while preserving brand voice.'}
          </p>
        </div>
      </section>

      {/* Main Interactive Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {mode === 'ps1' ? (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
              {/* Left Column: Live Signals */}
              <div className="lg:col-span-5">
                <TrendRadar
                  trends={filteredTrends}
                  selectedTrendId={selectedTrend?.id || null}
                  onSelectTrend={handleSelectTrend}
                  isLoading={isLoadingTrends}
                />
              </div>

              {/* Right Column: Memory Vault & Multi-Platform Publisher */}
              <div className="lg:col-span-7 space-y-12">
                <ProvenanceInspector
                  evidence={evidence}
                  trendTitle={selectedTrend?.title || null}
                  isLoading={isLoadingRAG}
                  onGenerateContent={handleGenerateContent}
                  isGenerating={isGeneratingContent}
                  groundingScore={contentPackage?.groundingScore || 96}
                />

                <ContentRepurposer
                  pkg={contentPackage}
                  onSchedule={handleScheduleDispatch}
                  isScheduling={isScheduling}
                  scheduledChannels={scheduledChannelsForActivePkg}
                />
              </div>
            </div>

            {/* Bottom Section: Automated Dispatch Queue */}
            <SchedulerTimeline dispatches={dispatches} />
          </>
        ) : (
          /* PS2 Mode: Repurposing Studio Workspace */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
            <div className="lg:col-span-5">
              <BrandSourceInput
                onRepurpose={handleRepurposePS2}
                isTranslating={isTranslatingPS2}
                searchQuery={searchQuery}
              />
            </div>

            <div className="lg:col-span-7">
              <RepurposedStudioOutput pkg={repurposedPackage} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
