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
  const [copied, setCopied] = useState(false);

  if (!pkg) {
    return (
      <div className="linear-card p-8 text-center text-[#8a8f98] space-y-3">
        <Sparkles className="w-6 h-6 text-[#626875] mx-auto" />
        <h3 className="font-medium text-[#f7f8f8] text-sm">3. Multi-Format Publisher</h3>
        <p className="text-xs max-w-xs mx-auto text-[#8a8f98]">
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
    <div className="linear-card p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#22242a]">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-md bg-[#181a20] text-[#5e6ad2] border border-[#262933]">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-semibold text-[#f7f8f8] text-sm tracking-tight">Multi-Format Publisher</h2>
            <p className="text-xs text-[#8a8f98]">Repurposed via Swytchcode OpenAI (PS1 &amp; PS2 Ready)</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#5e6ad2]/10 border border-[#5e6ad2]/20 text-xs font-mono text-[#5e6ad2] font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{pkg.groundingScore}% Verified</span>
        </div>
      </div>

      {/* Grounded Thesis */}
      <div className="p-3 rounded-lg bg-[#141519] border border-[#22242a] text-xs space-y-1">
        <span className="text-[#5e6ad2] text-[10px] font-mono uppercase tracking-wider font-bold">
          Grounded Core Thesis:
        </span>
        <p className="text-[#f7f8f8] font-medium italic">{pkg.coreMessage}</p>
      </div>

      {/* Repurpose Format Tabs */}
      <div className="flex flex-wrap items-center gap-1 bg-[#101114] p-1 rounded-lg border border-[#22242a] text-xs">
        <button
          onClick={() => setActiveTab('twitter')}
          className={`flex-1 py-1.5 px-2.5 rounded-md flex items-center justify-center gap-1.5 font-medium transition-all ${
            activeTab === 'twitter'
              ? 'bg-[#191a20] text-[#f7f8f8] border border-[#2e303a]'
              : 'text-[#8a8f98] hover:text-[#f7f8f8]'
          }`}
        >
          <Share2 className="w-3.5 h-3.5 text-[#5e6ad2]" />
          <span className="hidden sm:inline">X / Twitter</span>
        </button>

        <button
          onClick={() => setActiveTab('linkedin')}
          className={`flex-1 py-1.5 px-2.5 rounded-md flex items-center justify-center gap-1.5 font-medium transition-all ${
            activeTab === 'linkedin'
              ? 'bg-[#191a20] text-[#f7f8f8] border border-[#2e303a]'
              : 'text-[#8a8f98] hover:text-[#f7f8f8]'
          }`}
        >
          <Share2 className="w-3.5 h-3.5 text-blue-400" />
          <span className="hidden sm:inline">LinkedIn</span>
        </button>

        <button
          onClick={() => setActiveTab('telegram')}
          className={`flex-1 py-1.5 px-2.5 rounded-md flex items-center justify-center gap-1.5 font-medium transition-all ${
            activeTab === 'telegram'
              ? 'bg-[#191a20] text-[#f7f8f8] border border-[#2e303a]'
              : 'text-[#8a8f98] hover:text-[#f7f8f8]'
          }`}
        >
          <Send className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden sm:inline">Telegram</span>
        </button>

        <button
          onClick={() => setActiveTab('video')}
          className={`flex-1 py-1.5 px-2.5 rounded-md flex items-center justify-center gap-1.5 font-medium transition-all ${
            activeTab === 'video'
              ? 'bg-[#191a20] text-[#f7f8f8] border border-[#2e303a]'
              : 'text-[#8a8f98] hover:text-[#f7f8f8]'
          }`}
        >
          <Video className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">Video Script</span>
        </button>

        <button
          onClick={() => setActiveTab('blog')}
          className={`flex-1 py-1.5 px-2.5 rounded-md flex items-center justify-center gap-1.5 font-medium transition-all ${
            activeTab === 'blog'
              ? 'bg-[#191a20] text-[#f7f8f8] border border-[#2e303a]'
              : 'text-[#8a8f98] hover:text-[#f7f8f8]'
          }`}
        >
          <FileText className="w-3.5 h-3.5 text-purple-400" />
          <span className="hidden sm:inline">Blog Snippet</span>
        </button>
      </div>

      {/* Humanized Live Social Card Previews */}
      <div className="p-4 rounded-lg bg-[#121317] border border-[#22242a] text-xs min-h-[220px] max-h-[360px] overflow-y-auto space-y-3 relative">
        {/* X / Twitter Preview */}
        {activeTab === 'twitter' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#1e2026]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#5e6ad2] font-semibold">
                X / Twitter Thread:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.twitterThread.join('\n\n'))}
                className="flex items-center gap-1 text-[11px] text-[#8a8f98] hover:text-[#f7f8f8] transition-colors bg-[#171820] px-2 py-0.5 rounded border border-[#262832]"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Thread'}</span>
              </button>
            </div>

            {pkg.formats.twitterThread.map((tweet, idx) => (
              <div key={idx} className="p-3.5 rounded-lg bg-[#16171d] border border-[#22242a] space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#f7f8f8] text-[#08090a] flex items-center justify-center font-bold text-xs">
                    SF
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-semibold text-[#f7f8f8] text-xs">Signal Forge</span>
                      <span className="text-[#5e6ad2] text-[10px]">✓</span>
                    </div>
                    <span className="text-[10px] text-[#8a8f98] font-mono">@SignalForgeAI</span>
                  </div>
                </div>
                <p className="text-[#d0d4dc] whitespace-pre-wrap leading-relaxed">{tweet}</p>

                {/* Tweet Action Bar */}
                <div className="flex items-center justify-between text-[#626875] text-[11px] pt-2 border-t border-[#20222a] font-mono">
                  <span className="flex items-center gap-1 hover:text-[#f7f8f8] cursor-pointer">
                    <MessageCircle className="w-3 h-3" /> 14
                  </span>
                  <span className="flex items-center gap-1 hover:text-[#5e6ad2] cursor-pointer">
                    <Repeat className="w-3 h-3" /> 48
                  </span>
                  <span className="flex items-center gap-1 hover:text-pink-400 cursor-pointer">
                    <Heart className="w-3 h-3" /> 312
                  </span>
                  <span className="flex items-center gap-1 hover:text-amber-400 cursor-pointer">
                    <Bookmark className="w-3 h-3" /> 89
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* LinkedIn Preview */}
        {activeTab === 'linkedin' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#1e2026]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400 font-semibold">
                LinkedIn Article:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.linkedInArticle)}
                className="flex items-center gap-1 text-[11px] text-[#8a8f98] hover:text-[#f7f8f8] transition-colors bg-[#171820] px-2 py-0.5 rounded border border-[#262832]"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Article'}</span>
              </button>
            </div>

            <div className="p-3.5 rounded-lg bg-[#16171d] border border-[#22242a] space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-blue-600 flex items-center justify-center font-bold text-white text-xs">
                  in
                </div>
                <div>
                  <h4 className="font-semibold text-[#f7f8f8] text-xs">Signal Forge Publications</h4>
                  <p className="text-[10px] text-[#8a8f98]">Autonomous Content Intelligence • 1m ago</p>
                </div>
              </div>

              <div className="text-[#d0d4dc] whitespace-pre-wrap leading-relaxed text-xs">
                {pkg.formats.linkedInArticle}
              </div>

              {/* LinkedIn Action Bar */}
              <div className="flex items-center justify-between text-[#626875] text-[11px] pt-2 border-t border-[#20222a] font-medium">
                <span className="flex items-center gap-1 hover:text-blue-400 cursor-pointer">
                  <ThumbsUp className="w-3 h-3" /> Like (142)
                </span>
                <span className="flex items-center gap-1 hover:text-[#f7f8f8] cursor-pointer">
                  <MessageCircle className="w-3 h-3" /> Comment (38)
                </span>
                <span className="flex items-center gap-1 hover:text-[#f7f8f8] cursor-pointer">
                  <Repeat className="w-3 h-3" /> Repost (19)
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Telegram Preview */}
        {activeTab === 'telegram' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#1e2026]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                Telegram Broadcast:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.telegramBroadcast)}
                className="flex items-center gap-1 text-[11px] text-[#8a8f98] hover:text-[#f7f8f8] transition-colors bg-[#171820] px-2 py-0.5 rounded border border-[#262832]"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Broadcast'}</span>
              </button>
            </div>

            <div className="p-3.5 rounded-lg bg-[#16171d] border border-cyan-500/30 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center font-bold text-[#08090a] text-xs">
                  ✈
                </div>
                <span className="font-semibold text-[#f7f8f8] text-xs">Signal Forge Official Channel</span>
              </div>
              <div className="text-[#d0d4dc] whitespace-pre-wrap leading-relaxed text-xs bg-[#121317] p-3 rounded border border-[#22242a]">
                {pkg.formats.telegramBroadcast}
              </div>
              <div className="text-[10px] font-mono text-[#8a8f98] text-right">09:00 AM IST • Verified</div>
            </div>
          </div>
        )}

        {/* Video Script Storyboard Preview */}
        {activeTab === 'video' && (
          <div className="space-y-2.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-semibold block pb-1 border-b border-[#1e2026]">
              30-Second Short-Form Video Storyboard (PS2 Ready):
            </span>
            {pkg.formats.videoScript.map((step, i) => (
              <div key={i} className="p-3 rounded-lg bg-[#16171d] border border-[#22242a] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-semibold text-[#5e6ad2] bg-[#5e6ad2]/10 px-2 py-0.5 rounded border border-[#5e6ad2]/20">
                    {step.scene}
                  </span>
                  <span className="text-[10px] font-mono text-[#8a8f98]">Duration: ~10s</span>
                </div>
                <p className="text-[11px] text-[#8a8f98] italic bg-[#121317] p-2 rounded border border-[#22242a]">
                  📷 Visual Cue: {step.visualCue}
                </p>
                <p className="text-[#f7f8f8] font-medium text-xs leading-relaxed">
                  🎙️ Voiceover: &quot;{step.voiceover}&quot;
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Blog Snippet Preview */}
        {activeTab === 'blog' && (
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 font-semibold block pb-1 border-b border-[#1e2026]">
              Technical Blog Briefing:
            </span>
            <div className="p-3.5 rounded-lg bg-[#16171d] border border-[#22242a] text-[#d0d4dc] whitespace-pre-wrap leading-relaxed text-xs">
              {pkg.formats.blogSnippet}
            </div>
          </div>
        )}
      </div>

      {/* Scheduling Action */}
      <div className="pt-2 flex items-center justify-between border-t border-[#22242a]">
        <span className="text-xs text-[#8a8f98]">
          Daily Dispatch Slot: <strong className="text-[#f7f8f8] font-medium">09:00 AM IST</strong>
        </span>
        <button
          onClick={() =>
            onSchedule(activeTab === 'linkedin' ? 'linkedin' : activeTab === 'telegram' ? 'telegram' : 'twitter')
          }
          disabled={isScheduling}
          className="py-2 px-3 rounded-md bg-[#5e6ad2] hover:bg-[#4b56c0] text-white font-medium text-xs shadow-md transition-all flex items-center gap-1.5 disabled:opacity-50"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>{isScheduling ? 'Scheduling...' : 'Schedule Fixed Daily Post (Swytchcode)'}</span>
        </button>
      </div>
    </div>
  );
}
