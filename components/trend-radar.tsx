'use client';

import { TrendItem } from '@/lib/types/signal-forge';
import { Flame, MessageSquare, Globe, TrendingUp, ExternalLink, ArrowRight } from 'lucide-react';

interface TrendRadarProps {
  trends: TrendItem[];
  selectedTrendId: string | null;
  onSelectTrend: (trend: TrendItem) => void;
  isLoading: boolean;
  theme: 'dark' | 'light';
}

export function TrendRadar({ trends, selectedTrendId, onSelectTrend, isLoading, theme }: TrendRadarProps) {
  const isDark = theme === 'dark';

  const getSourceBadge = (source: TrendItem['source']) => {
    switch (source) {
      case 'reddit':
        return (
          <span
            className={`inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full border ${
              isDark
                ? 'text-orange-400 bg-orange-500/10 border-orange-500/20'
                : 'text-[#c85a32] bg-[#c85a32]/10 border-[#c85a32]/30'
            }`}
          >
            <MessageSquare className="w-3 h-3" /> Reddit
          </span>
        );
      case 'google':
        return (
          <span
            className={`inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full border ${
              isDark
                ? 'text-blue-400 bg-blue-500/10 border-blue-500/20'
                : 'text-blue-700 bg-blue-50 border-blue-200'
            }`}
          >
            <Globe className="w-3 h-3" /> Google Trends
          </span>
        );
      default:
        return (
          <span
            className={`inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full border ${
              isDark
                ? 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20'
                : 'text-teal-700 bg-teal-50 border-teal-200'
            }`}
          >
            <TrendingUp className="w-3 h-3" /> Tech News
          </span>
        );
    }
  };

  return (
    <div className="impeccable-card rounded-2xl p-5 space-y-4">
      {/* Header */}
      <div
        className={`flex items-center justify-between pb-3 border-b ${
          isDark ? 'border-white/10' : 'border-[#d2c6b4]/80'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div
            className={`p-2 rounded-xl border ${
              isDark
                ? 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                : 'bg-[#c85a32]/10 text-[#c85a32] border-[#c85a32]/30'
            }`}
          >
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-bold text-heading text-sm tracking-tight">1. Trending Signals</h2>
            <p className="text-xs text-body">Scanned from Reddit &amp; Google via Swytchcode</p>
          </div>
        </div>
        <span
          className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border ${
            isDark
              ? 'text-slate-400 bg-[#08090a] border-white/10'
              : 'text-[#57534e] bg-[#f5f0e6] border-[#d2c6b4]'
          }`}
        >
          {trends.length} Signals
        </span>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-body space-y-3">
          <div
            className={`w-7 h-7 border-2 border-t-transparent rounded-full animate-spin mx-auto ${
              isDark ? 'border-orange-500' : 'border-[#c85a32]'
            }`}
          />
          <p className="text-xs font-mono">Scanning internet chatter via Swytchcode...</p>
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
                    ? isDark
                      ? 'bg-[#0f1012] border-orange-500/60 ring-1 ring-orange-500/30 shadow-[0_0_20px_rgba(249,115,22,0.15)]'
                      : 'bg-[#fdfbf7] border-[#c85a32] ring-1 ring-[#c85a32]/30 shadow-lg'
                    : isDark
                    ? 'bg-[#08090a]/60 border-white/5 hover:border-white/20 hover:bg-[#0f1012]/60'
                    : 'bg-[#f7f4ed] border-[#e2d9ca] hover:border-[#c85a32]/40 hover:bg-[#fcfaf5]'
                }`}
              >
                {/* Active Accent Bar */}
                {isSelected && (
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-1 ${
                      isDark
                        ? 'bg-gradient-to-b from-orange-500 to-amber-500'
                        : 'bg-gradient-to-b from-[#c85a32] to-[#d97706]'
                    }`}
                  />
                )}

                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    {getSourceBadge(trend.source)}
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full border font-bold ${
                        isDark
                          ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                          : 'text-emerald-800 bg-emerald-100 border-emerald-300'
                      }`}
                    >
                      +{trend.velocityScore}% Velocity
                    </span>
                  </div>
                  <a
                    href={trend.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`transition-colors ${
                      isDark
                        ? 'text-slate-500 hover:text-slate-300'
                        : 'text-[#786c5c] hover:text-[#1c1917]'
                    }`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <h3
                  className={`font-semibold text-xs sm:text-sm transition-colors mb-1.5 leading-snug ${
                    isSelected
                      ? isDark
                        ? 'text-orange-300'
                        : 'text-[#c85a32]'
                      : 'text-heading group-hover:text-orange-400'
                  }`}
                >
                  {trend.title}
                </h3>
                <p className="text-xs text-body line-clamp-2 mb-3 leading-relaxed">{trend.snippet}</p>

                <div
                  className={`flex items-center justify-between text-[11px] text-body pt-2 border-t ${
                    isDark ? 'border-white/5' : 'border-[#e7dfd3]'
                  }`}
                >
                  <span className="font-mono text-[10px]">
                    {(trend.engagementCount / 1000).toFixed(1)}k interactions
                  </span>
                  <div
                    className={`flex items-center gap-1 font-semibold group-hover:translate-x-0.5 transition-transform text-[11px] ${
                      isDark ? 'text-orange-400' : 'text-[#c85a32]'
                    }`}
                  >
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
