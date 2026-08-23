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
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-[#dedede]">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#888888] font-bold block mb-0.5">
            01 / SOURCE INGESTION
          </span>
          <h2 className="font-heading font-black text-xl text-[#111111] uppercase tracking-tight">
            Source Ingestion
          </h2>
        </div>
        <span className="text-xs font-mono font-bold text-[#111111] bg-white border border-[#dedede] px-3 py-1 rounded-full shadow-xs">
          PS2 Studio
        </span>
      </div>

      {/* Preset Samples Selector */}
      <div className="space-y-2">
        <label className="text-[10px] font-mono uppercase tracking-wider text-[#888888] font-bold block">
          Preset Sample Documents (1-Click Judge Demo):
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {samples.map((sample) => {
            const isSelected = selectedSampleId === sample.id;
            return (
              <button
                key={sample.id}
                onClick={() => handleSelectSample(sample)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  isSelected ? 'awwwards-active-card' : 'awwwards-card'
                }`}
              >
                <span className="font-heading font-bold block truncate text-xs text-[#111111]">
                  {sample.title}
                </span>
                <span className="text-[10px] font-mono text-[#888888] capitalize block mt-1">
                  {sample.category}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Title Input */}
      <div className="space-y-1">
        <label className="text-[10px] font-mono uppercase tracking-wider text-[#888888] font-bold block">
          Source Document Title:
        </label>
        <input
          type="text"
          value={sourceTitle}
          onChange={(e) => setSourceTitle(e.target.value)}
          placeholder="Document / Transcript Title..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#dedede] text-xs text-[#111111] font-medium focus:outline-none focus:border-[#111111] shadow-xs"
        />
      </div>

      {/* Long-Form Textarea */}
      <div className="space-y-1">
        <label className="text-[10px] font-mono uppercase tracking-wider text-[#888888] font-bold block">
          Long-Form Content / Video Transcript:
        </label>
        <textarea
          rows={6}
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder="Paste article text, video script, or markdown documentation here..."
          className="w-full p-3.5 rounded-xl bg-white border border-[#dedede] text-xs text-[#333333] leading-relaxed focus:outline-none focus:border-[#111111] font-mono shadow-xs"
        />
      </div>

      {/* Brand Persona Voice Selector */}
      <div className="p-4 rounded-xl bg-white border border-[#dedede] space-y-2.5 shadow-xs">
        <div className="flex items-center gap-1.5 text-xs text-[#111111] font-bold">
          <Sliders className="w-3.5 h-3.5" />
          <span>Select Target Brand Voice &amp; Persona:</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <button
            onClick={() => setSelectedVoice('technical')}
            className={`py-2 px-2.5 rounded-lg border text-[11px] font-bold transition-all ${
              selectedVoice === 'technical'
                ? 'bg-[#111111] text-white border-[#111111]'
                : 'bg-[#f4f4f4] text-[#555555] border-[#dedede] hover:text-[#111111]'
            }`}
          >
            Technical &amp; Confident
          </button>
          <button
            onClick={() => setSelectedVoice('viral')}
            className={`py-2 px-2.5 rounded-lg border text-[11px] font-bold transition-all ${
              selectedVoice === 'viral'
                ? 'bg-amber-600 text-white border-amber-600'
                : 'bg-[#f4f4f4] text-[#555555] border-[#dedede] hover:text-[#111111]'
            }`}
          >
            Viral &amp; Punchy
          </button>
          <button
            onClick={() => setSelectedVoice('executive')}
            className={`py-2 px-2.5 rounded-lg border text-[11px] font-bold transition-all ${
              selectedVoice === 'executive'
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-[#f4f4f4] text-[#555555] border-[#dedede] hover:text-[#111111]'
            }`}
          >
            Executive Briefing
          </button>
          <button
            onClick={() => setSelectedVoice('storyteller')}
            className={`py-2 px-2.5 rounded-lg border text-[11px] font-bold transition-all ${
              selectedVoice === 'storyteller'
                ? 'bg-purple-700 text-white border-purple-700'
                : 'bg-[#f4f4f4] text-[#555555] border-[#dedede] hover:text-[#111111]'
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
        className="w-full py-3 px-5 rounded-xl bg-[#111111] hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
      >
        {isTranslating ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Repurposing Source via Swytchcode OpenAI...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-white" />
            <span>Translate Content Across Platforms (PS2 Engine)</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
}
