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
import { ArrowUpRight } from 'lucide-react';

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
    <div className="min-h-screen bg-[#f0f0f2] text-[#1a1a1e] font-sans selection:bg-[#111111] selection:text-white pb-40">
      {/* Top Header */}
      <Header mode={mode} onChangeMode={setMode} onResetDemo={handleResetDemo} />

      {/* Hero Showcase Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 text-center space-y-7">
        {/* Site of the Day Badge */}
        <div className="inline-flex items-center gap-2.5 text-xs font-mono text-[#555555]">
          <span className="font-semibold text-[#111111]">Site of the Day</span>
          <span className="bg-[#dedfe5] px-2.5 py-0.5 rounded-full text-[11px] font-bold text-[#111111]">
            Aug 23, 2026
          </span>
          <span className="text-[#666666]">Score 9.84 of 10</span>
        </div>

        {/* Hero Title */}
        <div className="space-y-2">
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-heading font-black tracking-tight uppercase leading-[0.9] text-[#111111]">
            SIGNAL FORGE
          </h1>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight uppercase leading-[0.95] text-[#444444]">
            CONTENT INTELLIGENCE ENGINE
          </h2>
        </div>

        {/* Creator Tags */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium pt-2">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#111111] text-white flex items-center justify-center font-bold text-[10px]">
              C
            </div>
            <span className="underline underline-offset-4 decoration-[#999999] hover:decoration-[#111111] cursor-pointer">
              Team Ctrl <strong className="text-[10px] uppercase font-mono font-bold bg-[#111111] text-white px-1.5 py-0.2 rounded ml-1">PRO</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#333333] text-white flex items-center justify-center font-bold text-[10px]">
              V
            </div>
            <span className="underline underline-offset-4 decoration-[#999999] hover:decoration-[#111111] cursor-pointer">
              Vinayak Sharma
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-[10px]">
              ⚡
            </div>
            <span className="underline underline-offset-4 decoration-[#999999] hover:decoration-[#111111] cursor-pointer">
              Swytchcode Kernel
            </span>
          </div>
        </div>

        {/* Hero Showcase Card */}
        <div className="max-w-4xl mx-auto mt-10 p-7 rounded-3xl bg-white border border-[#dedfe5] shadow-lg text-left space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#f0f1f5]">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-bold text-[#111111] uppercase tracking-wider">
                {mode === 'ps1' ? 'Live Market Trend Discovery' : 'Long-Form Brand Translation Studio'}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-mono">
              <span className="bg-[#f0f1f5] px-3 py-1 rounded-full text-[#444444] font-medium">
                Vector Grounding: 96%
              </span>
              <span className="bg-[#141416] text-white px-3 py-1 rounded-full font-bold">
                Kernel Speed: 142ms
              </span>
            </div>
          </div>

          <p className="text-sm text-[#444444] leading-relaxed font-normal">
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
                  trends={trends}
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
              />
            </div>

            <div className="lg:col-span-7">
              <RepurposedStudioOutput pkg={repurposedPackage} />
            </div>
          </div>
        )}
      </main>

      {/* Floating Capsule Dock */}
      <div className="fixed bottom-8 inset-x-0 flex justify-center z-50 pointer-events-none px-4">
        <div className="floating-dock pointer-events-auto px-5 py-3 flex items-center gap-4 text-xs shadow-2xl">
          <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center font-heading font-black text-xs">
            W.
          </div>

          <div className="hidden sm:flex items-center gap-4 font-semibold text-[#aaaaaa]">
            <button
              onClick={() => setMode('ps1')}
              className={`hover:text-white transition-colors ${
                mode === 'ps1' ? 'text-white font-bold' : ''
              }`}
            >
              Live Intelligence
            </button>
            <span>•</span>
            <button
              onClick={() => setMode('ps2')}
              className={`hover:text-white transition-colors ${
                mode === 'ps2' ? 'text-white font-bold' : ''
              }`}
            >
              Repurposing Studio
            </button>
            <span>•</span>
            <button
              onClick={() => {
                if (trends.length > 0) handleSelectTrend(trends[0]);
              }}
              className="hover:text-white transition-colors"
            >
              Fact Vault
            </button>
          </div>

          <button
            onClick={() => setMode(mode === 'ps1' ? 'ps2' : 'ps1')}
            className="px-4 py-1.5 rounded-full bg-white text-black font-bold text-xs hover:bg-[#e0e0e0] transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <span>{mode === 'ps1' ? 'Open Studio' : 'Open Intelligence'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
