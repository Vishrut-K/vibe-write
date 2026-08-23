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

export default function Home() {
  const [mode, setMode] = useState<'ps1' | 'ps2'>('ps1');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('sf_theme') as 'light' | 'dark') || 'light';
    }
    return 'light';
  });

  const [searchQuery, setSearchQuery] = useState<string>('');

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

  const handleSelectTrend = useCallback(async (trend: TrendItem) => {
    setSelectedTrend(trend);
    setContentPackage(null);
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
      }
    } catch (err) {
      console.error('Failed to load RAG evidence:', err);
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
        }
      } catch (err) {
        console.error('Failed to fetch initial trends:', err);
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
    const matches = trends.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.snippet.toLowerCase().includes(q) ||
        t.source.toLowerCase().includes(q)
    );
    return matches;
  }, [trends, searchQuery]);

  const handleGenerateContent = async () => {
    if (!selectedTrend) return;
    setIsGeneratingContent(true);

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
      }
    } catch (err) {
      console.error('Failed to generate content:', err);
    } finally {
      setIsGeneratingContent(false);
    }
  };

  const handleScheduleDispatch = async (channel: 'twitter' | 'linkedin' | 'telegram') => {
    if (!contentPackage || !selectedTrend) return;
    setIsScheduling(true);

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
      }
    } catch (err) {
      console.error('Failed to schedule dispatch:', err);
    } finally {
      setIsScheduling(false);
    }
  };

  const handleRepurposePS2 = async (text: string, title: string, voice: BrandVoice) => {
    setIsTranslatingPS2(true);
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
      }
    } catch (err) {
      console.error('Failed to repurpose PS2:', err);
    } finally {
      setIsTranslatingPS2(false);
    }
  };

  const handleResetDemo = () => {
    setContentPackage(null);
    setDispatches([]);
    setRepurposedPackage(null);
    setSearchQuery('');
    if (trends.length > 0) {
      handleSelectTrend(trends[0]);
    }
  };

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
                />

                <ContentRepurposer
                  pkg={contentPackage}
                  onSchedule={handleScheduleDispatch}
                  isScheduling={isScheduling}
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
