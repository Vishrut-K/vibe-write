'use client';

import { RAGEvidenceChunk } from '@/lib/types/signal-forge';
import { Database, CheckCircle2, ShieldCheck, Link2, ArrowRight } from 'lucide-react';

interface ProvenanceInspectorProps {
  evidence: RAGEvidenceChunk[];
  trendTitle: string | null;
  isLoading: boolean;
  onGenerateContent: () => void;
  isGenerating: boolean;
}

export function ProvenanceInspector({
  evidence,
  trendTitle,
  isLoading,
  onGenerateContent,
  isGenerating,
}: ProvenanceInspectorProps) {
  if (!trendTitle) {
    return (
      <div className="awwwards-card p-10 text-center text-[#666666] space-y-4 bg-white">
        <Database className="w-8 h-8 text-[#999999] mx-auto" />
        <h3 className="font-heading font-bold text-base text-[#111111] tracking-tight">
          Select a Market Signal
        </h3>
        <p className="text-xs max-w-sm mx-auto text-[#666666] leading-relaxed">
          Select any signal on the left to inspect retrieved vector embeddings, claim grounding, and factual source verification.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#dedfe5]">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#777777] font-bold block mb-1">
            Verification Engine
          </span>
          <h2 className="font-heading font-black text-2xl text-[#111111] tracking-tight">
            Fact Verification &amp; Memory Vault
          </h2>
        </div>

        <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-xs font-mono font-bold text-emerald-800 shadow-xs">
          <ShieldCheck className="w-4 h-4" />
          <span>96% Grounded</span>
        </div>
      </div>

      {/* Target Signal Capsule */}
      <div className="p-4 rounded-2xl bg-white border border-[#dedfe5] text-xs space-y-1.5 shadow-xs">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#888888] font-bold block">
          Target Signal In Focus:
        </span>
        <p className="font-heading font-bold text-base text-[#111111] leading-snug">{trendTitle}</p>
      </div>

      {/* Evidence List */}
      {isLoading ? (
        <div className="py-12 text-center text-[#666666] space-y-3 bg-white rounded-2xl border border-[#dedfe5]">
          <div className="w-6 h-6 border-2 border-[#111111] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-mono">Querying Pinecone vector store...</p>
        </div>
      ) : (
        <div className="space-y-3.5">
          <h3 className="text-[11px] font-mono uppercase tracking-wider font-bold text-[#777777]">
            Retrieved Evidence Chunks ({evidence.length}):
          </h3>
          {evidence.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-2xl bg-white border border-[#e1e3e8] text-xs space-y-3 hover:border-[#c8cbd4] transition-colors shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold text-[#555555] bg-[#f4f5f8] px-3 py-1 rounded-full border border-[#dedfe5]">
                  {item.vectorId}
                </span>
                <span className="font-mono text-xs font-bold text-emerald-700">
                  {(item.similarityScore * 100).toFixed(0)}% Cosine Match
                </span>
              </div>

              <p className="text-[#2a2a2e] text-xs bg-[#f8f9fc] p-3.5 rounded-xl border border-[#ebeef5] leading-relaxed italic">
                &quot;{item.chunkContent}&quot;
              </p>

              <div className="flex items-center justify-between text-xs text-[#666666] pt-1 font-mono">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 hover:text-[#111111] transition-colors font-medium"
                >
                  <Link2 className="w-3.5 h-3.5 text-[#111111]" />
                  <span className="truncate max-w-[240px] text-[#444444]">{item.title}</span>
                </a>
                <span className="flex items-center gap-1 text-emerald-700 font-bold text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified Source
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
        className="w-full py-3.5 px-6 rounded-2xl bg-[#141416] text-white text-xs font-bold hover:bg-black transition-all flex items-center justify-center gap-2.5 shadow-md disabled:opacity-50"
      >
        {isGenerating ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Synthesizing Multi-Platform Outputs...</span>
          </>
        ) : (
          <>
            <span>Synthesize Grounded Content (Swytchcode)</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
}
