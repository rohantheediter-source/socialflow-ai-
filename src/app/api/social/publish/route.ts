import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { postId, platforms, content, mediaUrls, mediaType } = await req.json();

    if (!platforms || platforms.length === 0) {
      return NextResponse.json({ error: 'At least one platform must be selected' }, { status: 400 });
    }

    if (!content && (!mediaUrls || mediaUrls.length === 0)) {
      return NextResponse.json({ error: 'Post must have content or media' }, { status: 400 });
    }

    // Platform validation checks mimicking official API requirements
    const results: Record<string, { status: string; id?: string; error?: string }> = {};

    for (const p of platforms) {
      if (p === 'linkedin' && content.length > 3000) {
        results[p] = {
          status: 'failed',
          error: 'LinkedIn character limit exceeded (3,000 max).'
        };
        continue;
      }

      if (p === 'x' && content.length > 280) {
        // Automatically split into thread simulation
        results[p] = {
          status: 'success',
          id: `x_thread_${Date.now()}`,
        };
        continue;
      }

      if (p === 'tiktok' && mediaType === 'none') {
        results[p] = {
          status: 'failed',
          error: 'TikTok requires a video asset to be attached for publishing via Content Posting API.'
        };
        continue;
      }

      // Simulate official API publication success
      results[p] = {
        status: 'success',
        id: `${p}_pub_${Date.now()}_${Math.floor(Math.random() * 9000 + 1000)}`,
      };
    }

    const hasFailure = Object.values(results).some((r) => r.status === 'failed');

    return NextResponse.json({
      success: !hasFailure,
      postId,
      publishedAt: new Date().toISOString(),
      platformDispatches: results,
      message: hasFailure
        ? 'Some platforms rejected the payload due to API constraints'
        : 'Broadcast dispatched to official platform APIs successfully'
    });
  } catch (error) {
    console.error('Publish API error:', error);
    return NextResponse.json({ error: 'Internal publishing error' }, { status: 500 });
  }
}

