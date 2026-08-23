'use client';

import { useState, useRef, useEffect } from 'react';
import { RepurposedOutputPackage } from '@/lib/types/brand-repurposer';
import {
  Sparkles,
  Video,
  Camera,
  FileText,
  Copy,
  Check,
  ShieldCheck,
  ExternalLink,
  X,
  Clock,
} from 'lucide-react';

interface RepurposedStudioOutputProps {
  pkg: RepurposedOutputPackage | null;
}

export function RepurposedStudioOutput({ pkg }: RepurposedStudioOutputProps) {
  const [activeTab, setActiveTab] = useState<'shorts' | 'twitter' | 'instagram' | 'blog'>('shorts');
  const [copiedTab, setCopiedTab] = useState<string | null>(null);
  const [copyError, setCopyError] = useState<string | null>(null);
  const [showBlogModal, setShowBlogModal] = useState(false);

  const copyTimerRef = useRef<NodeJS.Timeout | null>(null);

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
          Platform Output Assets
        </h3>
        <p className="text-sm max-w-sm mx-auto opacity-70 leading-relaxed">
          Paste or select a long-form source on the left and click &quot;Translate &amp; Repurpose Across Channels&quot; to preview tailored social assets.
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

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#dedfe5] dark:border-[#25272e]">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#777777] font-bold block mb-1">
            Generated Outputs
          </span>
          <h2 className="font-heading font-black text-3xl tracking-tight">
            Platform Output Assets
          </h2>
        </div>

        <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300 shadow-xs">
          <ShieldCheck className="w-4 h-4" />
          <span>{pkg.brandConsistencyScore}% Brand Consistency</span>
        </div>
      </div>

      {/* Active Brand Voice Banner */}
      <div className="p-5 rounded-2xl section-highlight text-sm flex items-center justify-between shadow-xs">
        <span className="opacity-75">Active Brand Persona:</span>
        <span className="font-bold subtle-inset px-4 py-1.5 rounded-full">
          {pkg.brandVoiceLabel}
        </span>
      </div>

      {/* Format Switcher */}
      <div className="flex flex-wrap items-center gap-2 subtle-inset p-2 rounded-2xl text-xs font-semibold">
        <button
          onClick={() => setActiveTab('shorts')}
          className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
            activeTab === 'shorts'
              ? 'section-highlight font-bold shadow-xs'
              : 'opacity-70 hover:opacity-100'
          }`}
        >
          <Video className="w-4 h-4 text-amber-500" />
          <span>Shorts / Reels</span>
        </button>

        <button
          onClick={() => setActiveTab('twitter')}
          className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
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

        <button
          onClick={() => setActiveTab('instagram')}
          className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
            activeTab === 'instagram'
              ? 'section-highlight font-bold shadow-xs'
              : 'opacity-70 hover:opacity-100'
          }`}
        >
          <Camera className="w-4 h-4 text-pink-500" />
          <span>Instagram</span>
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
          <span>Blog Brief</span>
        </button>
      </div>

      {/* Output Content Display */}
      <div className="p-6 rounded-2xl editorial-card text-sm min-h-[260px] max-h-[400px] overflow-y-auto space-y-4 shadow-xs">
        {/* Shorts Script */}
        {activeTab === 'shorts' && (
          <div className="space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-500 font-bold block pb-1 border-b border-[#f0f1f5] dark:border-[#1f2127]">
              YouTube Shorts / Instagram Reels Storyboard:
            </span>
            {pkg.outputs.youtubeShorts.map((step) => (
              <div key={step.sceneNumber} className="p-5 rounded-2xl subtle-inset space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold section-highlight px-3 py-1 rounded-full">
                    Scene {step.sceneNumber} ({step.timeframe})
                  </span>
                </div>
                <p className="text-xs opacity-75 italic section-highlight p-3 rounded-xl">
                  📷 Visual Prompt: {step.visualPrompt}
                </p>
                <p className="font-medium text-sm leading-relaxed">
                  🎙️ Voiceover Script: &quot;{step.voiceoverScript}&quot;
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Twitter Thread */}
        {activeTab === 'twitter' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-[#f0f1f5] dark:border-[#1f2127]">
              <span className="text-xs font-mono uppercase tracking-wider text-[#888888] font-bold">
                X / Twitter Thread ({pkg.outputs.twitterThread.length} Tweets):
              </span>
              <button
                onClick={() => handleCopy('twitter', pkg.outputs.twitterThread.join('\n\n'))}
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
            {pkg.outputs.twitterThread.map((tweet, idx) => (
              <div key={idx} className="p-5 rounded-2xl subtle-inset space-y-2">
                <span className="text-xs font-mono font-bold">Tweet {idx + 1}</span>
                <p className="whitespace-pre-wrap leading-relaxed text-sm">{tweet}</p>
              </div>
            ))}
          </div>
        )}

        {/* Instagram Caption & Prompt */}
        {activeTab === 'instagram' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-[#f0f1f5] dark:border-[#1f2127]">
              <span className="text-xs font-mono uppercase tracking-wider text-pink-500 font-bold">
                Instagram Caption &amp; Visual Card Prompt:
              </span>
              <button
                onClick={() => handleCopy('instagram', pkg.outputs.instagramCaption.captionText)}
                className="flex items-center gap-1.5 text-xs subtle-inset px-3.5 py-1.5 rounded-full font-semibold hover:opacity-80 transition-opacity"
              >
                {copiedTab === 'instagram' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copyError || 'Copy Caption'}</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-5 rounded-2xl subtle-inset space-y-3">
              <span className="text-xs font-mono opacity-60 uppercase font-bold block">Caption Text:</span>
              <p className="whitespace-pre-wrap leading-relaxed text-sm">
                {pkg.outputs.instagramCaption.captionText}
              </p>
            </div>

            <div className="p-5 rounded-2xl section-highlight space-y-2">
              <span className="text-xs font-mono text-pink-500 uppercase font-bold block">
                🎨 Visual Generation Prompt:
              </span>
              <p className="font-mono italic text-xs opacity-75">
                {pkg.outputs.instagramCaption.visualPrompt}
              </p>
            </div>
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
              {pkg.outputs.blogSnippet}
            </div>
          </div>
        )}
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
                  Brand Blog Publication
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> 3 min read
                </span>
                <span>•</span>
                <span>Persona: {pkg.brandVoiceLabel}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-heading font-black tracking-tight leading-tight">
                {pkg.sourceTitle}
              </h1>
            </div>

            {/* Article Body */}
            <div className="prose dark:prose-invert max-w-none text-sm sm:text-base leading-relaxed space-y-4 font-normal opacity-90">
              <p className="font-medium text-base bg-[#f7f8fa] dark:bg-[#181a1f] p-5 rounded-2xl border border-[#e8ebf2] dark:border-[#23252d]">
                {pkg.outputs.blogSnippet}
              </p>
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
