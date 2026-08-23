'use client';

import { TrendItem } from '@/lib/types/signal-forge';
import { Flame, Globe, MessageSquare, TrendingUp, ExternalLink, ArrowRight } from 'lucide-react';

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
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">
            <MessageSquare className="w-3 h-3" /> Reddit Social
          </span>
        );
      case 'google':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
            <Globe className="w-3 h-3" /> Google Trends
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
            <TrendingUp className="w-3 h-3" /> Tech News
          </span>
        );
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/20">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-100 text-sm">1. Signal Discovery Radar</h2>
            <p className="text-xs text-slate-400">Live topics ingested via Swytchcode Reddit & Google APIs</p>
          </div>
        </div>
        <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md">
          {trends.length} Active Signals
        </span>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-slate-400 space-y-3">
          <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-mono">Scanning live internet chatter via Swytchcode...</p>
        </div>
      ) : (
        <div className="space-y-3">
          {trends.map((trend) => {
            const isSelected = selectedTrendId === trend.id;
            return (
              <div
                key={trend.id}
                onClick={() => onSelectTrend(trend)}
                className={`p-4 rounded-xl border transition-all cursor-pointer group ${
                  isSelected
                    ? 'bg-slate-800/90 border-orange-500/60 ring-1 ring-orange-500/30 shadow-lg shadow-orange-500/5'
                    : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    {getSourceBadge(trend.source)}
                    <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-semibold">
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

                <h3 className="font-semibold text-slate-200 text-sm group-hover:text-orange-300 transition-colors mb-1">
                  {trend.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 mb-3">{trend.snippet}</p>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-800/60">
                  <span>Engagement: {(trend.engagementCount / 1000).toFixed(1)}k interactions</span>
                  <div className="flex items-center gap-1 font-medium text-orange-400 group-hover:translate-x-0.5 transition-transform">
                    <span>Inspect Vector RAG</span>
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
