export type BrandVoice = 'technical' | 'viral' | 'executive' | 'storyteller';

export interface LongFormSample {
  id: string;
  title: string;
  category: 'whitepaper' | 'transcript' | 'keynote';
  excerpt: string;
  fullText: string;
}

export interface ShortsScene {
  sceneNumber: number;
  timeframe: string; // e.g. "0:00 - 0:08"
  visualPrompt: string;
  voiceoverScript: string;
}

export interface RepurposedOutputPackage {
  id: string;
  sourceTitle: string;
  brandVoice: BrandVoice;
  brandVoiceLabel: string;
  brandConsistencyScore: number; // e.g. 98%
  outputs: {
    youtubeShorts: ShortsScene[];
    twitterThread: string[];
    instagramCaption: {
      captionText: string;
      hashtags: string[];
      visualPrompt: string; // Midjourney / DALL-E prompt
    };
    blogSnippet: string;
  };
  generatedAt: string;
}
