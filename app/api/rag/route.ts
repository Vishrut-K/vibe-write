import { fetchRAGEvidence } from '@/lib/services/signal-forge-service';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { trendId } = body;
    if (!trendId) {
      return Response.json({ success: false, error: 'trendId is required' }, { status: 400 });
    }

    const evidence = await fetchRAGEvidence(trendId);
    return Response.json({ success: true, evidence });
  } catch (error) {
    return Response.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to query RAG' },
      { status: 500 }
    );
  }
}
