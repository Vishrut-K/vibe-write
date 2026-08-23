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
  ThumbsUp,
  MessageCircle,
  Repeat,
  Heart,
  Bookmark,
} from 'lucide-react';

interface ContentRepurposerProps {
  pkg: ContentRepurposePackage | null;
  onSchedule: (channel: 'twitter' | 'linkedin' | 'telegram') => void;
  isScheduling: boolean;
}

export function ContentRepurposer({ pkg, onSchedule, isScheduling }: ContentRepurposerProps) {
  const [activeTab, setActiveTab] = useState<'twitter' | 'linkedin' | 'telegram' | 'video' | 'blog'>('twitter');
  const [tone, setTone] = useState<'technical' | 'viral' | 'executive'>('technical');
  const [copied, setCopied] = useState(false);

  if (!pkg) {
    return (
      <div className="impeccable-glass rounded-2xl p-8 text-center text-slate-500 space-y-3">
        <Sparkles className="w-8 h-8 text-slate-600 mx-auto" />
        <h3 className="font-semibold text-slate-300 text-sm">3. Multi-Format Content Studio</h3>
        <p className="text-xs max-w-xs mx-auto text-slate-400">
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
    <div className="impeccable-glass rounded-2xl p-5 shadow-2xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-bold text-slate-100 text-sm tracking-tight">3. Multi-Format Content Studio</h2>
            <p className="text-xs text-slate-400">Repurposed via Swytchcode OpenAI (Trial 1 &amp; PS2 Ready)</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400 font-bold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{pkg.groundingScore}% Verified</span>
        </div>
      </div>

      {/* Brand Tone Selector */}
      <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs">
        <span className="text-slate-400 text-[10px] font-mono uppercase tracking-wider font-semibold">
          Brand Persona Voice:
        </span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setTone('technical')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
              tone === 'technical'
                ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Technical &amp; Confident
          </button>
          <button
            onClick={() => setTone('viral')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
              tone === 'viral'
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Viral &amp; Punchy
          </button>
          <button
            onClick={() => setTone('executive')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
              tone === 'executive'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Executive Briefing
          </button>
        </div>
      </div>

      {/* Grounded Thesis */}
      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs space-y-1">
        <span className="text-amber-400 text-[10px] font-mono uppercase tracking-wider font-bold">
          Grounded Core Thesis:
        </span>
        <p className="text-slate-200 font-medium italic">{pkg.coreMessage}</p>
      </div>

      {/* Repurpose Format Tabs */}
      <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800/80 text-xs">
        <button
          onClick={() => setActiveTab('twitter')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-semibold transition-all ${
            activeTab === 'twitter' ? 'bg-slate-900 text-sky-400 shadow-sm border border-slate-800' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">X / Twitter Thread</span>
        </button>

        <button
          onClick={() => setActiveTab('linkedin')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-semibold transition-all ${
            activeTab === 'linkedin' ? 'bg-slate-900 text-blue-400 shadow-sm border border-slate-800' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">LinkedIn Article</span>
        </button>

        <button
          onClick={() => setActiveTab('telegram')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-semibold transition-all ${
            activeTab === 'telegram' ? 'bg-slate-900 text-cyan-400 shadow-sm border border-slate-800' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Send className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Telegram Broadcast</span>
        </button>

        <button
          onClick={() => setActiveTab('video')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-semibold transition-all ${
            activeTab === 'video' ? 'bg-slate-900 text-orange-400 shadow-sm border border-slate-800' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Video className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Video Script</span>
        </button>

        <button
          onClick={() => setActiveTab('blog')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-semibold transition-all ${
            activeTab === 'blog' ? 'bg-slate-900 text-purple-400 shadow-sm border border-slate-800' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Blog Snippet</span>
        </button>
      </div>

      {/* Humanized Live Social Card Previews */}
      <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800/80 text-xs min-h-[240px] max-h-[380px] overflow-y-auto space-y-3 relative">
        {/* X / Twitter Preview */}
        {activeTab === 'twitter' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800/60">
              <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400 font-bold">
                X / Twitter Card Preview:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.twitterThread.join('\n\n'))}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200 transition-colors bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Thread'}</span>
              </button>
            </div>

            {pkg.formats.twitterThread.map((tweet, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-400 to-blue-600 flex items-center justify-center font-bold text-slate-950 text-xs">
                    SF
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-slate-200 text-xs">Signal Forge</span>
                      <span className="text-sky-400 text-[10px]">✓</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">@SignalForgeAI</span>
                  </div>
                </div>
                <p className="text-slate-200 whitespace-pre-wrap leading-relaxed">{tweet}</p>

                {/* Tweet Action Bar */}
                <div className="flex items-center justify-between text-slate-400 text-[11px] pt-2 border-t border-slate-800/60 font-mono">
                  <span className="flex items-center gap-1 hover:text-sky-400 cursor-pointer">
                    <MessageCircle className="w-3.5 h-3.5" /> 14
                  </span>
                  <span className="flex items-center gap-1 hover:text-emerald-400 cursor-pointer">
                    <Repeat className="w-3.5 h-3.5" /> 48
                  </span>
                  <span className="flex items-center gap-1 hover:text-pink-400 cursor-pointer">
                    <Heart className="w-3.5 h-3.5" /> 312
                  </span>
                  <span className="flex items-center gap-1 hover:text-amber-400 cursor-pointer">
                    <Bookmark className="w-3.5 h-3.5" /> 89
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* LinkedIn Preview */}
        {activeTab === 'linkedin' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800/60">
              <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400 font-bold">
                LinkedIn Article Preview:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.linkedInArticle)}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200 transition-colors bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Article'}</span>
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-xs">
                  in
                </div>
                <div>
                  <h4 className="font-bold text-slate-200 text-xs">Signal Forge Publications</h4>
                  <p className="text-[10px] text-slate-400">Autonomous Content Intelligence • 1m ago</p>
                </div>
              </div>
              <div className="text-slate-200 whitespace-pre-wrap leading-relaxed text-xs">
                {pkg.formats.linkedInArticle}
              </div>

              {/* LinkedIn Reaction Bar */}
              <div className="flex items-center justify-between text-slate-400 text-[11px] pt-3 border-t border-slate-800/60 font-medium">
                <span className="flex items-center gap-1.5 hover:text-blue-400 cursor-pointer">
                  <ThumbsUp className="w-3.5 h-3.5" /> Like (142)
                </span>
                <span className="flex items-center gap-1.5 hover:text-slate-200 cursor-pointer">
                  <MessageCircle className="w-3.5 h-3.5" /> Comment (38)
                </span>
                <span className="flex items-center gap-1.5 hover:text-slate-200 cursor-pointer">
                  <Repeat className="w-3.5 h-3.5" /> Repost (19)
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Telegram Preview */}
        {activeTab === 'telegram' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800/60">
              <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
                Telegram Channel Preview:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.telegramBroadcast)}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200 transition-colors bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Broadcast'}</span>
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/30 space-y-2 relative">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-cyan-500 flex items-center justify-center font-bold text-slate-950 text-xs">
                  ✈
                </div>
                <span className="font-bold text-slate-200 text-xs">Signal Forge Official Channel</span>
              </div>
              <div className="text-slate-200 whitespace-pre-wrap leading-relaxed text-xs bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                {pkg.formats.telegramBroadcast}
              </div>
              <div className="text-[10px] font-mono text-slate-400 text-right">09:00 AM IST • Verified</div>
            </div>
          </div>
        )}

        {/* Video Script Storyboard Preview */}
        {activeTab === 'video' && (
          <div className="space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-orange-400 font-bold block pb-1 border-b border-slate-800/60">
              30-Second Short-Form Video Storyboard (PS2 Ready):
            </span>
            {pkg.formats.videoScript.map((step, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-orange-400 font-bold bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">
                    {step.scene}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">Duration: ~10s</span>
                </div>
                <p className="text-[11px] text-slate-400 italic bg-slate-950 p-2 rounded-lg border border-slate-800/60">
                  📷 Visual Cue: {step.visualCue}
                </p>
                <p className="text-slate-200 font-semibold text-xs leading-relaxed">
                  🎙️ Voiceover: &quot;{step.voiceover}&quot;
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Blog Snippet Preview */}
        {activeTab === 'blog' && (
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 font-bold block pb-1 border-b border-slate-800/60">
              Technical Blog Briefing:
            </span>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-200 whitespace-pre-wrap leading-relaxed text-xs">
              {pkg.formats.blogSnippet}
            </div>
          </div>
        )}
      </div>

      {/* Scheduling Action */}
      <div className="pt-2 flex items-center justify-between border-t border-slate-800/80">
        <span className="text-xs text-slate-400">
          Daily Fixed Slot: <strong className="text-slate-100">09:00 AM IST</strong>
        </span>
        <button
          onClick={() =>
            onSchedule(activeTab === 'linkedin' ? 'linkedin' : activeTab === 'telegram' ? 'telegram' : 'twitter')
          }
          disabled={isScheduling}
          className="py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-1.5 disabled:opacity-50"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>{isScheduling ? 'Scheduling Slot...' : 'Schedule Fixed Daily Post (Swytchcode)'}</span>
        </button>
      </div>
    </div>
  );
}
