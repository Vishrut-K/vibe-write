import { repurposeLongFormText } from '@/lib/services/brand-repurposer-service';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sourceText, sourceTitle, brandVoice } = body;
    if (!sourceText) {
      return Response.json(
        { success: false, error: 'sourceText is required for PS2 repurposing' },
        { status: 400 }
      );
    }

    const repurposedPackage = await repurposeLongFormText(
      sourceText,
      sourceTitle || 'Custom Long-Form Source',
      brandVoice || 'technical'
    );

    return Response.json({ success: true, repurposedPackage });
  } catch (error) {
    return Response.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to repurpose content' },
      { status: 500 }
    );
  }
}
