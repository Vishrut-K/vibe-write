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
      <div className="awwwards-card p-8 text-center text-[#666666] space-y-3 bg-white">
        <Sparkles className="w-6 h-6 text-[#999999] mx-auto" />
        <h3 className="font-heading font-bold text-sm text-[#111111] uppercase tracking-tight">
          03 / Multi-Format Publisher
        </h3>
        <p className="text-xs max-w-xs mx-auto text-[#666666]">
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
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-2 border-b border-[#dedede]">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#888888] font-bold block mb-0.5">
            03 / ADAPTATION
          </span>
          <h2 className="font-heading font-black text-xl text-[#111111] uppercase tracking-tight">
            Multi-Format Publisher
          </h2>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-xs font-mono font-bold text-emerald-800 shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{pkg.groundingScore}% Verified</span>
        </div>
      </div>

      {/* Grounded Thesis Card */}
      <div className="p-4 rounded-xl bg-white border border-[#dedede] text-xs space-y-1.5 shadow-xs">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#888888] font-bold block">
          Grounded Core Thesis:
        </span>
        <p className="font-heading font-bold text-sm text-[#111111] leading-snug italic">
          &quot;{pkg.coreMessage}&quot;
        </p>
      </div>

      {/* Format Switcher Pills */}
      <div className="flex flex-wrap items-center gap-1.5 bg-[#dedede]/50 p-1.5 rounded-xl border border-[#dedede] text-xs font-medium">
        <button
          onClick={() => setActiveTab('twitter')}
          className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'twitter'
              ? 'bg-white text-[#111111] font-bold shadow-xs border border-[#dedede]'
              : 'text-[#555555] hover:text-[#111111]'
          }`}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">X / Twitter</span>
        </button>

        <button
          onClick={() => setActiveTab('linkedin')}
          className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'linkedin'
              ? 'bg-white text-[#111111] font-bold shadow-xs border border-[#dedede]'
              : 'text-[#555555] hover:text-[#111111]'
          }`}
        >
          <Share2 className="w-3.5 h-3.5 text-blue-700" />
          <span className="hidden sm:inline">LinkedIn</span>
        </button>

        <button
          onClick={() => setActiveTab('telegram')}
          className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'telegram'
              ? 'bg-white text-[#111111] font-bold shadow-xs border border-[#dedede]'
              : 'text-[#555555] hover:text-[#111111]'
          }`}
        >
          <Send className="w-3.5 h-3.5 text-sky-600" />
          <span className="hidden sm:inline">Telegram</span>
        </button>

        <button
          onClick={() => setActiveTab('video')}
          className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'video'
              ? 'bg-white text-[#111111] font-bold shadow-xs border border-[#dedede]'
              : 'text-[#555555] hover:text-[#111111]'
          }`}
        >
          <Video className="w-3.5 h-3.5 text-amber-600" />
          <span className="hidden sm:inline">Video Script</span>
        </button>

        <button
          onClick={() => setActiveTab('blog')}
          className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'blog'
              ? 'bg-white text-[#111111] font-bold shadow-xs border border-[#dedede]'
              : 'text-[#555555] hover:text-[#111111]'
          }`}
        >
          <FileText className="w-3.5 h-3.5 text-purple-600" />
          <span className="hidden sm:inline">Blog Snippet</span>
        </button>
      </div>

      {/* Output Content Card */}
      <div className="p-4 rounded-2xl bg-white border border-[#dedede] text-xs min-h-[220px] max-h-[360px] overflow-y-auto space-y-3 shadow-xs">
        {/* Twitter Preview */}
        {activeTab === 'twitter' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#f0f0f0]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#888888] font-bold">
                X / Twitter Thread:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.twitterThread.join('\n\n'))}
                className="flex items-center gap-1 text-[11px] text-[#444444] hover:text-[#111111] transition-colors bg-[#f4f4f4] px-2.5 py-0.5 rounded-full border border-[#dedede]"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Thread'}</span>
              </button>
            </div>

            {pkg.formats.twitterThread.map((tweet, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#fafafa] border border-[#e8e8e8] space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#111111] text-white flex items-center justify-center font-bold text-xs">
                    SF
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-heading font-bold text-[#111111] text-xs">Signal Forge</span>
                      <span className="text-blue-600 text-[10px]">✓</span>
                    </div>
                    <span className="text-[10px] text-[#888888] font-mono">@SignalForgeAI</span>
                  </div>
                </div>
                <p className="text-[#222222] whitespace-pre-wrap leading-relaxed">{tweet}</p>

                <div className="flex items-center justify-between text-[#888888] text-[11px] pt-2 border-t border-[#eeeeee] font-mono">
                  <span className="flex items-center gap-1 hover:text-[#111111] cursor-pointer">
                    <MessageCircle className="w-3 h-3" /> 14
                  </span>
                  <span className="flex items-center gap-1 hover:text-blue-600 cursor-pointer">
                    <Repeat className="w-3 h-3" /> 48
                  </span>
                  <span className="flex items-center gap-1 hover:text-pink-600 cursor-pointer">
                    <Heart className="w-3 h-3" /> 312
                  </span>
                  <span className="flex items-center gap-1 hover:text-amber-600 cursor-pointer">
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
            <div className="flex justify-between items-center pb-2 border-b border-[#f0f0f0]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-blue-700 font-bold">
                LinkedIn Article:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.linkedInArticle)}
                className="flex items-center gap-1 text-[11px] text-[#444444] hover:text-[#111111] transition-colors bg-[#f4f4f4] px-2.5 py-0.5 rounded-full border border-[#dedede]"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Article'}</span>
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-[#fafafa] border border-[#e8e8e8] space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-blue-700 flex items-center justify-center font-bold text-white text-xs">
                  in
                </div>
                <div>
                  <h4 className="font-heading font-bold text-[#111111] text-xs">Signal Forge Publications</h4>
                  <p className="text-[10px] text-[#888888]">Autonomous Content Intelligence • 1m ago</p>
                </div>
              </div>

              <div className="text-[#222222] whitespace-pre-wrap leading-relaxed text-xs">
                {pkg.formats.linkedInArticle}
              </div>

              <div className="flex items-center justify-between text-[#888888] text-[11px] pt-2 border-t border-[#eeeeee] font-medium">
                <span className="flex items-center gap-1 hover:text-blue-700 cursor-pointer">
                  <ThumbsUp className="w-3 h-3" /> Like (142)
                </span>
                <span className="flex items-center gap-1 hover:text-[#111111] cursor-pointer">
                  <MessageCircle className="w-3 h-3" /> Comment (38)
                </span>
                <span className="flex items-center gap-1 hover:text-[#111111] cursor-pointer">
                  <Repeat className="w-3 h-3" /> Repost (19)
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Telegram Preview */}
        {activeTab === 'telegram' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#f0f0f0]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-sky-700 font-bold">
                Telegram Broadcast:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.telegramBroadcast)}
                className="flex items-center gap-1 text-[11px] text-[#444444] hover:text-[#111111] transition-colors bg-[#f4f4f4] px-2.5 py-0.5 rounded-full border border-[#dedede]"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Broadcast'}</span>
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-[#fafafa] border border-[#e8e8e8] space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-sky-600 flex items-center justify-center font-bold text-white text-xs">
                  ✈
                </div>
                <span className="font-heading font-bold text-[#111111] text-xs">Signal Forge Official Channel</span>
              </div>
              <div className="text-[#222222] whitespace-pre-wrap leading-relaxed text-xs bg-white p-3 rounded-lg border border-[#e8e8e8]">
                {pkg.formats.telegramBroadcast}
              </div>
              <div className="text-[10px] font-mono text-[#888888] text-right">09:00 AM IST • Verified</div>
            </div>
          </div>
        )}

        {/* Video Script Storyboard */}
        {activeTab === 'video' && (
          <div className="space-y-2.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-700 font-bold block pb-1 border-b border-[#f0f0f0]">
              30-Second Short-Form Video Storyboard (PS2 Ready):
            </span>
            {pkg.formats.videoScript.map((step, i) => (
              <div key={i} className="p-3 rounded-xl bg-[#fafafa] border border-[#e8e8e8] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-[#111111] bg-white px-2.5 py-0.5 rounded-full border border-[#dedede]">
                    {step.scene}
                  </span>
                  <span className="text-[10px] font-mono text-[#888888]">Duration: ~10s</span>
                </div>
                <p className="text-[11px] text-[#666666] italic bg-white p-2 rounded-lg border border-[#dedede]">
                  📷 Visual Cue: {step.visualCue}
                </p>
                <p className="text-[#111111] font-medium text-xs leading-relaxed">
                  🎙️ Voiceover: &quot;{step.voiceover}&quot;
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Blog Snippet */}
        {activeTab === 'blog' && (
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-purple-700 font-bold block pb-1 border-b border-[#f0f0f0]">
              Technical Blog Briefing:
            </span>
            <div className="p-3.5 rounded-xl bg-[#fafafa] border border-[#e8e8e8] text-[#222222] whitespace-pre-wrap leading-relaxed text-xs">
              {pkg.formats.blogSnippet}
            </div>
          </div>
        )}
      </div>

      {/* Scheduling Action CTA */}
      <div className="p-4 rounded-xl bg-white border border-[#dedede] flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <span className="text-xs text-[#666666]">
          Daily Dispatch Slot: <strong className="text-[#111111] font-bold">09:00 AM IST</strong>
        </span>
        <button
          onClick={() =>
            onSchedule(activeTab === 'linkedin' ? 'linkedin' : activeTab === 'telegram' ? 'telegram' : 'twitter')
          }
          disabled={isScheduling}
          className="py-2.5 px-4 rounded-xl bg-[#111111] hover:bg-black text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-xs disabled:opacity-50"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>{isScheduling ? 'Scheduling...' : 'Schedule Fixed Daily Post (Swytchcode)'}</span>
        </button>
      </div>
    </div>
  );
}
