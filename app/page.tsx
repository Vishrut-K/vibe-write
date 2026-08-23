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
    <div className="min-h-screen bg-[#ebebeb] text-[#222222] font-sans selection:bg-[#111111] selection:text-white pb-32">
      {/* Awwwards Header */}
      <Header mode={mode} onChangeMode={setMode} onResetDemo={handleResetDemo} />

      {/* Awwwards Iconic Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 text-center space-y-6">
        {/* Site of the Day Badge */}
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#555555]">
          <span className="font-semibold text-[#111111]">Site of the Day</span>
          <span className="bg-[#dedede] px-2 py-0.5 rounded-full text-[11px] font-bold text-[#111111]">
            Aug 23, 2026
          </span>
          <span className="text-[#666666]">Score 9.84 of 10</span>
        </div>

        {/* Giant Hero Headline (Kononenko Architectural Bureau Style) */}
        <div className="space-y-1">
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-heading font-black tracking-tighter uppercase leading-[0.88] text-[#111111]">
            SIGNAL FORGE
          </h1>
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-heading font-black tracking-tighter uppercase leading-[0.9] text-[#444444]">
            CONTENT ENGINE
          </h2>
        </div>

        {/* Creator Tags */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium pt-2">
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
        <div className="max-w-4xl mx-auto mt-8 p-6 rounded-3xl bg-white border border-[#dedede] shadow-lg text-left space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#f0f0f0]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-bold text-[#111111]">
                {mode === 'ps1' ? 'TRIAL 1 · PS1 TREND DISCOVERY ENGINE' : 'TRIAL 1 · PS2 BRAND TRANSLATION STUDIO'}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="bg-[#f0f0f0] px-2.5 py-1 rounded-full text-[#555555]">
                Pinecone Vector RAG: 96%
              </span>
              <span className="bg-[#111111] text-white px-2.5 py-1 rounded-full font-bold">
                Swytchcode Speed: 142ms
              </span>
            </div>
          </div>

          <p className="text-sm text-[#444444] leading-relaxed">
            {mode === 'ps1'
              ? 'An autonomous trend intelligence and content development system. Grounded in real-time vector RAG memory with claim verification, repurposed into viral threads and short-form scripts, and dispatched on daily schedules.'
              : 'A brand-focused content translation engine. Takes one long-form whitepaper or transcript and adapts it into multiple distinct platform formats (Shorts script, Twitter thread, Instagram caption, blog snippet) while preserving brand voice.'}
          </p>
        </div>
      </section>

      {/* Main Interactive Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {mode === 'ps1' ? (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Signals Radar */}
              <div className="lg:col-span-5">
                <TrendRadar
                  trends={trends}
                  selectedTrendId={selectedTrend?.id || null}
                  onSelectTrend={handleSelectTrend}
                  isLoading={isLoadingTrends}
                />
              </div>

              {/* Right Column: Memory Vault & Multi-Format Publisher */}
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
          /* PS2 Mode: Brand Repurposing Studio */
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

      {/* Awwwards Iconic Floating Bottom Capsule Dock */}
      <div className="fixed bottom-6 inset-x-0 flex justify-center z-50 pointer-events-none px-4">
        <div className="floating-dock pointer-events-auto px-4 py-2.5 flex items-center gap-3 text-xs shadow-2xl">
          <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center font-heading font-black text-xs">
            W.
          </div>

          <div className="hidden sm:flex items-center gap-3 font-medium text-[#aaaaaa]">
            <button
              onClick={() => setMode('ps1')}
              className={`hover:text-white transition-colors ${
                mode === 'ps1' ? 'text-white font-bold' : ''
              }`}
            >
              Signals (PS1)
            </button>
            <span>/</span>
            <button
              onClick={() => setMode('ps2')}
              className={`hover:text-white transition-colors ${
                mode === 'ps2' ? 'text-white font-bold' : ''
              }`}
            >
              Studio (PS2)
            </button>
            <span>/</span>
            <button
              onClick={() => {
                if (trends.length > 0) handleSelectTrend(trends[0]);
              }}
              className="hover:text-white transition-colors"
            >
              RAG Vault
            </button>
          </div>

          <button
            onClick={() => setMode(mode === 'ps1' ? 'ps2' : 'ps1')}
            className="px-4 py-1.5 rounded-full bg-white text-black font-bold text-xs hover:bg-[#e0e0e0] transition-colors flex items-center gap-1 shadow-xs"
          >
            <span>{mode === 'ps1' ? 'Try PS2 Studio' : 'Try PS1 Radar'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
