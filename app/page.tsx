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
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('vw_theme') as 'dark' | 'light') || 'dark';
    }
    return 'dark';
  });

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

  // Sync theme class on document element
  useEffect(() => {
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('vw_theme', nextTheme);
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

  const handleResetDemo = () => {
    setContentPackage(null);
    setDispatches([]);
    if (trends.length > 0) {
      handleSelectTrend(trends[0]);
    }
  };

  const isDark = theme === 'dark';

  return (
    <div
      className={`min-h-screen font-sans selection:bg-orange-500 selection:text-slate-950 transition-colors duration-300 bg-app-canvas relative ${
        isDark ? 'dark text-slate-100' : 'light text-[#1c1917]'
      }`}
    >
      {/* Navigation Header */}
      <Header theme={theme} onToggleTheme={toggleTheme} onResetDemo={handleResetDemo} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 relative z-10">
        {/* Interactive Guide Banner */}
        {showGuide && (
          <div
            className={`p-5 rounded-2xl border shadow-2xl relative overflow-hidden transition-all ${
              isDark
                ? 'bg-gradient-to-r from-orange-950/40 via-[#0f1012] to-[#08090a] border-orange-500/30'
                : 'bg-gradient-to-r from-[#fdfbf7] via-[#f7f4ed] to-[#f5f0e6] border-[#c85a32]/30 shadow-md'
            }`}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-2.5">
                <div
                  className={`p-2 rounded-xl font-bold shadow-lg ${
                    isDark
                      ? 'bg-orange-500 text-slate-950 shadow-orange-500/20'
                      : 'bg-[#c85a32] text-[#f5f0e6] shadow-[#c85a32]/20'
                  }`}
                >
                  <PlayCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-base text-heading tracking-tight">
                    Interactive Workflow Guide
                  </h2>
                  <p className="text-xs text-body">
                    How Signal Forge grounds AI automation in 4 simple steps
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowGuide(false)}
                className={`text-xs px-3 py-1 rounded-lg border transition-colors ${
                  isDark
                    ? 'text-slate-400 hover:text-slate-200 bg-[#08090a] border-white/10'
                    : 'text-[#57534e] hover:text-[#1c1917] bg-[#f5f0e6] border-[#d2c6b4]'
                }`}
              >
                Dismiss Guide
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 rounded-xl impeccable-card space-y-1">
                <div
                  className={`flex items-center gap-1.5 font-bold ${
                    isDark ? 'text-orange-400' : 'text-[#c85a32]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-mono ${
                      isDark ? 'bg-orange-500/20 text-orange-400' : 'bg-[#c85a32]/20 text-[#c85a32]'
                    }`}
                  >
                    1
                  </span>
                  <span>1. Pick a Signal</span>
                </div>
                <p className="text-body text-[11px] leading-relaxed">
                  Select any viral topic on the left (scanned from Reddit &amp; Google via Swytchcode).
                </p>
              </div>

              <div className="p-3.5 rounded-xl impeccable-card space-y-1">
                <div
                  className={`flex items-center gap-1.5 font-bold ${
                    isDark ? 'text-emerald-400' : 'text-emerald-800'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-mono ${
                      isDark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    2
                  </span>
                  <span>2. Inspect Memory</span>
                </div>
                <p className="text-body text-[11px] leading-relaxed">
                  Verify research evidence retrieved from Pinecone vector storage with 96% Grounding.
                </p>
              </div>

              <div className="p-3.5 rounded-xl impeccable-card space-y-1">
                <div
                  className={`flex items-center gap-1.5 font-bold ${
                    isDark ? 'text-amber-400' : 'text-amber-800'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-mono ${
                      isDark ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    3
                  </span>
                  <span>3. Studio Previews</span>
                </div>
                <p className="text-body text-[11px] leading-relaxed">
                  Generate Twitter threads, LinkedIn briefs, and Short Video Scripts automatically.
                </p>
              </div>

              <div className="p-3.5 rounded-xl impeccable-card space-y-1">
                <div
                  className={`flex items-center gap-1.5 font-bold ${
                    isDark ? 'text-cyan-400' : 'text-teal-800'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-mono ${
                      isDark ? 'bg-cyan-500/20 text-cyan-400' : 'bg-teal-100 text-teal-800'
                    }`}
                  >
                    4
                  </span>
                  <span>4. Auto-Schedule</span>
                </div>
                <p className="text-body text-[11px] leading-relaxed">
                  Click &quot;Schedule Post&quot; to set fixed 09:00 AM daily dispatches via Google Calendar.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Top Status Bar */}
        <div className="p-4 rounded-2xl impeccable-card flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles
              className={`w-4 h-4 animate-pulse ${
                isDark ? 'text-orange-400' : 'text-[#c85a32]'
              }`}
            />
            <span className="text-xs font-medium text-body">
              Selected Signal Target:{' '}
              <strong className="text-heading font-semibold">
                {selectedTrend?.title || 'Loading...'}
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => setShowGuide(!showGuide)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg border transition-colors ${
                isDark
                  ? 'text-slate-400 hover:text-slate-200 bg-[#08090a] border-white/10'
                  : 'text-[#57534e] hover:text-[#1c1917] bg-[#fcfaf5] border-[#d2c6b4]'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showGuide ? 'Hide Guide' : 'Show Guide'}</span>
            </button>

            <button
              onClick={() => {
                setIsLoadingTrends(true);
                loadTrends();
              }}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold border transition-colors ${
                isDark
                  ? 'bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border-orange-500/20'
                  : 'bg-[#c85a32]/10 hover:bg-[#c85a32]/20 text-[#c85a32] border-[#c85a32]/30'
              }`}
            >
              Refresh Live Signals
            </button>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Column Left: Discovery Radar */}
          <div className="lg:col-span-5">
            <TrendRadar
              trends={trends}
              selectedTrendId={selectedTrend?.id || null}
              onSelectTrend={handleSelectTrend}
              isLoading={isLoadingTrends}
              theme={theme}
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
              theme={theme}
            />

            <ContentRepurposer
              pkg={contentPackage}
              onSchedule={handleScheduleDispatch}
              isScheduling={isScheduling}
              theme={theme}
            />
          </div>
        </div>

        {/* Bottom Section: Fixed-Time Daily Scheduler Audit Log */}
        <SchedulerTimeline dispatches={dispatches} theme={theme} />
      </main>
    </div>
  );
}
