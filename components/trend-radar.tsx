'use client';

import { TrendItem } from '@/lib/types/signal-forge';
import { Flame, MessageSquare, Globe, TrendingUp, ExternalLink, ArrowRight } from 'lucide-react';

interface TrendRadarProps {
  trends: TrendItem[];
  selectedTrendId: string | null;
  onSelectTrend: (trend: TrendItem) => void;
  isLoading: boolean;
}

export function TrendRadar({ trends, selectedTrendId, onSelectTrend, isLoading }: TrendRadarProps) {
  const getSourceBadge = (source: TrendItem['source']) => {
    switch (source) {
      case 'reddit':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider font-semibold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-full border border-orange-500/20">
            <MessageSquare className="w-3 h-3" /> Reddit
          </span>
        );
      case 'google':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider font-semibold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20">
            <Globe className="w-3 h-3" /> Google Trends
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider font-semibold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20">
            <TrendingUp className="w-3 h-3" /> Tech News
          </span>
        );
    }
  };

  return (
    <div className="impeccable-glass rounded-2xl p-5 shadow-2xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/20">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-bold text-slate-100 text-sm tracking-tight">1. Trending Signals</h2>
            <p className="text-xs text-slate-400">Scanned from Reddit &amp; Google via Swytchcode</p>
          </div>
        </div>
        <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
          {trends.length} Signals
        </span>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-slate-400 space-y-3">
          <div className="w-7 h-7 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-mono text-slate-400">Scanning internet chatter via Swytchcode...</p>
        </div>
      ) : (
        <div className="space-y-3">
          {trends.map((trend) => {
            const isSelected = selectedTrendId === trend.id;
            return (
              <div
                key={trend.id}
                onClick={() => onSelectTrend(trend)}
                className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer group relative overflow-hidden ${
                  isSelected
                    ? 'bg-slate-900/90 border-orange-500/60 ring-1 ring-orange-500/30 shadow-[0_0_20px_rgba(249,115,22,0.15)]'
                    : 'bg-slate-950/60 border-slate-800/60 hover:border-slate-700 hover:bg-slate-900/60'
                }`}
              >
                {/* Active Indicator Accent */}
                {isSelected && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-500 to-amber-500" />
                )}

                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    {getSourceBadge(trend.source)}
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 font-bold">
                      +{trend.velocityScore}% Velocity
                    </span>
                  </div>
                  <a
                    href={trend.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <h3 className="font-semibold text-slate-200 text-xs sm:text-sm group-hover:text-orange-300 transition-colors mb-1.5 leading-snug">
                  {trend.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 mb-3 leading-relaxed">{trend.snippet}</p>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800/60">
                  <span className="font-mono text-[10px]">{(trend.engagementCount / 1000).toFixed(1)}k interactions</span>
                  <div className="flex items-center gap-1 font-semibold text-orange-400 group-hover:translate-x-0.5 transition-transform text-[11px]">
                    <span>Inspect Memory</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
