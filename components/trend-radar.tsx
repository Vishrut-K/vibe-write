'use client';

import { TrendItem } from '@/lib/types/signal-forge';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

interface TrendRadarProps {
  trends: TrendItem[];
  selectedTrendId: string | null;
  onSelectTrend: (trend: TrendItem) => void;
  isLoading: boolean;
}

export function TrendRadar({ trends, selectedTrendId, onSelectTrend, isLoading }: TrendRadarProps) {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#dedfe5] dark:border-[#25272e]">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#777777] font-bold block mb-1">
            Source Discovery
          </span>
          <h2 className="font-heading font-black text-3xl tracking-tight">
            Live Market Signals
          </h2>
        </div>
        <span className="text-xs font-mono font-bold subtle-inset px-3.5 py-1.5 rounded-full shadow-xs">
          {trends.length} Active Feeds
        </span>
      </div>

      {isLoading ? (
        <div className="py-20 text-center space-y-3 editorial-card rounded-3xl">
          <div className="w-7 h-7 border-2 border-current border-t-transparent rounded-full animate-spin mx-auto opacity-70" />
          <p className="text-sm font-mono opacity-80">Ingesting live trend signals via Swytchcode...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {trends.map((trend) => {
            const isSelected = selectedTrendId === trend.id;
            return (
              <div
                key={trend.id}
                onClick={() => onSelectTrend(trend)}
                className={`p-6 cursor-pointer transition-all ${
                  isSelected ? 'editorial-active-card' : 'editorial-card'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono uppercase font-bold subtle-inset px-3 py-1 rounded-full">
                      {trend.source}
                    </span>
                    <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800/60">
                      +{trend.velocityScore}% Velocity
                    </span>
                  </div>
                  <a
                    href={trend.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="opacity-60 hover:opacity-100 p-1.5 rounded-lg subtle-inset transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <h3 className="font-heading font-bold text-lg mb-2.5 leading-snug">
                  {trend.title}
                </h3>
                <p className="text-sm opacity-75 line-clamp-2 mb-5 leading-relaxed font-normal">
                  {trend.snippet}
                </p>

                <div className="flex items-center justify-between text-xs opacity-75 pt-3.5 border-t border-[#f0f1f5] dark:border-[#1f2127] font-mono">
                  <span className="text-xs">{(trend.engagementCount / 1000).toFixed(1)}k interactions</span>
                  <div className="flex items-center gap-1.5 font-bold text-xs group">
                    <span>Inspect Context</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
