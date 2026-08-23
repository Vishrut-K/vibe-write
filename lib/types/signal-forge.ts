export type TrendSource = 'reddit' | 'google' | 'news' | 'social';

export interface TrendItem {
  id: string;
  title: string;
  source: TrendSource;
  category: string;
  velocityScore: number; // e.g. +184%
  sentiment: 'positive' | 'neutral' | 'controversial';
  engagementCount: number;
  url: string;
  snippet: string;
  discoveredAt: string;
}

export interface RAGEvidenceChunk {
  id: string;
  vectorId: string;
  similarityScore: number; // 0.00 to 1.00
  title: string;
  sourceUrl: string;
  chunkContent: string;
  verified: boolean;
}

export interface ContentRepurposePackage {
  id: string;
  trendId: string;
  trendTitle: string;
  coreMessage: string;
  groundingScore: number; // 0 - 100%
  citations: { sourceName: string; url: string; claim: string }[];
  formats: {
    twitterThread: string[];
    linkedInArticle: string;
    telegramBroadcast: string;
    videoScript: { scene: string; visualCue: string; voiceover: string }[];
    blogSnippet: string;
  };
  generatedAt: string;
}

export interface ScheduledDispatch {
  id: string;
  contentId: string;
  trendTitle: string;
  channel: 'twitter' | 'linkedin' | 'telegram';
  scheduledTime: string; // ISO string or formatted HH:mm
  status: 'pending' | 'dispatched' | 'failed';
  swytchcodeToolId: string;
  calendarEventId?: string;
  auditTrail: string[];
}
