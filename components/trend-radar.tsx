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
    <div className="space-y-4">
      {/* Section Header (Awwwards Style) */}
      <div className="flex items-center justify-between pb-2 border-b border-[#dedede]">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#888888] font-bold block mb-0.5">
            01 / LIVE INGESTION
          </span>
          <h2 className="font-heading font-black text-xl text-[#111111] uppercase tracking-tight">
            Signals Radar
          </h2>
        </div>
        <span className="text-xs font-mono font-bold text-[#111111] bg-white border border-[#dedede] px-3 py-1 rounded-full shadow-xs">
          {trends.length} Curated
        </span>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-[#666666] space-y-3 bg-white rounded-2xl border border-[#dedede]">
          <div className="w-6 h-6 border-2 border-[#111111] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-mono">Ingesting live trend signals via Swytchcode...</p>
        </div>
      ) : (
        <div className="space-y-3">
          {trends.map((trend) => {
            const isSelected = selectedTrendId === trend.id;
            return (
              <div
                key={trend.id}
                onClick={() => onSelectTrend(trend)}
                className={`p-4 rounded-2xl cursor-pointer transition-all ${
                  isSelected ? 'awwwards-active-card' : 'awwwards-card'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase font-bold text-[#111111] bg-[#f0f0f0] px-2.5 py-0.5 rounded-full border border-[#dedede]">
                      {trend.source}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      +{trend.velocityScore}% Velocity
                    </span>
                  </div>
                  <a
                    href={trend.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-[#888888] hover:text-[#111111] p-1 rounded hover:bg-[#f0f0f0] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <h3 className="font-heading font-bold text-sm text-[#111111] mb-1.5 leading-snug">
                  {trend.title}
                </h3>
                <p className="text-xs text-[#555555] line-clamp-2 mb-3 leading-relaxed">
                  {trend.snippet}
                </p>

                <div className="flex items-center justify-between text-xs text-[#888888] pt-2 border-t border-[#f0f0f0] font-mono">
                  <span className="text-[11px]">{(trend.engagementCount / 1000).toFixed(1)}k interactions</span>
                  <div className="flex items-center gap-1 font-bold text-[#111111] text-xs group">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
