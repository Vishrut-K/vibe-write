'use client';

import { useState, useEffect, useCallback } from 'react';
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
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Home() {
  const [mode, setMode] = useState<'ps1' | 'ps2'>('ps1');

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

  const loadTrends = useCallback(async () => {
    try {
      const res = await fetch('/api/trends');
      const data = await res.json();
      if (data.success && Array.isArray(data.trends)) {
        setTrends(data.trends);
        if (data.trends.length > 0) {
          handleSelectTrend(data.trends[0]);
        }
      }
    } catch (err) {
      console.error('Failed to load trends:', err);
    } finally {
      setIsLoadingTrends(false);
    }
  }, [handleSelectTrend]);

  // Initial mount load
  useEffect(() => {
    let isMounted = true;
    fetch('/api/trends')
      .then((res) => res.json())
      .then((data) => {
        if (!isMounted) return;
        if (data.success && Array.isArray(data.trends)) {
          setTrends(data.trends);
          if (data.trends.length > 0) {
            handleSelectTrend(data.trends[0]);
          }
        }
      })
      .catch((err) => console.error('Failed to fetch trends in effect:', err))
      .finally(() => {
        if (isMounted) setIsLoadingTrends(false);
      });

    return () => {
      isMounted = false;
    };
  }, [handleSelectTrend]);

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
    if (trends.length > 0) {
      handleSelectTrend(trends[0]);
    }
  };

  return (
    <div className="min-h-screen bg-[#08090a] text-[#8a8f98] font-sans selection:bg-[#5e6ad2] selection:text-white relative">
      {/* Navigation Header */}
      <Header mode={mode} onChangeMode={setMode} onResetDemo={handleResetDemo} />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 border-b border-[#22242a]">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141519] border border-[#22242a] text-xs font-mono text-[#5e6ad2]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {mode === 'ps1' ? 'Trial 1 · PS1 Trend Engine' : 'Trial 1 · PS2 Brand Repurposing Studio'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold text-[#f7f8f8] tracking-tight leading-tight">
            {mode === 'ps1'
              ? 'The content development system for teams and agents.'
              : 'Brand-focused content translation engine.'}
          </h1>

          <p className="text-sm text-[#8a8f98] leading-relaxed max-w-2xl">
            {mode === 'ps1'
              ? 'Purpose-built for modern content workflows. Grounded in real-time vector RAG memory, orchestrated with Swytchcode execution kernels.'
              : 'Translates one long-form whitepaper or transcript into distinct platform formats while enforcing brand style and voice.'}
          </p>
        </div>

        {/* Feature Grid Header */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-[#22242a] text-xs">
          {mode === 'ps1' ? (
            <>
              <div className="space-y-1">
                <span className="font-mono text-[#5e6ad2] font-semibold text-[11px] block">01 / Signals</span>
                <h3 className="font-medium text-[#f7f8f8]">Real-time Discovery</h3>
                <p className="text-[#626875] text-[11px]">Ingests live internet chatter via Swytchcode Reddit &amp; Google tools.</p>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-[#5e6ad2] font-semibold text-[11px] block">02 / RAG Memory</span>
                <h3 className="font-medium text-[#f7f8f8]">Fact-Checked Verification</h3>
                <p className="text-[#626875] text-[11px]">Queries Pinecone vector embeddings with 96% Grounding Score.</p>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-[#5e6ad2] font-semibold text-[11px] block">03 / Publisher</span>
                <h3 className="font-medium text-[#f7f8f8]">Multi-Format Synthesis</h3>
                <p className="text-[#626875] text-[11px]">Repurposes one grounded idea into threads, articles, and video scripts.</p>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-[#5e6ad2] font-semibold text-[11px] block">04 / Dispatch</span>
                <h3 className="font-medium text-[#f7f8f8]">Automated Daily Slot</h3>
                <p className="text-[#626875] text-[11px]">Registers fixed 09:00 AM daily dispatches via Google Calendar.</p>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-1">
                <span className="font-mono text-amber-400 font-semibold text-[11px] block">01 / Source Ingestion</span>
                <h3 className="font-medium text-[#f7f8f8]">Long-Form Input</h3>
                <p className="text-[#626875] text-[11px]">Accepts articles, transcripts, whitepapers, or 1-click sample documents.</p>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-amber-400 font-semibold text-[11px] block">02 / Brand Voice</span>
                <h3 className="font-medium text-[#f7f8f8]">Style Matching</h3>
                <p className="text-[#626875] text-[11px]">Matches target tone (Technical, Viral, Executive, Storyteller).</p>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-amber-400 font-semibold text-[11px] block">03 / Translation</span>
                <h3 className="font-medium text-[#f7f8f8]">Platform Formats</h3>
                <p className="text-[#626875] text-[11px]">Generates YouTube Shorts, Twitter threads, Instagram captions, &amp; blog snippets.</p>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-amber-400 font-semibold text-[11px] block">04 / Kernel Execution</span>
                <h3 className="font-medium text-[#f7f8f8]">Swytchcode Backend</h3>
                <p className="text-[#626875] text-[11px]">Routes LLM synthesis and dispatch server-side with zero secret leaks.</p>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Main Workspace Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {mode === 'ps1' ? (
          <>
            {/* Active Target Banner */}
            <div className="p-3.5 rounded-lg bg-[#101114] border border-[#22242a] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#5e6ad2]" />
                <span className="text-[#8a8f98]">Active Signal Target:</span>
                <strong className="text-[#f7f8f8] font-medium">{selectedTrend?.title || 'Loading...'}</strong>
              </div>

              <button
                onClick={() => {
                  setIsLoadingTrends(true);
                  loadTrends();
                }}
                className="flex items-center gap-1.5 px-3 py-1 rounded-md linear-btn-secondary text-xs"
              >
                <span>Refresh Signals</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Column Left: Signals */}
              <div className="lg:col-span-5">
                <TrendRadar
                  trends={trends}
                  selectedTrendId={selectedTrend?.id || null}
                  onSelectTrend={handleSelectTrend}
                  isLoading={isLoadingTrends}
                />
              </div>

              {/* Column Right: Memory & Publisher */}
              <div className="lg:col-span-7 space-y-8">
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
          /* PS2 Mode: Brand Translation Engine Workspace */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <BrandSourceInput
                onRepurpose={handleRepurposePS2}
                isTranslating={isTranslatingPS2}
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
