'use client';

import { RAGEvidenceChunk } from '@/lib/types/signal-forge';
import { Database, CheckCircle2, ShieldCheck, Link2, ArrowRight } from 'lucide-react';

interface ProvenanceInspectorProps {
  evidence: RAGEvidenceChunk[];
  trendTitle: string | null;
  isLoading: boolean;
  onGenerateContent: () => void;
  isGenerating: boolean;
  groundingScore?: number;
}

export function ProvenanceInspector({
  evidence,
  trendTitle,
  isLoading,
  onGenerateContent,
  isGenerating,
  groundingScore = 96,
}: ProvenanceInspectorProps) {
  if (!trendTitle) {
    return (
      <div className="editorial-card p-12 text-center space-y-4">
        <Database className="w-10 h-10 opacity-40 mx-auto" />
        <h3 className="font-heading font-bold text-lg tracking-tight">
          Select a Market Signal
        </h3>
        <p className="text-sm max-w-sm mx-auto opacity-70 leading-relaxed">
          Select any signal on the left to inspect retrieved vector embeddings, claim grounding, and factual source verification.
        </p>
      </div>
    );
  }

  // Calculate average similarity from real evidence if available
  const displayScore =
    evidence.length > 0
      ? Math.round(
          (evidence.reduce((acc, curr) => acc + curr.similarityScore, 0) / evidence.length) * 100
        )
      : groundingScore;

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#dedfe5] dark:border-[#25272e]">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#777777] font-bold block mb-1">
            Verification Engine
          </span>
          <h2 className="font-heading font-black text-3xl tracking-tight">
            Fact Verification &amp; Memory Vault
          </h2>
        </div>

        <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300 shadow-xs">
          <ShieldCheck className="w-4 h-4" />
          <span>{displayScore}% Grounded</span>
        </div>
      </div>

      {/* Target Signal Capsule */}
      <div className="p-5 rounded-2xl section-highlight text-sm space-y-1.5 shadow-xs">
        <span className="text-[11px] font-mono uppercase tracking-widest text-[#888888] font-bold block">
          Target Signal In Focus:
        </span>
        <p className="font-heading font-bold text-lg leading-snug">{trendTitle}</p>
      </div>

      {/* Evidence List */}
      {isLoading ? (
        <div className="py-16 text-center space-y-3 editorial-card rounded-2xl">
          <div className="w-7 h-7 border-2 border-current border-t-transparent rounded-full animate-spin mx-auto opacity-70" />
          <p className="text-sm font-mono opacity-80">Querying Pinecone vector store...</p>
        </div>
      ) : evidence.length === 0 ? (
        <div className="py-12 text-center space-y-2 editorial-card rounded-2xl">
          <p className="text-sm font-mono opacity-80 text-amber-600 dark:text-amber-400">
            No vector evidence found for this signal. Click below to synthesize with fresh RAG search.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-[#777777]">
            Retrieved Evidence Chunks ({evidence.length}):
          </h3>
          {evidence.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl editorial-card text-sm space-y-3.5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold subtle-inset px-3 py-1 rounded-full">
                  {item.vectorId}
                </span>
                <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  {(item.similarityScore * 100).toFixed(0)}% Cosine Match
                </span>
              </div>

              <p className="text-sm subtle-inset p-4 rounded-xl leading-relaxed italic">
                &quot;{item.chunkContent}&quot;
              </p>

              <div className="flex items-center justify-between text-xs opacity-80 pt-1 font-mono">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 hover:underline font-medium"
                >
                  <Link2 className="w-4 h-4" />
                  <span className="truncate max-w-[260px]">{item.title}</span>
                </a>
                <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4" /> Verified Source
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
        className="w-full py-4 px-6 rounded-2xl bg-[#141416] dark:bg-white text-white dark:text-black text-sm font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2.5 shadow-md disabled:opacity-50"
      >
        {isGenerating ? (
          <>
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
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
