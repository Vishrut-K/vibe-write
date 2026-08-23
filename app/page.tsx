'use client';

import { useState, useEffect, useCallback } from 'react';
import { Header } from '@/components/header';
import { TrendRadar } from '@/components/trend-radar';
import { ProvenanceInspector } from '@/components/provenance-inspector';
import { ContentRepurposer } from '@/components/content-repurposer';
import { SchedulerTimeline } from '@/components/scheduler-timeline';
import {
  TrendItem,
  RAGEvidenceChunk,
  ContentRepurposePackage,
  ScheduledDispatch,
} from '@/lib/types/signal-forge';
import { HelpCircle, PlayCircle, Sparkles } from 'lucide-react';

export default function Home() {
  const [trends, setTrends] = useState<TrendItem[]>([]);
  const [selectedTrend, setSelectedTrend] = useState<TrendItem | null>(null);
  const [evidence, setEvidence] = useState<RAGEvidenceChunk[]>([]);
  const [contentPackage, setContentPackage] = useState<ContentRepurposePackage | null>(null);
  const [dispatches, setDispatches] = useState<ScheduledDispatch[]>([]);

  const [isLoadingTrends, setIsLoadingTrends] = useState<boolean>(true);
  const [isLoadingRAG, setIsLoadingRAG] = useState<boolean>(false);
  const [isGeneratingContent, setIsGeneratingContent] = useState<boolean>(false);
  const [isScheduling, setIsScheduling] = useState<boolean>(false);
  const [showGuide, setShowGuide] = useState<boolean>(true);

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

  // Load trends on initial mount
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

  const handleResetDemo = () => {
    setContentPackage(null);
    setDispatches([]);
    if (trends.length > 0) {
      handleSelectTrend(trends[0]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-slate-950 bg-grid-pattern relative">
      {/* Top Bar Navigation */}
      <Header onResetDemo={handleResetDemo} />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 relative z-10">
        {/* Impeccable Quick-Start Interactive Banner */}
        {showGuide && (
          <div className="p-5 rounded-2xl bg-gradient-to-r from-orange-950/40 via-slate-900 to-slate-950 border border-orange-500/30 shadow-2xl relative overflow-hidden">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-orange-500 text-slate-950 font-bold shadow-lg shadow-orange-500/20">
                  <PlayCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-base text-slate-100 tracking-tight">Interactive Workflow Guide</h2>
                  <p className="text-xs text-slate-300">How Signal Forge grounds AI automation in 4 simple steps</p>
                </div>
              </div>
              <button
                onClick={() => setShowGuide(false)}
                className="text-xs text-slate-400 hover:text-slate-200 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800"
              >
                Dismiss Guide
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-orange-400">
                  <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-[11px] font-mono">1</span>
                  <span>1. Pick a Signal</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Select any viral topic on the left (scanned from Reddit &amp; Google via Swytchcode).
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-emerald-400">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[11px] font-mono">2</span>
                  <span>2. Inspect Memory</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Verify research evidence retrieved from Pinecone vector storage with 96% Grounding.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-amber-400">
                  <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-[11px] font-mono">3</span>
                  <span>3. Studio Previews</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Generate Twitter threads, LinkedIn briefs, and Short Video Scripts automatically.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-cyan-400">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-[11px] font-mono">4</span>
                  <span>4. Auto-Schedule</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Click &quot;Schedule Post&quot; to set fixed 09:00 AM daily dispatches via Google Calendar.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Top Status Bar */}
        <div className="p-4 rounded-2xl impeccable-glass shadow-xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-orange-400 animate-pulse" />
            <span className="text-xs font-medium text-slate-300">
              Selected Signal Target: <strong className="text-slate-100 font-semibold">{selectedTrend?.title || 'Loading...'}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => setShowGuide(!showGuide)}
              className="flex items-center gap-1 text-slate-400 hover:text-slate-200 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showGuide ? 'Hide Guide' : 'Show Guide'}</span>
            </button>
            <button
              onClick={() => {
                setIsLoadingTrends(true);
                loadTrends();
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 font-semibold border border-orange-500/20 transition-colors"
            >
              Refresh Live Signals
            </button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Column Left: Discovery Radar */}
          <div className="lg:col-span-5">
            <TrendRadar
              trends={trends}
              selectedTrendId={selectedTrend?.id || null}
              onSelectTrend={handleSelectTrend}
              isLoading={isLoadingTrends}
            />
          </div>

          {/* Column Right: RAG Provenance & Multi-Format Generation */}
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

        {/* Bottom Section: Fixed-Time Daily Scheduler Audit Log */}
        <SchedulerTimeline dispatches={dispatches} />
      </main>
    </div>
  );
}
