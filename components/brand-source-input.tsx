'use client';

import { useState, useMemo } from 'react';
import { BrandVoice, LongFormSample } from '@/lib/types/brand-repurposer';
import { SampleTranscripts } from '@/lib/data/sample-transcripts';
import { Sparkles, Sliders, ArrowRight } from 'lucide-react';

interface BrandSourceInputProps {
  onRepurpose: (text: string, title: string, voice: BrandVoice) => void;
  isTranslating: boolean;
  searchQuery?: string;
}

export function BrandSourceInput({ onRepurpose, isTranslating, searchQuery = '' }: BrandSourceInputProps) {
  const allSamples = SampleTranscripts.getSamples();
  const [selectedSampleId, setSelectedSampleId] = useState<string>(allSamples[0].id);
  const [customText, setCustomText] = useState<string>(allSamples[0].fullText);
  const [sourceTitle, setSourceTitle] = useState<string>(allSamples[0].title);
  const [selectedVoice, setSelectedVoice] = useState<BrandVoice>('technical');

  // Filter samples based on search query
  const samples = useMemo(() => {
    if (!searchQuery.trim()) return allSamples;
    const q = searchQuery.toLowerCase();
    const filtered = allSamples.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.excerpt.toLowerCase().includes(q) ||
        s.fullText.toLowerCase().includes(q)
    );
    return filtered.length > 0 ? filtered : allSamples;
  }, [allSamples, searchQuery]);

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
      <div className="flex items-center justify-between pb-3 border-b border-[#dedfe5] dark:border-[#25272e]">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#777777] font-bold block mb-1">
            Input Management
          </span>
          <h2 className="font-heading font-black text-3xl tracking-tight">
            Source Document Ingestion
          </h2>
        </div>
        <span className="text-xs font-mono font-bold subtle-inset px-4 py-1.5 rounded-full shadow-xs">
          Studio Mode
        </span>
      </div>

      {/* Preset Samples Selector */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-mono uppercase tracking-wider text-[#777777] font-bold block">
            Preset Sample Documents:
          </label>
          {searchQuery && (
            <span className="text-[11px] font-mono text-amber-600 font-bold">
              Filtered by: &quot;{searchQuery}&quot;
            </span>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {samples.map((sample) => {
            const isSelected = selectedSampleId === sample.id;
            return (
              <button
                key={sample.id}
                onClick={() => handleSelectSample(sample)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  isSelected ? 'editorial-active-card' : 'editorial-card'
                }`}
              >
                <span className="font-heading font-bold block truncate text-sm">
                  {sample.title}
                </span>
                <span className="text-xs font-mono opacity-60 capitalize block mt-1.5 font-medium">
                  {sample.category}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Title Input */}
      <div className="space-y-2">
        <label className="text-xs font-mono uppercase tracking-wider text-[#777777] font-bold block">
          Document Title:
        </label>
        <input
          type="text"
          value={sourceTitle}
          onChange={(e) => setSourceTitle(e.target.value)}
          placeholder="Document Title / Transcript Topic..."
          className="w-full px-4 py-3.5 rounded-2xl section-highlight text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-current shadow-2xs"
        />
      </div>

      {/* Long-Form Textarea */}
      <div className="space-y-2">
        <label className="text-xs font-mono uppercase tracking-wider text-[#777777] font-bold block">
          Long-Form Content / Video Transcript:
        </label>
        <textarea
          rows={7}
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder="Paste full article text, video transcript, or technical whitepaper here..."
          className="w-full p-4 rounded-2xl section-highlight text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-current font-mono shadow-2xs"
        />
      </div>

      {/* Brand Persona Voice Selector */}
      <div className="p-6 rounded-2xl section-highlight space-y-3.5 shadow-xs">
        <div className="flex items-center gap-2 text-sm font-bold">
          <Sliders className="w-4 h-4" />
          <span>Select Target Brand Voice &amp; Persona:</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <button
            onClick={() => setSelectedVoice('technical')}
            className={`py-3 px-3 rounded-xl border text-xs font-bold transition-all ${
              selectedVoice === 'technical'
                ? 'bg-[#141416] dark:bg-white text-white dark:text-black border-transparent'
                : 'subtle-inset opacity-75 hover:opacity-100'
            }`}
          >
            Technical &amp; Confident
          </button>
          <button
            onClick={() => setSelectedVoice('viral')}
            className={`py-3 px-3 rounded-xl border text-xs font-bold transition-all ${
              selectedVoice === 'viral'
                ? 'bg-amber-600 text-white border-amber-600'
                : 'subtle-inset opacity-75 hover:opacity-100'
            }`}
          >
            Viral &amp; Punchy
          </button>
          <button
            onClick={() => setSelectedVoice('executive')}
            className={`py-3 px-3 rounded-xl border text-xs font-bold transition-all ${
              selectedVoice === 'executive'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'subtle-inset opacity-75 hover:opacity-100'
            }`}
          >
            Executive Briefing
          </button>
          <button
            onClick={() => setSelectedVoice('storyteller')}
            className={`py-3 px-3 rounded-xl border text-xs font-bold transition-all ${
              selectedVoice === 'storyteller'
                ? 'bg-purple-600 text-white border-purple-600'
                : 'subtle-inset opacity-75 hover:opacity-100'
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
        className="w-full py-4 px-6 rounded-2xl bg-[#141416] dark:bg-white hover:opacity-90 text-white dark:text-black text-sm font-bold transition-all flex items-center justify-center gap-2.5 shadow-md disabled:opacity-50"
      >
        {isTranslating ? (
          <>
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            <span>Repurposing Source via Swytchcode OpenAI...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            <span>Translate &amp; Repurpose Across Channels</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
}
