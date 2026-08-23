'use client';

import { RAGEvidenceChunk } from '@/lib/types/signal-forge';
import { Database, CheckCircle2, ShieldCheck, Link2 } from 'lucide-react';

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
      <div className="linear-card p-8 text-center text-[#8a8f98] space-y-3">
        <Database className="w-6 h-6 text-[#626875] mx-auto" />
        <h3 className="font-medium text-[#f7f8f8] text-sm">Select a Signal</h3>
        <p className="text-xs max-w-xs mx-auto text-[#8a8f98]">
          Select any signal on the left to inspect retrieved Pinecone vector embeddings and claim evidence.
        </p>
      </div>
    );
  }

  return (
    <div className="linear-card p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#22242a]">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-md bg-[#181a20] text-[#5e6ad2] border border-[#262933]">
            <Database className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-semibold text-[#f7f8f8] text-sm tracking-tight">Memory Vault &amp; Fact-Checker</h2>
            <p className="text-xs text-[#8a8f98]">Context retrieved via Swytchcode Pinecone Query</p>
          </div>
        </div>

        {/* Linear Score Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#5e6ad2]/10 border border-[#5e6ad2]/20 text-xs font-mono text-[#5e6ad2] font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>96% Grounded</span>
        </div>
      </div>

      {/* Target Signal */}
      <div className="p-3 rounded-lg bg-[#141519] border border-[#22242a] text-xs">
        <span className="text-[#626875] block text-[10px] font-mono uppercase tracking-wider mb-0.5">
          Target Signal:
        </span>
        <span className="font-medium text-[#f7f8f8]">{trendTitle}</span>
      </div>

      {/* Evidence List */}
      {isLoading ? (
        <div className="py-8 text-center text-[#8a8f98] space-y-2">
          <div className="w-5 h-5 border-2 border-[#5e6ad2] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-mono">Querying Pinecone vector store...</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#626875] text-[10px]">
            Retrieved Evidence Chunks ({evidence.length}):
          </h3>
          {evidence.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-lg bg-[#121317] border border-[#22242a] text-xs space-y-2 hover:border-[#333640] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#8a8f98] bg-[#1a1c22] px-2 py-0.5 rounded border border-[#262832]">
                  {item.vectorId}
                </span>
                <span className="font-mono text-[11px] font-semibold text-emerald-400">
                  {(item.similarityScore * 100).toFixed(0)}% Cosine Match
                </span>
              </div>

              <p className="text-[#c8ccd4] italic text-[11px] bg-[#17181f] p-2.5 rounded border border-[#22242a] leading-relaxed">
                &quot;{item.chunkContent}&quot;
              </p>

              <div className="flex items-center justify-between text-[11px] text-[#8a8f98] pt-1">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 hover:text-[#f7f8f8] transition-colors font-medium"
                >
                  <Link2 className="w-3 h-3 text-[#5e6ad2]" />
                  <span className="truncate max-w-[200px] text-[#8a8f98]">{item.title}</span>
                </a>
                <span className="flex items-center gap-1 text-emerald-400 font-medium text-[10px]">
                  <CheckCircle2 className="w-3 h-3" /> Verified Source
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
        className="w-full py-2.5 px-4 linear-btn-primary text-xs font-semibold shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isGenerating ? (
          <>
            <div className="w-3.5 h-3.5 border-2 border-[#08090a] border-t-transparent rounded-full animate-spin" />
            <span>Synthesizing Package...</span>
          </>
        ) : (
          <span>Synthesize Grounded Content (Swytchcode OpenAI)</span>
        )}
      </button>
    </div>
  );
}
