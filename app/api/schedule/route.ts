import { createScheduledDispatch } from '@/lib/services/signal-forge-service';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { contentId, trendTitle, channel, scheduledTime } = body;
    if (!contentId || !trendTitle || !channel) {
      return Response.json(
        { success: false, error: 'contentId, trendTitle, and channel are required' },
        { status: 400 }
      );
    }

    const dispatch = await createScheduledDispatch(
      contentId,
      trendTitle,
      channel,
      scheduledTime || '09:00 AM IST'
    );
    return Response.json({ success: true, dispatch });
  } catch (error) {
    return Response.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to schedule dispatch' },
      { status: 500 }
    );
  }
}
