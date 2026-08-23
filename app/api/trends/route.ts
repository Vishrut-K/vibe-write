import { fetchTrendingTopics } from '@/lib/services/signal-forge-service';

export async function GET() {
  try {
    const trends = await fetchTrendingTopics();
    return Response.json({ success: true, trends });
  } catch (error) {
    return Response.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to fetch trends' },
      { status: 500 }
    );
  }
}
