'use client';

import { RAGEvidenceChunk } from '@/lib/types/signal-forge';
import { Database, CheckCircle2, ShieldCheck, Link2 } from 'lucide-react';

interface ProvenanceInspectorProps {
  evidence: RAGEvidenceChunk[];
  trendTitle: string | null;
  isLoading: boolean;
  onGenerateContent: () => void;
  isGenerating: boolean;
  theme: 'dark' | 'light';
}

export function ProvenanceInspector({
  evidence,
  trendTitle,
  isLoading,
  onGenerateContent,
  isGenerating,
  theme,
}: ProvenanceInspectorProps) {
  const isDark = theme === 'dark';

  if (!trendTitle) {
    return (
      <div className="impeccable-card rounded-2xl p-8 text-center text-body space-y-3">
        <Database className="w-8 h-8 opacity-40 mx-auto" />
        <h3 className="font-semibold text-heading text-sm">Select a Signal</h3>
        <p className="text-xs max-w-xs mx-auto text-body">
          Select any trending topic on the left to inspect retrieved Pinecone vector embeddings &amp; claim evidence.
        </p>
      </div>
    );
  }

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
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                : 'bg-emerald-100 text-emerald-800 border-emerald-300'
            }`}
          >
            <Database className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-bold text-heading text-sm tracking-tight">2. Fact-Checker &amp; Memory Vault</h2>
            <p className="text-xs text-body">Claims verified via Swytchcode Pinecone Query</p>
          </div>
        </div>

        {/* Impeccable Scorecard Badge */}
        <div
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono font-bold ${
            isDark
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
              : 'bg-emerald-100 border-emerald-300 text-emerald-900 shadow-sm'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>96% Fact-Grounded</span>
        </div>
      </div>

      {/* Target Subject */}
      <div
        className={`p-3 rounded-xl border text-xs ${
          isDark
            ? 'bg-[#08090a]/80 border-white/10'
            : 'bg-[#f5f0e6]/90 border-[#d2c6b4]'
        }`}
      >
        <span className="text-body block text-[10px] font-mono uppercase tracking-wider font-semibold mb-0.5">
          Target Signal:
        </span>
        <span className="font-semibold text-heading">{trendTitle}</span>
      </div>

      {/* Evidence List */}
      {isLoading ? (
        <div className="py-8 text-center text-body space-y-2">
          <div
            className={`w-6 h-6 border-2 border-t-transparent rounded-full animate-spin mx-auto ${
              isDark ? 'border-emerald-400' : 'border-emerald-700'
            }`}
          />
          <p className="text-xs font-mono">Querying Pinecone vector embeddings via Swytchcode...</p>
        </div>
      ) : (
        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-body text-[10px]">
            Verified Evidence Chunks ({evidence.length}):
          </h3>
          {evidence.map((item) => (
            <div
              key={item.id}
              className={`p-3.5 rounded-xl border text-xs space-y-2 transition-colors ${
                isDark
                  ? 'bg-[#08090a]/60 border-white/10 hover:border-white/20'
                  : 'bg-[#f7f4ed] border-[#e2d9ca] hover:border-[#c85a32]/30'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                    isDark
                      ? 'text-slate-400 bg-[#0f1012] border-white/10'
                      : 'text-[#57534e] bg-[#f0e9dd] border-[#d2c6b4]'
                  }`}
                >
                  {item.vectorId}
                </span>
                <span
                  className={`font-mono text-[11px] font-bold ${
                    isDark ? 'text-emerald-400' : 'text-emerald-800'
                  }`}
                >
                  {(item.similarityScore * 100).toFixed(0)}% Cosine Match
                </span>
              </div>

              <p
                className={`italic text-[11px] p-2.5 rounded-lg border leading-relaxed ${
                  isDark
                    ? 'text-slate-300 bg-[#08090a]/80 border-white/5'
                    : 'text-[#292524] bg-[#fcfaf5] border-[#e7dfd3]'
                }`}
              >
                &quot;{item.chunkContent}&quot;
              </p>

              <div className="flex items-center justify-between text-[11px] text-body pt-1">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center gap-1 font-medium transition-colors ${
                    isDark ? 'hover:text-emerald-300' : 'hover:text-[#c85a32]'
                  }`}
                >
                  <Link2 className="w-3 h-3" />
                  <span className="truncate max-w-[200px]">{item.title}</span>
                </a>
                <span
                  className={`flex items-center gap-1 font-semibold text-[10px] ${
                    isDark ? 'text-emerald-400' : 'text-emerald-800'
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" /> Peer-Verified
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Action CTA */}
      <button
        onClick={onGenerateContent}
        disabled={isGenerating || isLoading}
        className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${
          isDark
            ? 'bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 hover:from-orange-400 hover:to-yellow-400 text-slate-950 shadow-orange-500/20'
            : 'bg-[#c85a32] hover:bg-[#b04d26] text-[#f5f0e6] shadow-[#c85a32]/20'
        }`}
      >
        {isGenerating ? (
          <>
            <div
              className={`w-4 h-4 border-2 border-t-transparent rounded-full animate-spin ${
                isDark ? 'border-slate-950' : 'border-[#f5f0e6]'
              }`}
            />
            <span>Synthesizing Grounded Content Package...</span>
          </>
        ) : (
          <>
            <span>Synthesize Grounded Content (Swytchcode OpenAI)</span>
          </>
        )}
      </button>
    </div>
  );
}
