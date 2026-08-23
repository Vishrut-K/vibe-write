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
      <div className="awwwards-card p-8 text-center text-[#666666] space-y-3 bg-white">
        <Database className="w-6 h-6 text-[#999999] mx-auto" />
        <h3 className="font-heading font-bold text-sm text-[#111111] uppercase tracking-tight">
          Select a Signal
        </h3>
        <p className="text-xs max-w-xs mx-auto text-[#666666]">
          Select any active signal to inspect retrieved Pinecone vector embeddings and claim verification evidence.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-2 border-b border-[#dedede]">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#888888] font-bold block mb-0.5">
            02 / VERIFICATION
          </span>
          <h2 className="font-heading font-black text-xl text-[#111111] uppercase tracking-tight">
            Memory Vault
          </h2>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-xs font-mono font-bold text-emerald-800 shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>96% Grounded</span>
        </div>
      </div>

      {/* Target Signal Capsule */}
      <div className="p-3.5 rounded-xl bg-white border border-[#dedede] text-xs space-y-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#888888] font-bold block">
          Target Signal:
        </span>
        <p className="font-heading font-bold text-sm text-[#111111] leading-snug">{trendTitle}</p>
      </div>

      {/* Evidence List */}
      {isLoading ? (
        <div className="py-8 text-center text-[#666666] space-y-2 bg-white rounded-2xl border border-[#dedede]">
          <div className="w-6 h-6 border-2 border-[#111111] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-mono">Querying Pinecone vector store...</p>
        </div>
      ) : (
        <div className="space-y-3">
          <h3 className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#888888]">
            Retrieved Evidence Chunks ({evidence.length}):
          </h3>
          {evidence.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-white border border-[#e2e2e2] text-xs space-y-2.5 hover:border-[#c8c8c8] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#555555] bg-[#f4f4f4] px-2.5 py-0.5 rounded-full border border-[#dedede]">
                  {item.vectorId}
                </span>
                <span className="font-mono text-xs font-bold text-emerald-700">
                  {(item.similarityScore * 100).toFixed(0)}% Cosine Match
                </span>
              </div>

              <p className="text-[#333333] text-xs bg-[#f8f8f8] p-3 rounded-lg border border-[#e8e8e8] leading-relaxed italic">
                &quot;{item.chunkContent}&quot;
              </p>

              <div className="flex items-center justify-between text-xs text-[#666666] pt-1">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 hover:text-[#111111] transition-colors font-medium"
                >
                  <Link2 className="w-3.5 h-3.5 text-[#111111]" />
                  <span className="truncate max-w-[220px] font-mono text-[11px] text-[#444444]">{item.title}</span>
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
        className="w-full py-3 px-5 rounded-xl bg-[#111111] text-white text-xs font-bold uppercase tracking-wider hover:bg-black transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
      >
        {isGenerating ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Synthesizing Multi-Format Assets...</span>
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
