'use client';

import { useState } from 'react';
import { RepurposedOutputPackage } from '@/lib/types/brand-repurposer';
import {
  Sparkles,
  Video,
  Share2,
  Camera,
  FileText,
  Copy,
  Check,
  ShieldCheck,
} from 'lucide-react';


interface RepurposedStudioOutputProps {
  pkg: RepurposedOutputPackage | null;
}

export function RepurposedStudioOutput({ pkg }: RepurposedStudioOutputProps) {
  const [activeTab, setActiveTab] = useState<'shorts' | 'twitter' | 'instagram' | 'blog'>('shorts');
  const [copied, setCopied] = useState(false);

  if (!pkg) {
    return (
      <div className="linear-card p-8 text-center text-[#8a8f98] space-y-3">
        <Sparkles className="w-6 h-6 text-[#626875] mx-auto" />
        <h3 className="font-medium text-[#f7f8f8] text-sm">2. PS2 Repurposed Studio Output</h3>
        <p className="text-xs max-w-xs mx-auto text-[#8a8f98]">
          Paste or select a long-form source on the left and click &quot;Translate Content Across Platforms&quot; to see brand-aligned social assets.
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
            <h2 className="font-semibold text-[#f7f8f8] text-sm tracking-tight">
              2. Brand-Adapted Social Assets
            </h2>
            <p className="text-xs text-[#8a8f98]">
              Repurposed from &quot;{pkg.sourceTitle}&quot;
            </p>
          </div>
        </div>

        {/* Brand Consistency Score */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#5e6ad2]/10 border border-[#5e6ad2]/20 text-xs font-mono text-[#5e6ad2] font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{pkg.brandConsistencyScore}% Brand Consistency</span>
        </div>
      </div>

      {/* Active Brand Voice Banner */}
      <div className="p-2.5 rounded-lg bg-[#141519] border border-[#22242a] text-xs flex items-center justify-between">
        <span className="text-[#8a8f98]">Target Brand Voice:</span>
        <span className="font-semibold text-[#5e6ad2] bg-[#5e6ad2]/10 px-2 py-0.5 rounded border border-[#5e6ad2]/20">
          {pkg.brandVoiceLabel}
        </span>
      </div>

      {/* Format Tabs */}
      <div className="flex items-center gap-1 bg-[#101114] p-1 rounded-lg border border-[#22242a] text-xs">
        <button
          onClick={() => setActiveTab('shorts')}
          className={`flex-1 py-1.5 px-2.5 rounded-md flex items-center justify-center gap-1.5 font-medium transition-all ${
            activeTab === 'shorts'
              ? 'bg-[#191a20] text-[#f7f8f8] border border-[#2e303a]'
              : 'text-[#8a8f98] hover:text-[#f7f8f8]'
          }`}
        >
          <Video className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">Shorts / Reels Script</span>
        </button>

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
          onClick={() => setActiveTab('instagram')}
          className={`flex-1 py-1.5 px-2.5 rounded-md flex items-center justify-center gap-1.5 font-medium transition-all ${
            activeTab === 'instagram'
              ? 'bg-[#191a20] text-[#f7f8f8] border border-[#2e303a]'
              : 'text-[#8a8f98] hover:text-[#f7f8f8]'
          }`}
        >
          <Camera className="w-3.5 h-3.5 text-pink-400" />

          <span className="hidden sm:inline">Instagram</span>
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

      {/* Output Content Display */}
      <div className="p-4 rounded-lg bg-[#121317] border border-[#22242a] text-xs min-h-[240px] max-h-[380px] overflow-y-auto space-y-3">
        {/* Shorts Script */}
        {activeTab === 'shorts' && (
          <div className="space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-semibold block pb-1 border-b border-[#1e2026]">
              YouTube Shorts / Instagram Reels Script:
            </span>
            {pkg.outputs.youtubeShorts.map((step) => (
              <div key={step.sceneNumber} className="p-3 rounded-lg bg-[#16171d] border border-[#22242a] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-semibold text-[#5e6ad2] bg-[#5e6ad2]/10 px-2 py-0.5 rounded border border-[#5e6ad2]/20">
                    Scene {step.sceneNumber} ({step.timeframe})
                  </span>
                </div>
                <p className="text-[11px] text-[#8a8f98] italic bg-[#121317] p-2 rounded border border-[#22242a]">
                  📷 Visual Prompt: {step.visualPrompt}
                </p>
                <p className="text-[#f7f8f8] font-medium text-xs leading-relaxed">
                  🎙️ Voiceover Script: &quot;{step.voiceoverScript}&quot;
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Twitter Thread */}
        {activeTab === 'twitter' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#1e2026]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#5e6ad2] font-semibold">
                X / Twitter Thread ({pkg.outputs.twitterThread.length} Tweets):
              </span>
              <button
                onClick={() => handleCopy(pkg.outputs.twitterThread.join('\n\n'))}
                className="flex items-center gap-1 text-[11px] text-[#8a8f98] hover:text-[#f7f8f8] transition-colors bg-[#171820] px-2 py-0.5 rounded border border-[#262832]"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Thread'}</span>
              </button>
            </div>
            {pkg.outputs.twitterThread.map((tweet, idx) => (
              <div key={idx} className="p-3.5 rounded-lg bg-[#16171d] border border-[#22242a] space-y-1">
                <span className="text-[10px] font-mono text-[#5e6ad2] font-semibold">Tweet {idx + 1}</span>
                <p className="text-[#d0d4dc] whitespace-pre-wrap leading-relaxed">{tweet}</p>
              </div>
            ))}
          </div>
        )}

        {/* Instagram Caption & Prompt */}
        {activeTab === 'instagram' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#1e2026]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-pink-400 font-semibold">
                Instagram Post &amp; Visual Card Prompt:
              </span>
              <button
                onClick={() => handleCopy(pkg.outputs.instagramCaption.captionText)}
                className="flex items-center gap-1 text-[11px] text-[#8a8f98] hover:text-[#f7f8f8] transition-colors bg-[#171820] px-2 py-0.5 rounded border border-[#262832]"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Caption'}</span>
              </button>
            </div>

            <div className="p-3.5 rounded-lg bg-[#16171d] border border-[#22242a] space-y-2">
              <span className="text-[10px] font-mono text-[#626875] uppercase font-bold block">Caption Text:</span>
              <p className="text-[#d0d4dc] whitespace-pre-wrap leading-relaxed">
                {pkg.outputs.instagramCaption.captionText}
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-[#16171d] border border-[#22242a] space-y-1">
              <span className="text-[10px] font-mono text-pink-400 uppercase font-bold block">
                🎨 Midjourney / DALL-E Visual Card Prompt:
              </span>
              <p className="text-[#8a8f98] font-mono italic text-[11px]">
                {pkg.outputs.instagramCaption.visualPrompt}
              </p>
            </div>
          </div>
        )}

        {/* Blog Snippet */}
        {activeTab === 'blog' && (
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 font-semibold block pb-1 border-b border-[#1e2026]">
              Condensed Blog Snippet:
            </span>
            <div className="p-3.5 rounded-lg bg-[#16171d] border border-[#22242a] text-[#d0d4dc] whitespace-pre-wrap leading-relaxed text-xs">
              {pkg.outputs.blogSnippet}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
