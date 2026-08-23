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
      <div className="flex items-center justify-between pb-3 border-b border-[#dedfe5]">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#777777] font-bold block mb-1">
            Source Discovery
          </span>
          <h2 className="font-heading font-black text-2xl text-[#111111] tracking-tight">
            Live Market Signals
          </h2>
        </div>
        <span className="text-xs font-mono font-bold text-[#111111] bg-white border border-[#dedfe5] px-3.5 py-1.5 rounded-full shadow-xs">
          {trends.length} Active Feeds
        </span>
      </div>

      {isLoading ? (
        <div className="py-16 text-center text-[#666666] space-y-3 bg-white rounded-3xl border border-[#e1e3e8]">
          <div className="w-6 h-6 border-2 border-[#111111] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-mono">Ingesting live trend signals via Swytchcode...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {trends.map((trend) => {
            const isSelected = selectedTrendId === trend.id;
            return (
              <div
                key={trend.id}
                onClick={() => onSelectTrend(trend)}
                className={`p-5 rounded-2xl cursor-pointer transition-all ${
                  isSelected ? 'awwwards-active-card' : 'awwwards-card'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] font-mono uppercase font-bold text-[#111111] bg-[#f0f0f4] px-3 py-1 rounded-full border border-[#dedfe5]">
                      {trend.source}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                      +{trend.velocityScore}% Velocity
                    </span>
                  </div>
                  <a
                    href={trend.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-[#888888] hover:text-[#111111] p-1.5 rounded-lg hover:bg-[#f0f0f4] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <h3 className="font-heading font-bold text-base text-[#111111] mb-2 leading-snug">
                  {trend.title}
                </h3>
                <p className="text-xs text-[#555555] line-clamp-2 mb-4 leading-relaxed font-normal">
                  {trend.snippet}
                </p>

                <div className="flex items-center justify-between text-xs text-[#777777] pt-3 border-t border-[#f0f1f5] font-mono">
                  <span className="text-[11px]">{(trend.engagementCount / 1000).toFixed(1)}k interactions</span>
                  <div className="flex items-center gap-1.5 font-bold text-[#111111] text-xs group">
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
