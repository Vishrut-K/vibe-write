'use client';

import { useState } from 'react';
import { BrandVoice, LongFormSample } from '@/lib/types/brand-repurposer';
import { SampleTranscripts } from '@/lib/data/sample-transcripts';
import { Sparkles, Sliders, ArrowRight } from 'lucide-react';

interface BrandSourceInputProps {
  onRepurpose: (text: string, title: string, voice: BrandVoice) => void;
  isTranslating: boolean;
}

export function BrandSourceInput({ onRepurpose, isTranslating }: BrandSourceInputProps) {
  const samples = SampleTranscripts.getSamples();
  const [selectedSampleId, setSelectedSampleId] = useState<string>(samples[0].id);
  const [customText, setCustomText] = useState<string>(samples[0].fullText);
  const [sourceTitle, setSourceTitle] = useState<string>(samples[0].title);
  const [selectedVoice, setSelectedVoice] = useState<BrandVoice>('technical');

  const handleSelectSample = (sample: LongFormSample) => {
    setSelectedSampleId(sample.id);
    setCustomText(sample.fullText);
    setSourceTitle(sample.title);
  };

  const handleRunTranslation = () => {
    if (!customText.trim()) return;
    onRepurpose(customText, sourceTitle, selectedVoice);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#dedfe5]">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#777777] font-bold block mb-1">
            Input Management
          </span>
          <h2 className="font-heading font-black text-2xl text-[#111111] tracking-tight">
            Source Document Ingestion
          </h2>
        </div>
        <span className="text-xs font-mono font-bold text-[#111111] bg-white border border-[#dedfe5] px-3.5 py-1.5 rounded-full shadow-xs">
          Studio Mode
        </span>
      </div>

      {/* Preset Samples Selector */}
      <div className="space-y-2.5">
        <label className="text-[11px] font-mono uppercase tracking-wider text-[#777777] font-bold block">
          Preset Sample Documents:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {samples.map((sample) => {
            const isSelected = selectedSampleId === sample.id;
            return (
              <button
                key={sample.id}
                onClick={() => handleSelectSample(sample)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  isSelected ? 'awwwards-active-card' : 'awwwards-card'
                }`}
              >
                <span className="font-heading font-bold block truncate text-xs text-[#111111]">
                  {sample.title}
                </span>
                <span className="text-[10px] font-mono text-[#888888] capitalize block mt-1.5 font-medium">
                  {sample.category}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Title Input */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-mono uppercase tracking-wider text-[#777777] font-bold block">
          Document Title:
        </label>
        <input
          type="text"
          value={sourceTitle}
          onChange={(e) => setSourceTitle(e.target.value)}
          placeholder="Document Title / Transcript Topic..."
          className="w-full px-4 py-3 rounded-2xl bg-white border border-[#dedfe5] text-xs text-[#111111] font-semibold focus:outline-none focus:border-[#111111] shadow-2xs"
        />
      </div>

      {/* Long-Form Textarea */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-mono uppercase tracking-wider text-[#777777] font-bold block">
          Long-Form Content / Video Transcript:
        </label>
        <textarea
          rows={6}
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder="Paste full article text, video transcript, or technical whitepaper here..."
          className="w-full p-4 rounded-2xl bg-white border border-[#dedfe5] text-xs text-[#333333] leading-relaxed focus:outline-none focus:border-[#111111] font-mono shadow-2xs"
        />
      </div>

      {/* Brand Persona Voice Selector */}
      <div className="p-5 rounded-2xl bg-white border border-[#dedfe5] space-y-3 shadow-xs">
        <div className="flex items-center gap-2 text-xs text-[#111111] font-bold">
          <Sliders className="w-4 h-4" />
          <span>Select Target Brand Voice &amp; Persona:</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <button
            onClick={() => setSelectedVoice('technical')}
            className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
              selectedVoice === 'technical'
                ? 'bg-[#141416] text-white border-[#141416]'
                : 'bg-[#f4f5f8] text-[#555555] border-[#dedfe5] hover:text-[#111111]'
            }`}
          >
            Technical &amp; Confident
          </button>
          <button
            onClick={() => setSelectedVoice('viral')}
            className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
              selectedVoice === 'viral'
                ? 'bg-amber-600 text-white border-amber-600'
                : 'bg-[#f4f5f8] text-[#555555] border-[#dedfe5] hover:text-[#111111]'
            }`}
          >
            Viral &amp; Punchy
          </button>
          <button
            onClick={() => setSelectedVoice('executive')}
            className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
              selectedVoice === 'executive'
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-[#f4f5f8] text-[#555555] border-[#dedfe5] hover:text-[#111111]'
            }`}
          >
            Executive Briefing
          </button>
          <button
            onClick={() => setSelectedVoice('storyteller')}
            className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
              selectedVoice === 'storyteller'
                ? 'bg-purple-700 text-white border-purple-700'
                : 'bg-[#f4f5f8] text-[#555555] border-[#dedfe5] hover:text-[#111111]'
            }`}
          >
            Storyteller
          </button>
        </div>
      </div>

      {/* Execute CTA */}
      <button
        onClick={handleRunTranslation}
        disabled={isTranslating || !customText.trim()}
        className="w-full py-3.5 px-6 rounded-2xl bg-[#141416] hover:bg-black text-white text-xs font-bold transition-all flex items-center justify-center gap-2.5 shadow-md disabled:opacity-50"
      >
        {isTranslating ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Repurposing Source via Swytchcode OpenAI...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-white" />
            <span>Translate &amp; Repurpose Across Channels</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
}
