'use client';

import { useState } from 'react';
import { BrandVoice, LongFormSample } from '@/lib/types/brand-repurposer';
import { SampleTranscripts } from '@/lib/data/sample-transcripts';

import { FileText, Sparkles, Sliders } from 'lucide-react';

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
    <div className="linear-card p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#22242a]">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-md bg-[#181a20] text-[#5e6ad2] border border-[#262933]">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-semibold text-[#f7f8f8] text-sm tracking-tight">
              1. Long-Form Source Input
            </h2>
            <p className="text-xs text-[#8a8f98]">
              Paste article/transcript or click a sample to test 1-click brand repurposing
            </p>
          </div>
        </div>
        <span className="text-[11px] font-mono text-[#5e6ad2] bg-[#5e6ad2]/10 px-2.5 py-1 rounded border border-[#5e6ad2]/20 font-semibold">
          PS2 Engine Active
        </span>
      </div>

      {/* Preset Samples Selector */}
      <div className="space-y-1.5">
        <label className="text-[10px] font-mono uppercase tracking-wider text-[#626875] font-semibold block">
          Preset Sample Sources (1-Click Judge Demo):
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {samples.map((sample) => {
            const isSelected = selectedSampleId === sample.id;
            return (
              <button
                key={sample.id}
                onClick={() => handleSelectSample(sample)}
                className={`p-2.5 rounded-lg border text-left text-xs transition-all ${
                  isSelected
                    ? 'bg-[#14151a] border-[#5e6ad2] text-[#f7f8f8]'
                    : 'bg-[#101114] border-[#22242a] text-[#8a8f98] hover:border-[#333640]'
                }`}
              >
                <span className="font-medium block truncate text-[11px] text-[#f7f8f8]">
                  {sample.title}
                </span>
                <span className="text-[10px] font-mono text-[#626875] capitalize block mt-0.5">
                  {sample.category}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Title Input */}
      <div className="space-y-1">
        <label className="text-[10px] font-mono uppercase tracking-wider text-[#626875] font-semibold block">
          Source Document Title:
        </label>
        <input
          type="text"
          value={sourceTitle}
          onChange={(e) => setSourceTitle(e.target.value)}
          placeholder="Document / Transcript Title..."
          className="w-full px-3 py-2 rounded-md bg-[#121317] border border-[#22242a] text-xs text-[#f7f8f8] focus:outline-none focus:border-[#5e6ad2]"
        />
      </div>

      {/* Long-Form Textarea */}
      <div className="space-y-1">
        <label className="text-[10px] font-mono uppercase tracking-wider text-[#626875] font-semibold block">
          Long-Form Content / Video Transcript:
        </label>
        <textarea
          rows={5}
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder="Paste article text, video script, or markdown documentation here..."
          className="w-full p-3 rounded-md bg-[#121317] border border-[#22242a] text-xs text-[#d0d4dc] leading-relaxed focus:outline-none focus:border-[#5e6ad2] font-mono"
        />
      </div>

      {/* Brand Persona Voice Selector */}
      <div className="p-3 rounded-lg bg-[#141519] border border-[#22242a] space-y-2">
        <div className="flex items-center gap-1.5 text-xs text-[#f7f8f8] font-medium">
          <Sliders className="w-3.5 h-3.5 text-[#5e6ad2]" />
          <span>Select Target Brand Voice &amp; Persona:</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <button
            onClick={() => setSelectedVoice('technical')}
            className={`py-1.5 px-2 rounded-md border text-[11px] font-medium transition-all ${
              selectedVoice === 'technical'
                ? 'bg-[#5e6ad2]/20 border-[#5e6ad2] text-[#f7f8f8]'
                : 'bg-[#101114] border-[#22242a] text-[#8a8f98] hover:text-[#f7f8f8]'
            }`}
          >
            Technical &amp; Confident
          </button>
          <button
            onClick={() => setSelectedVoice('viral')}
            className={`py-1.5 px-2 rounded-md border text-[11px] font-medium transition-all ${
              selectedVoice === 'viral'
                ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                : 'bg-[#101114] border-[#22242a] text-[#8a8f98] hover:text-[#f7f8f8]'
            }`}
          >
            Viral &amp; Punchy
          </button>
          <button
            onClick={() => setSelectedVoice('executive')}
            className={`py-1.5 px-2 rounded-md border text-[11px] font-medium transition-all ${
              selectedVoice === 'executive'
                ? 'bg-blue-500/20 border-blue-500 text-blue-400'
                : 'bg-[#101114] border-[#22242a] text-[#8a8f98] hover:text-[#f7f8f8]'
            }`}
          >
            Executive Briefing
          </button>
          <button
            onClick={() => setSelectedVoice('storyteller')}
            className={`py-1.5 px-2 rounded-md border text-[11px] font-medium transition-all ${
              selectedVoice === 'storyteller'
                ? 'bg-purple-500/20 border-purple-500 text-purple-400'
                : 'bg-[#101114] border-[#22242a] text-[#8a8f98] hover:text-[#f7f8f8]'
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
        className="w-full py-2.5 px-4 linear-btn-primary text-xs font-semibold shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {isTranslating ? (
          <>
            <div className="w-3.5 h-3.5 border-2 border-[#08090a] border-t-transparent rounded-full animate-spin" />
            <span>Repurposing Source via Swytchcode OpenAI...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-[#08090a]" />
            <span>Translate Content Across Platforms (PS2 Engine)</span>
          </>
        )}
      </button>
    </div>
  );
}
