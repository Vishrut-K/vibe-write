'use client';

import { TrendItem } from '@/lib/types/signal-forge';
import { ExternalLink, ArrowRight, Activity } from 'lucide-react';

interface TrendRadarProps {
  trends: TrendItem[];
  selectedTrendId: string | null;
  onSelectTrend: (trend: TrendItem) => void;
  isLoading: boolean;
}

export function TrendRadar({ trends, selectedTrendId, onSelectTrend, isLoading }: TrendRadarProps) {
  return (
    <div className="linear-card p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#22242a]">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-md bg-[#181a20] text-[#5e6ad2] border border-[#262933]">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-semibold text-[#f7f8f8] text-sm tracking-tight">Signals</h2>
            <p className="text-xs text-[#8a8f98]">Live chatter ingested via Swytchcode</p>
          </div>
        </div>
        <span className="text-[11px] font-mono text-[#8a8f98] bg-[#141519] px-2.5 py-1 rounded border border-[#22242a]">
          {trends.length} Active
        </span>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-[#8a8f98] space-y-3">
          <div className="w-5 h-5 border-2 border-[#5e6ad2] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-mono">Ingesting signals via Swytchcode...</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {trends.map((trend) => {
            const isSelected = selectedTrendId === trend.id;
            return (
              <div
                key={trend.id}
                onClick={() => onSelectTrend(trend)}
                className={`p-3.5 rounded-lg border transition-all cursor-pointer group ${
                  isSelected
                    ? 'linear-active-card'
                    : 'bg-[#101114] border-[#22242a] hover:border-[#333640] hover:bg-[#14151a]'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-[#5e6ad2] bg-[#5e6ad2]/10 px-2 py-0.5 rounded border border-[#5e6ad2]/20">
                      {trend.source}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-medium">
                      +{trend.velocityScore}%
                    </span>
                  </div>
                  <a
                    href={trend.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-[#626875] hover:text-[#f7f8f8] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <h3
                  className={`font-medium text-xs sm:text-sm transition-colors mb-1 leading-snug ${
                    isSelected ? 'text-[#f7f8f8]' : 'text-[#d0d4dc] group-hover:text-[#f7f8f8]'
                  }`}
                >
                  {trend.title}
                </h3>
                <p className="text-xs text-[#8a8f98] line-clamp-2 mb-2.5 leading-relaxed">{trend.snippet}</p>

                <div className="flex items-center justify-between text-[11px] text-[#626875] pt-2 border-t border-[#1e2026]">
                  <span className="font-mono text-[10px]">{(trend.engagementCount / 1000).toFixed(1)}k interactions</span>
                  <div className="flex items-center gap-1 font-medium text-[#5e6ad2] group-hover:translate-x-0.5 transition-transform text-[11px]">
                    <span>Inspect</span>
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
