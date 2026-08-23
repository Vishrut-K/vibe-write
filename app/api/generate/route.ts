import { generateContentPackage } from '@/lib/services/signal-forge-service';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { trendId, trendTitle } = body;
    if (!trendId || !trendTitle) {
      return Response.json(
        { success: false, error: 'trendId and trendTitle are required' },
        { status: 400 }
      );
    }

    const contentPackage = await generateContentPackage(trendId, trendTitle);
    return Response.json({ success: true, contentPackage });
  } catch (error) {
    return Response.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to generate content' },
      { status: 500 }
    );
  }
}
