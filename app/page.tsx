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
        // Auto-select first trend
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
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-slate-950">
      {/* Top Bar Navigation */}
      <Header onResetDemo={handleResetDemo} />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Banner Announcement */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 shadow-xl flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Live Prototype
              </span>
              <h2 className="font-semibold text-sm text-slate-200">
                Signal Forge · Trial 1 RAG Content Automation Engine
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Every external call (Reddit trends &rarr; Pinecone RAG &rarr; OpenAI generation &rarr; Google Calendar daily post) routes server-side through Swytchcode.
            </p>
          </div>

          <button
            onClick={() => {
              setIsLoadingTrends(true);
              loadTrends();
            }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-medium transition-colors"
          >
            Refresh Signals
          </button>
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
