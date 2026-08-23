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
      <div className="editorial-card p-12 text-center space-y-4">
        <Sparkles className="w-10 h-10 opacity-40 mx-auto" />
        <h3 className="font-heading font-bold text-lg tracking-tight">
          Multi-Platform Publishing
        </h3>
        <p className="text-sm max-w-sm mx-auto opacity-70 leading-relaxed">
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
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#dedfe5] dark:border-[#25272e]">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#777777] font-bold block mb-1">
            Platform Adaptation
          </span>
          <h2 className="font-heading font-black text-3xl tracking-tight">
            Multi-Platform Publishing
          </h2>
        </div>

        <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300 shadow-xs">
          <ShieldCheck className="w-4 h-4" />
          <span>{pkg.groundingScore}% Verified</span>
        </div>
      </div>

      {/* Grounded Thesis Card */}
      <div className="p-6 rounded-2xl section-highlight text-sm space-y-2 shadow-xs">
        <span className="text-[11px] font-mono uppercase tracking-widest text-[#888888] font-bold block">
          Grounded Core Thesis:
        </span>
        <p className="font-heading font-bold text-lg leading-snug italic">
          &quot;{pkg.coreMessage}&quot;
        </p>
      </div>

      {/* Format Switcher Pills */}
      <div className="flex flex-wrap items-center gap-2 subtle-inset p-2 rounded-2xl text-xs font-semibold">
        <button
          onClick={() => setActiveTab('twitter')}
          className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
            activeTab === 'twitter'
              ? 'section-highlight font-bold shadow-xs'
              : 'opacity-70 hover:opacity-100'
          }`}
        >
          <Share2 className="w-4 h-4" />
          <span className="hidden sm:inline">X / Twitter</span>
        </button>

        <button
          onClick={() => setActiveTab('linkedin')}
          className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
            activeTab === 'linkedin'
              ? 'section-highlight font-bold shadow-xs'
              : 'opacity-70 hover:opacity-100'
          }`}
        >
          <Share2 className="w-4 h-4 text-blue-600" />
          <span className="hidden sm:inline">LinkedIn</span>
        </button>

        <button
          onClick={() => setActiveTab('telegram')}
          className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
            activeTab === 'telegram'
              ? 'section-highlight font-bold shadow-xs'
              : 'opacity-70 hover:opacity-100'
          }`}
        >
          <Send className="w-4 h-4 text-sky-500" />
          <span className="hidden sm:inline">Telegram</span>
        </button>

        <button
          onClick={() => setActiveTab('video')}
          className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
            activeTab === 'video'
              ? 'section-highlight font-bold shadow-xs'
              : 'opacity-70 hover:opacity-100'
          }`}
        >
          <Video className="w-4 h-4 text-amber-500" />
          <span className="hidden sm:inline">Video Script</span>
        </button>

        <button
          onClick={() => setActiveTab('blog')}
          className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
            activeTab === 'blog'
              ? 'section-highlight font-bold shadow-xs'
              : 'opacity-70 hover:opacity-100'
          }`}
        >
          <FileText className="w-4 h-4 text-purple-500" />
          <span className="hidden sm:inline">Blog Snippet</span>
        </button>
      </div>

      {/* Output Content Card */}
      <div className="p-6 rounded-2xl editorial-card text-sm min-h-[260px] max-h-[400px] overflow-y-auto space-y-5 shadow-xs">
        {/* Twitter Preview */}
        {activeTab === 'twitter' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-[#f0f1f5] dark:border-[#1f2127]">
              <span className="text-xs font-mono uppercase tracking-wider text-[#888888] font-bold">
                X / Twitter Thread:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.twitterThread.join('\n\n'))}
                className="flex items-center gap-1.5 text-xs subtle-inset px-3.5 py-1.5 rounded-full font-semibold hover:opacity-80 transition-opacity"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Thread'}</span>
              </button>
            </div>

            {pkg.formats.twitterThread.map((tweet, idx) => (
              <div key={idx} className="p-5 rounded-2xl subtle-inset space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#111111] dark:bg-white text-white dark:text-black flex items-center justify-center font-bold text-xs">
                    SF
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-heading font-bold text-sm">Signal Forge</span>
                      <span className="text-blue-500 text-xs">✓</span>
                    </div>
                    <span className="text-xs opacity-60 font-mono">@SignalForgeAI</span>
                  </div>
                </div>
                <p className="whitespace-pre-wrap leading-relaxed text-sm">{tweet}</p>

                <div className="flex items-center justify-between opacity-70 text-xs pt-3 border-t border-[#edf0f7] dark:border-[#1f2127] font-mono">
                  <span className="flex items-center gap-1 hover:opacity-100 cursor-pointer">
                    <MessageCircle className="w-3.5 h-3.5" /> 14
                  </span>
                  <span className="flex items-center gap-1 hover:text-blue-500 cursor-pointer">
                    <Repeat className="w-3.5 h-3.5" /> 48
                  </span>
                  <span className="flex items-center gap-1 hover:text-pink-500 cursor-pointer">
                    <Heart className="w-3.5 h-3.5" /> 312
                  </span>
                  <span className="flex items-center gap-1 hover:text-amber-500 cursor-pointer">
                    <Bookmark className="w-3.5 h-3.5" /> 89
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* LinkedIn Preview */}
        {activeTab === 'linkedin' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-[#f0f1f5] dark:border-[#1f2127]">
              <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-bold">
                LinkedIn Article:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.linkedInArticle)}
                className="flex items-center gap-1.5 text-xs subtle-inset px-3.5 py-1.5 rounded-full font-semibold hover:opacity-80 transition-opacity"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Article'}</span>
              </button>
            </div>

            <div className="p-5 rounded-2xl subtle-inset space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white text-xs">
                  in
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm">Signal Forge Publications</h4>
                  <p className="text-xs opacity-60">Autonomous Content Intelligence • 1m ago</p>
                </div>
              </div>

              <div className="whitespace-pre-wrap leading-relaxed text-sm">
                {pkg.formats.linkedInArticle}
              </div>

              <div className="flex items-center justify-between opacity-70 text-xs pt-3 border-t border-[#edf0f7] dark:border-[#1f2127] font-medium">
                <span className="flex items-center gap-1 hover:text-blue-600 cursor-pointer">
                  <ThumbsUp className="w-3.5 h-3.5" /> Like (142)
                </span>
                <span className="flex items-center gap-1 hover:opacity-100 cursor-pointer">
                  <MessageCircle className="w-3.5 h-3.5" /> Comment (38)
                </span>
                <span className="flex items-center gap-1 hover:opacity-100 cursor-pointer">
                  <Repeat className="w-3.5 h-3.5" /> Repost (19)
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Telegram Preview */}
        {activeTab === 'telegram' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-[#f0f1f5] dark:border-[#1f2127]">
              <span className="text-xs font-mono uppercase tracking-wider text-sky-500 font-bold">
                Telegram Broadcast:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.telegramBroadcast)}
                className="flex items-center gap-1.5 text-xs subtle-inset px-3.5 py-1.5 rounded-full font-semibold hover:opacity-80 transition-opacity"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Broadcast'}</span>
              </button>
            </div>

            <div className="p-5 rounded-2xl subtle-inset space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center font-bold text-white text-xs">
                  ✈
                </div>
                <span className="font-heading font-bold text-sm">Signal Forge Official Channel</span>
              </div>
              <div className="whitespace-pre-wrap leading-relaxed text-sm section-highlight p-4 rounded-xl">
                {pkg.formats.telegramBroadcast}
              </div>
              <div className="text-xs font-mono opacity-60 text-right">09:00 AM IST • Verified</div>
            </div>
          </div>
        )}

        {/* Video Script Storyboard */}
        {activeTab === 'video' && (
          <div className="space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-500 font-bold block pb-1 border-b border-[#f0f1f5] dark:border-[#1f2127]">
              30-Second Short-Form Video Storyboard:
            </span>
            {pkg.formats.videoScript.map((step, i) => (
              <div key={i} className="p-5 rounded-2xl subtle-inset space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold section-highlight px-3 py-1 rounded-full">
                    {step.scene}
                  </span>
                  <span className="text-xs font-mono opacity-60">Duration: ~10s</span>
                </div>
                <p className="text-xs opacity-75 italic section-highlight p-3 rounded-xl">
                  📷 Visual Cue: {step.visualCue}
                </p>
                <p className="font-medium text-sm leading-relaxed">
                  🎙️ Voiceover: &quot;{step.voiceover}&quot;
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Blog Snippet */}
        {activeTab === 'blog' && (
          <div className="space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-purple-500 font-bold block pb-1 border-b border-[#f0f1f5] dark:border-[#1f2127]">
              Technical Briefing:
            </span>
            <div className="p-5 rounded-2xl subtle-inset whitespace-pre-wrap leading-relaxed text-sm">
              {pkg.formats.blogSnippet}
            </div>
          </div>
        )}
      </div>

      {/* Scheduling Action CTA */}
      <div className="p-6 rounded-2xl section-highlight flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <span className="text-sm opacity-80">
          Daily Distribution Slot: <strong className="font-bold">09:00 AM IST (Google Calendar)</strong>
        </span>
        <button
          onClick={() =>
            onSchedule(activeTab === 'linkedin' ? 'linkedin' : activeTab === 'telegram' ? 'telegram' : 'twitter')
          }
          disabled={isScheduling}
          className="py-3.5 px-6 rounded-xl bg-[#141416] dark:bg-white text-white dark:text-black font-bold text-xs transition-all flex items-center gap-2 shadow-xs disabled:opacity-50"
        >
          <Calendar className="w-4 h-4" />
          <span>{isScheduling ? 'Scheduling...' : 'Schedule Automated Post (Swytchcode)'}</span>
        </button>
      </div>
    </div>
  );
}
