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
      <div className="awwwards-card p-8 text-center text-[#666666] space-y-3 bg-white">
        <Sparkles className="w-6 h-6 text-[#999999] mx-auto" />
        <h3 className="font-heading font-bold text-sm text-[#111111] uppercase tracking-tight">
          02 / Studio Assets
        </h3>
        <p className="text-xs max-w-xs mx-auto text-[#666666]">
          Paste or select a long-form source on the left and click &quot;Translate Content Across Platforms&quot; to see brand-adapted social assets.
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
            02 / ADAPTED ASSETS
          </span>
          <h2 className="font-heading font-black text-xl text-[#111111] uppercase tracking-tight">
            Brand Assets
          </h2>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-xs font-mono font-bold text-emerald-800 shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{pkg.brandConsistencyScore}% Brand Consistency</span>
        </div>
      </div>

      {/* Active Brand Voice Banner */}
      <div className="p-3 rounded-xl bg-white border border-[#dedede] text-xs flex items-center justify-between shadow-xs">
        <span className="text-[#666666]">Target Brand Persona:</span>
        <span className="font-bold text-[#111111] bg-[#f4f4f4] px-3 py-0.5 rounded-full border border-[#dedede]">
          {pkg.brandVoiceLabel}
        </span>
      </div>

      {/* Format Switcher */}
      <div className="flex flex-wrap items-center gap-1.5 bg-[#dedede]/50 p-1.5 rounded-xl border border-[#dedede] text-xs font-medium">
        <button
          onClick={() => setActiveTab('shorts')}
          className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'shorts'
              ? 'bg-white text-[#111111] font-bold shadow-xs border border-[#dedede]'
              : 'text-[#555555] hover:text-[#111111]'
          }`}
        >
          <Video className="w-3.5 h-3.5 text-amber-600" />
          <span className="hidden sm:inline">Shorts / Reels Script</span>
        </button>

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
          onClick={() => setActiveTab('instagram')}
          className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'instagram'
              ? 'bg-white text-[#111111] font-bold shadow-xs border border-[#dedede]'
              : 'text-[#555555] hover:text-[#111111]'
          }`}
        >
          <Camera className="w-3.5 h-3.5 text-pink-600" />
          <span className="hidden sm:inline">Instagram</span>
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

      {/* Output Content Display */}
      <div className="p-4 rounded-2xl bg-white border border-[#dedede] text-xs min-h-[240px] max-h-[380px] overflow-y-auto space-y-3 shadow-xs">
        {/* Shorts Script */}
        {activeTab === 'shorts' && (
          <div className="space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-700 font-bold block pb-1 border-b border-[#f0f0f0]">
              YouTube Shorts / Instagram Reels Script:
            </span>
            {pkg.outputs.youtubeShorts.map((step) => (
              <div key={step.sceneNumber} className="p-3.5 rounded-xl bg-[#fafafa] border border-[#e8e8e8] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-[#111111] bg-white px-2.5 py-0.5 rounded-full border border-[#dedede]">
                    Scene {step.sceneNumber} ({step.timeframe})
                  </span>
                </div>
                <p className="text-[11px] text-[#666666] italic bg-white p-2.5 rounded-lg border border-[#e8e8e8]">
                  📷 Visual Prompt: {step.visualPrompt}
                </p>
                <p className="text-[#111111] font-medium text-xs leading-relaxed">
                  🎙️ Voiceover Script: &quot;{step.voiceoverScript}&quot;
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Twitter Thread */}
        {activeTab === 'twitter' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#f0f0f0]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#888888] font-bold">
                X / Twitter Thread ({pkg.outputs.twitterThread.length} Tweets):
              </span>
              <button
                onClick={() => handleCopy(pkg.outputs.twitterThread.join('\n\n'))}
                className="flex items-center gap-1 text-[11px] text-[#444444] hover:text-[#111111] transition-colors bg-[#f4f4f4] px-2.5 py-0.5 rounded-full border border-[#dedede]"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Thread'}</span>
              </button>
            </div>
            {pkg.outputs.twitterThread.map((tweet, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#fafafa] border border-[#e8e8e8] space-y-1">
                <span className="text-[10px] font-mono text-[#111111] font-bold">Tweet {idx + 1}</span>
                <p className="text-[#222222] whitespace-pre-wrap leading-relaxed">{tweet}</p>
              </div>
            ))}
          </div>
        )}

        {/* Instagram Caption & Prompt */}
        {activeTab === 'instagram' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#f0f0f0]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-pink-700 font-bold">
                Instagram Post &amp; Visual Card Prompt:
              </span>
              <button
                onClick={() => handleCopy(pkg.outputs.instagramCaption.captionText)}
                className="flex items-center gap-1 text-[11px] text-[#444444] hover:text-[#111111] transition-colors bg-[#f4f4f4] px-2.5 py-0.5 rounded-full border border-[#dedede]"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Caption'}</span>
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-[#fafafa] border border-[#e8e8e8] space-y-2">
              <span className="text-[10px] font-mono text-[#888888] uppercase font-bold block">Caption Text:</span>
              <p className="text-[#222222] whitespace-pre-wrap leading-relaxed">
                {pkg.outputs.instagramCaption.captionText}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#dedede] space-y-1">
              <span className="text-[10px] font-mono text-pink-700 uppercase font-bold block">
                🎨 Midjourney / DALL-E Visual Card Prompt:
              </span>
              <p className="text-[#555555] font-mono italic text-[11px]">
                {pkg.outputs.instagramCaption.visualPrompt}
              </p>
            </div>
          </div>
        )}

        {/* Blog Snippet */}
        {activeTab === 'blog' && (
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-purple-700 font-bold block pb-1 border-b border-[#f0f0f0]">
              Condensed Blog Snippet:
            </span>
            <div className="p-3.5 rounded-xl bg-[#fafafa] border border-[#e8e8e8] text-[#222222] whitespace-pre-wrap leading-relaxed text-xs">
              {pkg.outputs.blogSnippet}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
