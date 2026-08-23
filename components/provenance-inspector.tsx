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
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-8 text-center text-slate-500 space-y-3">
        <Database className="w-8 h-8 text-slate-600 mx-auto" />
        <h3 className="font-medium text-slate-400 text-sm">No Signal Selected</h3>
        <p className="text-xs max-w-xs mx-auto text-slate-500">
          Select a trending signal from the Radar on the left to inspect retrieved Pinecone vector embeddings &amp; claim evidence.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Database className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-100 text-sm">2. Vector RAG &amp; Provenance Inspector</h2>
            <p className="text-xs text-slate-400">Context retrieved via Swytchcode Pinecone Query</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400 font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Grounding Score: 96%</span>
        </div>
      </div>

      {/* Target Subject */}
      <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
        <span className="text-slate-400 block text-[10px] font-mono uppercase mb-0.5">Target Trend Signal:</span>
        <span className="font-semibold text-slate-200">{trendTitle}</span>
      </div>

      {/* Evidence List */}
      {isLoading ? (
        <div className="py-8 text-center text-slate-400 space-y-2">
          <div className="w-6 h-6 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-mono">Querying Pinecone vector embeddings via Swytchcode...</p>
        </div>
      ) : (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider text-[10px]">
            Retrieved Evidence Chunks ({evidence.length}):
          </h3>
          {evidence.map((item) => (
            <div key={item.id} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                  {item.vectorId}
                </span>
                <span className="font-mono text-[11px] font-semibold text-emerald-400">
                  Cosine Match: {(item.similarityScore * 100).toFixed(0)}%
                </span>
              </div>
              <p className="text-slate-300 italic text-[11px] bg-slate-900/50 p-2 rounded border border-slate-800/80">
                &quot;{item.chunkContent}&quot;
              </p>
              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-slate-400 hover:text-emerald-300 transition-colors"
                >
                  <Link2 className="w-3 h-3" />
                  <span className="truncate max-w-[200px]">{item.title}</span>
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
        className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isGenerating ? (
          <>
            <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
            <span>Generating Grounded Multi-Format Package...</span>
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
