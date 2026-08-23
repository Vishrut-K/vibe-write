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
  theme: 'dark' | 'light';
}

export function ContentRepurposer({ pkg, onSchedule, isScheduling, theme }: ContentRepurposerProps) {
  const [activeTab, setActiveTab] = useState<'twitter' | 'linkedin' | 'telegram' | 'video' | 'blog'>('twitter');
  const [tone, setTone] = useState<'technical' | 'viral' | 'executive'>('technical');
  const [copied, setCopied] = useState(false);
  const isDark = theme === 'dark';

  if (!pkg) {
    return (
      <div className="impeccable-card rounded-2xl p-8 text-center text-body space-y-3">
        <Sparkles className="w-8 h-8 opacity-40 mx-auto" />
        <h3 className="font-semibold text-heading text-sm">3. Multi-Format Content Studio</h3>
        <p className="text-xs max-w-xs mx-auto text-body">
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
    <div className="impeccable-card rounded-2xl p-5 space-y-4">
      {/* Header */}
      <div
        className={`flex items-center justify-between pb-3 border-b ${
          isDark ? 'border-white/10' : 'border-[#d2c6b4]/80'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div
            className={`p-2 rounded-xl border ${
              isDark
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                : 'bg-[#c85a32]/10 text-[#c85a32] border-[#c85a32]/30'
            }`}
          >
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-bold text-heading text-sm tracking-tight">3. Multi-Format Content Studio</h2>
            <p className="text-xs text-body">Repurposed via Swytchcode OpenAI (Trial 1 &amp; PS2 Ready)</p>
          </div>
        </div>

        <div
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono font-bold ${
            isDark
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
              : 'bg-emerald-100 border-emerald-300 text-emerald-900'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{pkg.groundingScore}% Verified</span>
        </div>
      </div>

      {/* Brand Persona Selector */}
      <div
        className={`flex flex-wrap items-center justify-between p-2.5 rounded-xl border text-xs gap-2 ${
          isDark
            ? 'bg-[#08090a]/80 border-white/10'
            : 'bg-[#f5f0e6]/90 border-[#d2c6b4]'
        }`}
      >
        <span className="text-body text-[10px] font-mono uppercase tracking-wider font-semibold">
          Brand Persona Voice:
        </span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setTone('technical')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
              tone === 'technical'
                ? isDark
                  ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                  : 'bg-[#c85a32]/20 text-[#c85a32] border border-[#c85a32]/40 font-bold'
                : 'text-body hover:text-heading'
            }`}
          >
            Technical &amp; Confident
          </button>
          <button
            onClick={() => setTone('viral')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
              tone === 'viral'
                ? isDark
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  : 'bg-amber-100 text-amber-900 border border-amber-300 font-bold'
                : 'text-body hover:text-heading'
            }`}
          >
            Viral &amp; Punchy
          </button>
          <button
            onClick={() => setTone('executive')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
              tone === 'executive'
                ? isDark
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  : 'bg-blue-100 text-blue-900 border border-blue-300 font-bold'
                : 'text-body hover:text-heading'
            }`}
          >
            Executive Briefing
          </button>
        </div>
      </div>

      {/* Grounded Thesis */}
      <div
        className={`p-3.5 rounded-xl border text-xs space-y-1 ${
          isDark
            ? 'bg-[#08090a]/80 border-white/10'
            : 'bg-[#f5f0e6]/90 border-[#d2c6b4]'
        }`}
      >
        <span
          className={`text-[10px] font-mono uppercase tracking-wider font-bold ${
            isDark ? 'text-amber-400' : 'text-[#c85a32]'
          }`}
        >
          Grounded Core Thesis:
        </span>
        <p className="text-heading font-medium italic">{pkg.coreMessage}</p>
      </div>

      {/* Repurpose Format Tabs */}
      <div
        className={`flex flex-wrap items-center gap-1 p-1 rounded-xl border text-xs ${
          isDark
            ? 'bg-[#08090a] border-white/10'
            : 'bg-[#f5f0e6] border-[#d2c6b4]'
        }`}
      >
        <button
          onClick={() => setActiveTab('twitter')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-semibold transition-all ${
            activeTab === 'twitter'
              ? isDark
                ? 'bg-[#0f1012] text-sky-400 border border-white/10'
                : 'bg-[#fcfaf5] text-sky-700 border border-[#d2c6b4] shadow-sm font-bold'
              : 'text-body hover:text-heading'
          }`}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">X / Twitter</span>
        </button>

        <button
          onClick={() => setActiveTab('linkedin')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-semibold transition-all ${
            activeTab === 'linkedin'
              ? isDark
                ? 'bg-[#0f1012] text-blue-400 border border-white/10'
                : 'bg-[#fcfaf5] text-blue-700 border border-[#d2c6b4] shadow-sm font-bold'
              : 'text-body hover:text-heading'
          }`}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">LinkedIn</span>
        </button>

        <button
          onClick={() => setActiveTab('telegram')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-semibold transition-all ${
            activeTab === 'telegram'
              ? isDark
                ? 'bg-[#0f1012] text-cyan-400 border border-white/10'
                : 'bg-[#fcfaf5] text-teal-700 border border-[#d2c6b4] shadow-sm font-bold'
              : 'text-body hover:text-heading'
          }`}
        >
          <Send className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Telegram</span>
        </button>

        <button
          onClick={() => setActiveTab('video')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-semibold transition-all ${
            activeTab === 'video'
              ? isDark
                ? 'bg-[#0f1012] text-orange-400 border border-white/10'
                : 'bg-[#fcfaf5] text-[#c85a32] border border-[#d2c6b4] shadow-sm font-bold'
              : 'text-body hover:text-heading'
          }`}
        >
          <Video className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Video Script</span>
        </button>

        <button
          onClick={() => setActiveTab('blog')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center gap-1.5 font-semibold transition-all ${
            activeTab === 'blog'
              ? isDark
                ? 'bg-[#0f1012] text-purple-400 border border-white/10'
                : 'bg-[#fcfaf5] text-purple-800 border border-[#d2c6b4] shadow-sm font-bold'
              : 'text-body hover:text-heading'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Blog Snippet</span>
        </button>
      </div>

      {/* Humanized Live Social Card Previews */}
      <div
        className={`p-4 rounded-xl border text-xs min-h-[240px] max-h-[380px] overflow-y-auto space-y-3 relative ${
          isDark
            ? 'bg-[#08090a]/90 border-white/10'
            : 'bg-[#f7f4ed] border-[#e2d9ca]'
        }`}
      >
        {/* X / Twitter Preview */}
        {activeTab === 'twitter' && (
          <div className="space-y-3">
            <div
              className={`flex justify-between items-center pb-2 border-b ${
                isDark ? 'border-white/10' : 'border-[#d2c6b4]'
              }`}
            >
              <span className="text-[10px] font-mono uppercase tracking-wider text-sky-500 font-bold">
                X / Twitter Card Preview:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.twitterThread.join('\n\n'))}
                className={`flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-md border transition-colors ${
                  isDark
                    ? 'text-slate-400 hover:text-slate-200 bg-[#0f1012] border-white/10'
                    : 'text-[#57534e] hover:text-[#1c1917] bg-[#fcfaf5] border-[#d2c6b4]'
                }`}
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Thread'}</span>
              </button>
            </div>

            {pkg.formats.twitterThread.map((tweet, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border space-y-2 ${
                  isDark
                    ? 'bg-[#0f1012]/80 border-white/10'
                    : 'bg-[#fcfaf5] border-[#e2d9ca]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-400 to-blue-600 flex items-center justify-center font-bold text-slate-950 text-xs">
                    SF
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-heading text-xs">Signal Forge</span>
                      <span className="text-sky-400 text-[10px]">✓</span>
                    </div>
                    <span className="text-[10px] text-body font-mono">@SignalForgeAI</span>
                  </div>
                </div>
                <p className="text-heading whitespace-pre-wrap leading-relaxed">{tweet}</p>

                {/* Tweet Action Bar */}
                <div
                  className={`flex items-center justify-between text-body text-[11px] pt-2 border-t font-mono ${
                    isDark ? 'border-white/5' : 'border-[#e7dfd3]'
                  }`}
                >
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
            <div
              className={`flex justify-between items-center pb-2 border-b ${
                isDark ? 'border-white/10' : 'border-[#d2c6b4]'
              }`}
            >
              <span className="text-[10px] font-mono uppercase tracking-wider text-blue-500 font-bold">
                LinkedIn Article Preview:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.linkedInArticle)}
                className={`flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-md border transition-colors ${
                  isDark
                    ? 'text-slate-400 hover:text-slate-200 bg-[#0f1012] border-white/10'
                    : 'text-[#57534e] hover:text-[#1c1917] bg-[#fcfaf5] border-[#d2c6b4]'
                }`}
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Article'}</span>
              </button>
            </div>

            <div
              className={`p-4 rounded-xl border space-y-3 ${
                isDark
                  ? 'bg-[#0f1012]/80 border-white/10'
                  : 'bg-[#fcfaf5] border-[#e2d9ca]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-xs">
                  in
                </div>
                <div>
                  <h4 className="font-bold text-heading text-xs">Signal Forge Publications</h4>
                  <p className="text-[10px] text-body">Autonomous Content Intelligence • 1m ago</p>
                </div>
              </div>

              <div className="text-heading whitespace-pre-wrap leading-relaxed text-xs">
                {pkg.formats.linkedInArticle}
              </div>

              {/* LinkedIn Reaction Bar */}
              <div
                className={`flex items-center justify-between text-body text-[11px] pt-3 border-t font-medium ${
                  isDark ? 'border-white/5' : 'border-[#e7dfd3]'
                }`}
              >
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
            <div
              className={`flex justify-between items-center pb-2 border-b ${
                isDark ? 'border-white/10' : 'border-[#d2c6b4]'
              }`}
            >
              <span className="text-[10px] font-mono uppercase tracking-wider text-teal-600 font-bold">
                Telegram Channel Preview:
              </span>
              <button
                onClick={() => handleCopy(pkg.formats.telegramBroadcast)}
                className={`flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-md border transition-colors ${
                  isDark
                    ? 'text-slate-400 hover:text-slate-200 bg-[#0f1012] border-white/10'
                    : 'text-[#57534e] hover:text-[#1c1917] bg-[#fcfaf5] border-[#d2c6b4]'
                }`}
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Broadcast'}</span>
              </button>
            </div>

            <div
              className={`p-4 rounded-xl border space-y-2 relative ${
                isDark
                  ? 'bg-[#0f1012]/90 border-cyan-500/30'
                  : 'bg-[#fcfaf5] border-teal-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-cyan-500 flex items-center justify-center font-bold text-slate-950 text-xs">
                  ✈
                </div>
                <span className="font-bold text-heading text-xs">Signal Forge Official Channel</span>
              </div>
              <div
                className={`whitespace-pre-wrap leading-relaxed text-xs p-3 rounded-lg border ${
                  isDark
                    ? 'text-slate-200 bg-[#08090a]/60 border-white/5'
                    : 'text-[#1c1917] bg-[#f5f0e6] border-[#e7dfd3]'
                }`}
              >
                {pkg.formats.telegramBroadcast}
              </div>
              <div className="text-[10px] font-mono text-body text-right">09:00 AM IST • Verified</div>
            </div>
          </div>
        )}

        {/* Video Script Storyboard Preview */}
        {activeTab === 'video' && (
          <div className="space-y-3">
            <span
              className={`text-[10px] font-mono uppercase tracking-wider font-bold block pb-1 border-b ${
                isDark
                  ? 'text-orange-400 border-white/10'
                  : 'text-[#c85a32] border-[#d2c6b4]'
              }`}
            >
              30-Second Short-Form Video Storyboard (PS2 Ready):
            </span>
            {pkg.formats.videoScript.map((step, i) => (
              <div
                key={i}
                className={`p-3.5 rounded-xl border space-y-2 ${
                  isDark
                    ? 'bg-[#0f1012]/80 border-white/10'
                    : 'bg-[#fcfaf5] border-[#e2d9ca]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                      isDark
                        ? 'text-orange-400 bg-orange-500/10 border-orange-500/20'
                        : 'text-[#c85a32] bg-[#c85a32]/10 border-[#c85a32]/30'
                    }`}
                  >
                    {step.scene}
                  </span>
                  <span className="text-[10px] font-mono text-body">Duration: ~10s</span>
                </div>
                <p
                  className={`text-[11px] italic p-2 rounded-lg border ${
                    isDark
                      ? 'text-slate-400 bg-[#08090a] border-white/5'
                      : 'text-[#57534e] bg-[#f5f0e6] border-[#e7dfd3]'
                  }`}
                >
                  📷 Visual Cue: {step.visualCue}
                </p>
                <p className="text-heading font-semibold text-xs leading-relaxed">
                  🎙️ Voiceover: &quot;{step.voiceover}&quot;
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Blog Snippet Preview */}
        {activeTab === 'blog' && (
          <div className="space-y-2">
            <span
              className={`text-[10px] font-mono uppercase tracking-wider font-bold block pb-1 border-b ${
                isDark
                  ? 'text-purple-400 border-white/10'
                  : 'text-purple-800 border-[#d2c6b4]'
              }`}
            >
              Technical Blog Briefing:
            </span>
            <div
              className={`p-4 rounded-xl border whitespace-pre-wrap leading-relaxed text-xs ${
                isDark
                  ? 'bg-[#0f1012]/80 border-white/10 text-slate-200'
                  : 'bg-[#fcfaf5] border-[#e2d9ca] text-[#1c1917]'
              }`}
            >
              {pkg.formats.blogSnippet}
            </div>
          </div>
        )}
      </div>

      {/* Scheduling Action */}
      <div
        className={`pt-2 flex items-center justify-between border-t ${
          isDark ? 'border-white/10' : 'border-[#d2c6b4]/80'
        }`}
      >
        <span className="text-xs text-body">
          Daily Fixed Slot: <strong className="text-heading font-semibold">09:00 AM IST</strong>
        </span>
        <button
          onClick={() =>
            onSchedule(activeTab === 'linkedin' ? 'linkedin' : activeTab === 'telegram' ? 'telegram' : 'twitter')
          }
          disabled={isScheduling}
          className={`py-2.5 px-4 rounded-xl font-bold text-xs shadow-lg transition-all flex items-center gap-1.5 disabled:opacity-50 ${
            isDark
              ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'
              : 'bg-emerald-700 hover:bg-emerald-800 text-[#f5f0e6] shadow-emerald-700/20'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>{isScheduling ? 'Scheduling Slot...' : 'Schedule Fixed Daily Post (Swytchcode)'}</span>
        </button>
      </div>
    </div>
  );
}
