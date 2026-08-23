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
      <div className="awwwards-card p-10 text-center text-[#666666] space-y-4 bg-white">
        <Sparkles className="w-8 h-8 text-[#999999] mx-auto" />
        <h3 className="font-heading font-bold text-base text-[#111111] tracking-tight">
          Platform Output Assets
        </h3>
        <p className="text-xs max-w-sm mx-auto text-[#666666] leading-relaxed">
          Paste or select a long-form source on the left and click &quot;Translate &amp; Repurpose Across Channels&quot; to preview tailored social assets.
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
      <div className="flex items-center justify-between pb-3 border-b border-[#dedfe5]">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#777777] font-bold block mb-1">
            Generated Outputs
          </span>
          <h2 className="font-heading font-black text-2xl text-[#111111] tracking-tight">
            Platform Output Assets
          </h2>
        </div>

        <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-xs font-mono font-bold text-emerald-800 shadow-xs">
          <ShieldCheck className="w-4 h-4" />
          <span>{pkg.brandConsistencyScore}% Brand Consistency</span>
        </div>
      </div>

      {/* Active Brand Voice Banner */}
      <div className="p-4 rounded-2xl bg-white border border-[#dedfe5] text-xs flex items-center justify-between shadow-xs">
        <span className="text-[#666666]">Active Brand Persona:</span>
        <span className="font-bold text-[#111111] bg-[#f4f5f8] px-3.5 py-1 rounded-full border border-[#dedfe5]">
          {pkg.brandVoiceLabel}
        </span>
      </div>

      {/* Format Switcher */}
      <div className="flex flex-wrap items-center gap-2 bg-[#e6e8ee]/70 p-2 rounded-2xl border border-[#dcdfe6] text-xs font-semibold">
        <button
          onClick={() => setActiveTab('shorts')}
          className={`flex-1 py-2 px-3.5 rounded-xl flex items-center justify-center gap-2 transition-all ${
            activeTab === 'shorts'
              ? 'bg-white text-[#111111] font-bold shadow-xs border border-[#d4d7e0]'
              : 'text-[#666666] hover:text-[#111111]'
          }`}
        >
          <Video className="w-4 h-4 text-amber-600" />
          <span className="hidden sm:inline">Shorts / Reels Script</span>
        </button>

        <button
          onClick={() => setActiveTab('twitter')}
          className={`flex-1 py-2 px-3.5 rounded-xl flex items-center justify-center gap-2 transition-all ${
            activeTab === 'twitter'
              ? 'bg-white text-[#111111] font-bold shadow-xs border border-[#d4d7e0]'
              : 'text-[#666666] hover:text-[#111111]'
          }`}
        >
          <Share2 className="w-4 h-4" />
          <span className="hidden sm:inline">X / Twitter</span>
        </button>

        <button
          onClick={() => setActiveTab('instagram')}
          className={`flex-1 py-2 px-3.5 rounded-xl flex items-center justify-center gap-2 transition-all ${
            activeTab === 'instagram'
              ? 'bg-white text-[#111111] font-bold shadow-xs border border-[#d4d7e0]'
              : 'text-[#666666] hover:text-[#111111]'
          }`}
        >
          <Camera className="w-4 h-4 text-pink-600" />
          <span className="hidden sm:inline">Instagram</span>
        </button>

        <button
          onClick={() => setActiveTab('blog')}
          className={`flex-1 py-2 px-3.5 rounded-xl flex items-center justify-center gap-2 transition-all ${
            activeTab === 'blog'
              ? 'bg-white text-[#111111] font-bold shadow-xs border border-[#d4d7e0]'
              : 'text-[#666666] hover:text-[#111111]'
          }`}
        >
          <FileText className="w-4 h-4 text-purple-600" />
          <span className="hidden sm:inline">Blog Snippet</span>
        </button>
      </div>

      {/* Output Content Display */}
      <div className="p-5 rounded-2xl bg-white border border-[#dedfe5] text-xs min-h-[240px] max-h-[380px] overflow-y-auto space-y-4 shadow-xs">
        {/* Shorts Script */}
        {activeTab === 'shorts' && (
          <div className="space-y-4">
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-700 font-bold block pb-1 border-b border-[#f0f1f5]">
              YouTube Shorts / Instagram Reels Storyboard:
            </span>
            {pkg.outputs.youtubeShorts.map((step) => (
              <div key={step.sceneNumber} className="p-4 rounded-xl bg-[#fafbfe] border border-[#e8ebf2] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-[#111111] bg-white px-3 py-1 rounded-full border border-[#dedfe5]">
                    Scene {step.sceneNumber} ({step.timeframe})
                  </span>
                </div>
                <p className="text-xs text-[#666666] italic bg-white p-3 rounded-xl border border-[#e8ebf2]">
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
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-[#f0f1f5]">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#888888] font-bold">
                X / Twitter Thread ({pkg.outputs.twitterThread.length} Tweets):
              </span>
              <button
                onClick={() => handleCopy(pkg.outputs.twitterThread.join('\n\n'))}
                className="flex items-center gap-1.5 text-xs text-[#444444] hover:text-[#111111] transition-colors bg-[#f4f5f8] px-3 py-1 rounded-full border border-[#dedfe5] font-semibold"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Thread'}</span>
              </button>
            </div>
            {pkg.outputs.twitterThread.map((tweet, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#fafbfe] border border-[#e8ebf2] space-y-1.5">
                <span className="text-[11px] font-mono text-[#111111] font-bold">Tweet {idx + 1}</span>
                <p className="text-[#222226] whitespace-pre-wrap leading-relaxed text-xs">{tweet}</p>
              </div>
            ))}
          </div>
        )}

        {/* Instagram Caption & Prompt */}
        {activeTab === 'instagram' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-[#f0f1f5]">
              <span className="text-[11px] font-mono uppercase tracking-wider text-pink-700 font-bold">
                Instagram Caption &amp; Visual Card Prompt:
              </span>
              <button
                onClick={() => handleCopy(pkg.outputs.instagramCaption.captionText)}
                className="flex items-center gap-1.5 text-xs text-[#444444] hover:text-[#111111] transition-colors bg-[#f4f5f8] px-3 py-1 rounded-full border border-[#dedfe5] font-semibold"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Caption'}</span>
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#fafbfe] border border-[#e8ebf2] space-y-2.5">
              <span className="text-[10px] font-mono text-[#888888] uppercase font-bold block">Caption Text:</span>
              <p className="text-[#222226] whitespace-pre-wrap leading-relaxed text-xs">
                {pkg.outputs.instagramCaption.captionText}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#dedfe5] space-y-1.5">
              <span className="text-[10px] font-mono text-pink-700 uppercase font-bold block">
                🎨 Visual Generation Prompt:
              </span>
              <p className="text-[#555555] font-mono italic text-xs">
                {pkg.outputs.instagramCaption.visualPrompt}
              </p>
            </div>
          </div>
        )}

        {/* Blog Snippet */}
        {activeTab === 'blog' && (
          <div className="space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-wider text-purple-700 font-bold block pb-1 border-b border-[#f0f1f5]">
              Technical Blog Briefing:
            </span>
            <div className="p-4 rounded-xl bg-[#fafbfe] border border-[#e8ebf2] text-[#222226] whitespace-pre-wrap leading-relaxed text-xs">
              {pkg.outputs.blogSnippet}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
