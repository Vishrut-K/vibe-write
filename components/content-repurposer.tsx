'use client';

import { useState } from 'react';
import { ContentRepurposePackage } from '@/lib/types/signal-forge';
import {
  Sparkles,
  Send,
  Video,
  FileText,
  Copy,
  Check,
  Calendar,
  ShieldCheck,
  Share2,
} from 'lucide-react';

interface ContentRepurposerProps {
  pkg: ContentRepurposePackage | null;
  onSchedule: (channel: 'twitter' | 'linkedin' | 'telegram') => void;
  isScheduling: boolean;
}

export function ContentRepurposer({ pkg, onSchedule, isScheduling }: ContentRepurposerProps) {
  const [activeTab, setActiveTab] = useState<'twitter' | 'linkedin' | 'telegram' | 'video' | 'blog'>('twitter');
  const [copied, setCopied] = useState(false);

  if (!pkg) {
    return (
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-8 text-center text-slate-500 space-y-3">
        <Sparkles className="w-8 h-8 text-slate-600 mx-auto" />
        <h3 className="font-medium text-slate-400 text-sm">3. Grounded Multi-Format Generator</h3>
        <p className="text-xs max-w-xs mx-auto text-slate-500">
          Inspect RAG evidence chunks and click &quot;Synthesize Grounded Content&quot; to generate Twitter threads, LinkedIn briefs, and video scripts.
        </p>
      </div>
    );
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-100 text-sm">3. Multi-Format Content Repurposer</h2>
            <p className="text-xs text-slate-400">Generated via Swytchcode OpenAI (Trial 1 &amp; PS2 Ready)</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{pkg.groundingScore}% Fact-Grounded</span>
        </div>
      </div>

      {/* Core Grounded Insight */}
      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs space-y-1">
        <span className="text-amber-400 text-[10px] font-mono uppercase font-bold">Grounded Core Thesis:</span>
        <p className="text-slate-200 font-medium italic">{pkg.coreMessage}</p>
      </div>

      {/* Repurpose Tabs */}
      <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
        <button
          onClick={() => setActiveTab('twitter')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-medium transition-all ${
            activeTab === 'twitter' ? 'bg-slate-800 text-sky-400 shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">X/Twitter</span>
        </button>

        <button
          onClick={() => setActiveTab('linkedin')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-medium transition-all ${
            activeTab === 'linkedin' ? 'bg-slate-800 text-blue-400 shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">LinkedIn</span>
        </button>

        <button
          onClick={() => setActiveTab('telegram')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-medium transition-all ${
            activeTab === 'telegram' ? 'bg-slate-800 text-cyan-400 shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Send className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Telegram</span>
        </button>

        <button
          onClick={() => setActiveTab('video')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-medium transition-all ${
            activeTab === 'video' ? 'bg-slate-800 text-orange-400 shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Video className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Video Script</span>
        </button>

        <button
          onClick={() => setActiveTab('blog')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-medium transition-all ${
            activeTab === 'blog' ? 'bg-slate-800 text-purple-400 shadow-sm' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Blog</span>
        </button>
      </div>

      {/* Tab Content Display */}
      <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs min-h-[220px] max-h-[360px] overflow-y-auto space-y-3 relative">
        {activeTab === 'twitter' && (
          <div className="space-y-3">
            <div className="flex justify-end">
              <button
                onClick={() => handleCopy(pkg.formats.twitterThread.join('\n\n'))}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Thread'}</span>
              </button>
            </div>
            {pkg.formats.twitterThread.map((tweet, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-slate-900 border border-slate-800/80 text-slate-200 space-y-1">
                <span className="text-[10px] font-mono text-sky-400 font-semibold">Tweet {idx + 1}</span>
                <p className="whitespace-pre-wrap">{tweet}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'linkedin' && (
          <div className="space-y-2">
            <div className="flex justify-end">
              <button
                onClick={() => handleCopy(pkg.formats.linkedInArticle)}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Article'}</span>
              </button>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800/80 text-slate-200 whitespace-pre-wrap leading-relaxed">
              {pkg.formats.linkedInArticle}
            </div>
          </div>
        )}

        {activeTab === 'telegram' && (
          <div className="space-y-2">
            <div className="flex justify-end">
              <button
                onClick={() => handleCopy(pkg.formats.telegramBroadcast)}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Broadcast'}</span>
              </button>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800/80 text-slate-200 whitespace-pre-wrap">
              {pkg.formats.telegramBroadcast}
            </div>
          </div>
        )}

        {activeTab === 'video' && (
          <div className="space-y-3">
            {pkg.formats.videoScript.map((step, i) => (
              <div key={i} className="p-3 rounded-lg bg-slate-900 border border-slate-800/80 space-y-1.5">
                <span className="text-[10px] font-mono text-orange-400 font-semibold">{step.scene}</span>
                <p className="text-[11px] text-slate-400 italic bg-slate-950 p-1.5 rounded">Visual: {step.visualCue}</p>
                <p className="text-slate-200 font-medium">Voiceover: &quot;{step.voiceover}&quot;</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'blog' && (
          <div className="p-3 rounded-lg bg-slate-900 border border-slate-800/80 text-slate-200 whitespace-pre-wrap leading-relaxed">
            {pkg.formats.blogSnippet}
          </div>
        )}
      </div>

      {/* Scheduling Action */}
      <div className="pt-2 flex items-center justify-between border-t border-slate-800">
        <span className="text-xs text-slate-400">Daily Automated Dispatch Slot: <strong className="text-slate-200">09:00 AM IST</strong></span>
        <button
          onClick={() =>
            onSchedule(activeTab === 'linkedin' ? 'linkedin' : activeTab === 'telegram' ? 'telegram' : 'twitter')
          }
          disabled={isScheduling}
          className="py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 transition-all flex items-center gap-1.5 disabled:opacity-50"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>{isScheduling ? 'Scheduling...' : 'Schedule Fixed Daily Post (Swytchcode)'}</span>
        </button>
      </div>
    </div>
  );
}
