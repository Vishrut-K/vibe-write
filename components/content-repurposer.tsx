'use client';

import { useState, useRef, useEffect } from 'react';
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
  ThumbsUp,
  MessageCircle,
  Repeat,
  Heart,
  Bookmark,
  ExternalLink,
  X,
  Clock,
} from 'lucide-react';

interface ContentRepurposerProps {
  pkg: ContentRepurposePackage | null;
  onSchedule: (channel: 'twitter' | 'linkedin' | 'telegram') => void;
  isScheduling: boolean;
  scheduledChannels?: string[];
}

export function ContentRepurposer({
  pkg,
  onSchedule,
  isScheduling,
  scheduledChannels = [],
}: ContentRepurposerProps) {
  const [activeTab, setActiveTab] = useState<'twitter' | 'linkedin' | 'telegram' | 'video' | 'blog'>('twitter');
  const [copiedTab, setCopiedTab] = useState<string | null>(null);
  const [copyError, setCopyError] = useState<string | null>(null);
  const [targetChannel, setTargetChannel] = useState<'twitter' | 'linkedin' | 'telegram'>('twitter');
  const [showBlogModal, setShowBlogModal] = useState(false);

  const copyTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleTabChange = (tab: 'twitter' | 'linkedin' | 'telegram' | 'video' | 'blog') => {
    setActiveTab(tab);
    if (tab === 'twitter' || tab === 'linkedin' || tab === 'telegram') {
      setTargetChannel(tab);
    }
  };

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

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

  const handleCopy = async (tabName: string, text: string) => {
    setCopyError(null);
    try {
      if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopiedTab(tabName);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedTab(null), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
      setCopyError('Clipboard access denied');
      setTimeout(() => setCopyError(null), 3000);
    }
  };

  const isChannelAlreadyScheduled = scheduledChannels.includes(targetChannel);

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

      {/* Format Switcher Pills with Distinct Icons & Mobile Readability */}
      <div className="flex flex-wrap items-center gap-2 subtle-inset p-2 rounded-2xl text-xs font-semibold">
        {/* X / Twitter */}
        <button
          onClick={() => handleTabChange('twitter')}
          className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'twitter'
              ? 'section-highlight font-bold shadow-xs'
              : 'opacity-70 hover:opacity-100'
          }`}
        >
          <span className="w-4 h-4 rounded-full bg-[#111111] dark:bg-white text-white dark:text-black flex items-center justify-center font-bold text-[10px]">
            𝕏
          </span>
          <span>X / Twitter</span>
        </button>

        {/* LinkedIn */}
        <button
          onClick={() => handleTabChange('linkedin')}
          className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'linkedin'
              ? 'section-highlight font-bold shadow-xs'
              : 'opacity-70 hover:opacity-100'
          }`}
        >
          <span className="w-4 h-4 rounded bg-[#0077b5] text-white flex items-center justify-center font-bold text-[10px]">
            in
          </span>
          <span>LinkedIn</span>
        </button>

        {/* Telegram */}
        <button
          onClick={() => handleTabChange('telegram')}
          className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'telegram'
              ? 'section-highlight font-bold shadow-xs'
              : 'opacity-70 hover:opacity-100'
          }`}
        >
          <Send className="w-3.5 h-3.5 text-sky-500" />
          <span>Telegram</span>
        </button>

        {/* Video Script */}
        <button
          onClick={() => handleTabChange('video')}
          className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'video'
              ? 'section-highlight font-bold shadow-xs'
              : 'opacity-70 hover:opacity-100'
          }`}
        >
          <Video className="w-3.5 h-3.5 text-amber-500" />
          <span>Video</span>
        </button>

        {/* Blog Snippet */}
        <button
          onClick={() => handleTabChange('blog')}
          className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'blog'
              ? 'section-highlight font-bold shadow-xs'
              : 'opacity-70 hover:opacity-100'
          }`}
        >
          <FileText className="w-3.5 h-3.5 text-purple-500" />
          <span>Blog</span>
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
                onClick={() => handleCopy('twitter', pkg.formats.twitterThread.join('\n\n'))}
                className="flex items-center gap-1.5 text-xs subtle-inset px-3.5 py-1.5 rounded-full font-semibold hover:opacity-80 transition-opacity"
              >
                {copiedTab === 'twitter' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copyError || 'Copy Thread'}</span>
                  </>
                )}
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
                onClick={() => handleCopy('linkedin', pkg.formats.linkedInArticle)}
                className="flex items-center gap-1.5 text-xs subtle-inset px-3.5 py-1.5 rounded-full font-semibold hover:opacity-80 transition-opacity"
              >
                {copiedTab === 'linkedin' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copyError || 'Copy Article'}</span>
                  </>
                )}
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
                onClick={() => handleCopy('telegram', pkg.formats.telegramBroadcast)}
                className="flex items-center gap-1.5 text-xs subtle-inset px-3.5 py-1.5 rounded-full font-semibold hover:opacity-80 transition-opacity"
              >
                {copiedTab === 'telegram' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copyError || 'Copy Broadcast'}</span>
                  </>
                )}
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

        {/* Blog Snippet with Published Article Page Preview Modal */}
        {activeTab === 'blog' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#f0f1f5] dark:border-[#1f2127]">
              <span className="text-xs font-mono uppercase tracking-wider text-purple-500 font-bold">
                Technical Briefing:
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowBlogModal(true)}
                  className="flex items-center gap-1.5 text-xs subtle-inset px-3 py-1 rounded-full font-bold hover:opacity-80 transition-opacity"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Quick Modal</span>
                </button>
                <a
                  href="/article/autonomous-ai-agent-swarms"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 px-3.5 py-1 rounded-full font-bold hover:opacity-80 transition-opacity"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Live Page ↗</span>
                </a>
              </div>
            </div>
            <div className="p-5 rounded-2xl subtle-inset whitespace-pre-wrap leading-relaxed text-sm">
              {pkg.formats.blogSnippet}
            </div>
          </div>
        )}
      </div>

      {/* Scheduling Action Area with Explicit Channel Picker */}
      <div className="p-6 rounded-2xl section-highlight space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-wider text-[#777777] font-bold block">
              Target Distribution Channel:
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setTargetChannel('twitter')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  targetChannel === 'twitter'
                    ? 'bg-[#111111] dark:bg-white text-white dark:text-black shadow-xs'
                    : 'subtle-inset opacity-70 hover:opacity-100'
                }`}
              >
                𝕏 Twitter
              </button>
              <button
                onClick={() => setTargetChannel('linkedin')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  targetChannel === 'linkedin'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'subtle-inset opacity-70 hover:opacity-100'
                }`}
              >
                LinkedIn
              </button>
              <button
                onClick={() => setTargetChannel('telegram')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  targetChannel === 'telegram'
                    ? 'bg-sky-500 text-white shadow-xs'
                    : 'subtle-inset opacity-70 hover:opacity-100'
                }`}
              >
                Telegram
              </button>
            </div>
          </div>

          <div className="text-xs opacity-75 sm:text-right font-mono">
            Slot: <strong className="font-bold">09:00 AM IST</strong> (Daily Fixed)
          </div>
        </div>

        <button
          onClick={() => onSchedule(targetChannel)}
          disabled={isScheduling || isChannelAlreadyScheduled}
          className={`w-full py-4 px-6 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2.5 shadow-xs ${
            isChannelAlreadyScheduled
              ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 cursor-default'
              : 'bg-[#141416] dark:bg-white text-white dark:text-black hover:opacity-90 disabled:opacity-50'
          }`}
        >
          {isScheduling ? (
            <>
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              <span>Scheduling to {targetChannel.toUpperCase()}...</span>
            </>
          ) : isChannelAlreadyScheduled ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Slot Already Registered for {targetChannel.toUpperCase()} (Swytchcode)</span>
            </>
          ) : (
            <>
              <Calendar className="w-4 h-4" />
              <span>Schedule to {targetChannel.toUpperCase()} (Swytchcode Kernel)</span>
            </>
          )}
        </button>
      </div>

      {/* Published Blog Article Page Modal */}
      {showBlogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-[#121316] text-[#111111] dark:text-[#ededf0] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8 border border-[#d8dae0] dark:border-[#282a32] shadow-2xl space-y-6 relative">
            <button
              onClick={() => setShowBlogModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full subtle-inset hover:opacity-70 transition-opacity"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Article Header */}
            <div className="space-y-3 pb-6 border-b border-[#e2e4ea] dark:border-[#22242a]">
              <div className="flex items-center gap-3 text-xs font-mono text-[#777777]">
                <span className="bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full font-bold border border-purple-200 dark:border-purple-800">
                  Engineering Blog
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> 4 min read
                </span>
                <span>•</span>
                <span>Aug 23, 2026</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-heading font-black tracking-tight leading-tight">
                {pkg.trendTitle}
              </h1>

              <div className="flex items-center gap-3 pt-2">
                <div className="w-8 h-8 rounded-full bg-[#111111] dark:bg-white text-white dark:text-black flex items-center justify-center font-bold text-xs">
                  SF
                </div>
                <div className="text-xs">
                  <span className="font-bold block">Signal Forge Editorial Team</span>
                  <span className="text-[#777777] font-mono">Grounded Vector Intelligence</span>
                </div>
              </div>
            </div>

            {/* Article Body */}
            <div className="prose dark:prose-invert max-w-none text-sm sm:text-base leading-relaxed space-y-4 font-normal opacity-90">
              <p className="font-medium text-lg italic bg-[#f7f8fa] dark:bg-[#181a1f] p-5 rounded-2xl border border-[#e8ebf2] dark:border-[#23252d]">
                &quot;{pkg.coreMessage}&quot;
              </p>
              <p>{pkg.formats.blogSnippet}</p>
              <p>
                In production-grade AI systems, relying on ungrounded generation leads to silent failure modes. By coupling vector similarity retrieval directly with Swytchcode tool execution kernels, organizations can enforce strict provenance constraints before any piece of content reaches social media or enterprise channels.
              </p>
            </div>

            {/* Provenance Citations Footer */}
            <div className="pt-6 border-t border-[#e2e4ea] dark:border-[#22242a] space-y-3">
              <span className="text-xs font-mono uppercase font-bold text-[#777777] block">
                Verified Provenance Citations ({pkg.citations.length}):
              </span>
              <div className="space-y-2">
                {pkg.citations.map((cite, i) => (
                  <div key={i} className="p-3.5 rounded-xl subtle-inset text-xs flex items-center justify-between">
                    <div>
                      <span className="font-bold block">{cite.sourceName}</span>
                      <span className="opacity-70 text-[11px]">{cite.claim}</span>
                    </div>
                    <a
                      href={cite.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-purple-600 dark:text-purple-400 font-bold hover:underline ml-3 shrink-0"
                    >
                      View Source ↗
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Close CTA */}
            <button
              onClick={() => setShowBlogModal(false)}
              className="w-full py-3.5 rounded-2xl bg-[#141416] dark:bg-white text-white dark:text-black font-bold text-xs hover:opacity-90 transition-opacity"
            >
              Close Article Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
