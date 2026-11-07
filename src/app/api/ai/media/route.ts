import { NextRequest, NextResponse } from 'next/server';

interface MediaAssistantRequest {
  type: 'image_prompt' | 'scene_plan' | 'thumbnail_concept' | 'visual_post';
  concept: string;
  platform?: string;
  style?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: MediaAssistantRequest = await req.json();
    const { type, concept, platform = 'instagram', style = 'Cyberpunk Minimalist / Modern SaaS' } = body;

    if (!concept) {
      return NextResponse.json({ error: 'Concept is required' }, { status: 400 });
    }

    if (type === 'scene_plan') {
      const scenes = [
        {
          timestamp: '00:00 - 00:03',
          visual: 'Fast handheld camera punch-in on speaker holding a sleek transparent glass device or looking into camera with dramatic green rim lighting.',
          voiceover: `"Delete this setting before you post your next video."`,
          onScreenText: 'STOP POSTING LIKE THIS 🛑',
          cameraAngle: 'Medium close-up, dynamic Dutch tilt, rapid 1.2x digital zoom',
        },
        {
          timestamp: '00:03 - 00:07',
          visual: 'High-speed screen recording showing analytics curve dipping, then replaced by electric green rising graph with glowing particle effect.',
          voiceover: `"90% of creators lose their audience right here because their opening 3 seconds have zero visual tension."`,
          onScreenText: '64% LEAVE HERE 📉',
          cameraAngle: 'Macro screencast with kinetic zoom and sound design whoosh',
        },
        {
          timestamp: '00:07 - 00:15',
          visual: 'Creator gestures to 3 floating holographic cards showing the 3-step framework with high-contrast typography.',
          voiceover: `"Instead, follow this 3-step protocol: First, hook with curiosity. Second, cut every pause. Third, end on an open loop."`,
          onScreenText: 'THE 3-STEP RETENTION LOOP ⚡',
          cameraAngle: 'Split-screen layout with animated checklist ticking off',
        },
        {
          timestamp: '00:15 - 00:22',
          visual: 'Live demonstration inside SocialPilot AI dashboard highlighting the AI Growth Analyzer tab detecting hook decay.',
          voiceover: `"Our AI detects this exact drop-off automatically before you even hit publish."`,
          onScreenText: 'AUTODETECT HOOK DECAY 🔍',
          cameraAngle: 'Clean desktop UI mockup with glowing emerald cursor',
        },
        {
          timestamp: '00:22 - 00:30',
          visual: 'Speaker smiles, points downward as a sleek animated card slides up with CTA and website URL.',
          voiceover: `"Comment 'PILOT' below and I will send you our exact retention template for free."`,
          onScreenText: 'COMMENT "PILOT" FOR TEMPLATE 📩',
          cameraAngle: 'Direct eye-level hero shot with subtle ambient green glow',
        },
      ];

      return NextResponse.json({
        success: true,
        type,
        data: {
          title: `Scene-by-Scene Reel Blueprint: ${concept}`,
          recommendedDuration: '30 seconds',
          audioBgmStyle: 'Cyber-bass tech house, 126 BPM, building tension',
          scenes,
        },
      });
    }

    if (type === 'thumbnail_concept') {
      return NextResponse.json({
        success: true,
        type,
        data: {
          conceptName: `High-CTR Thumbnail: ${concept}`,
          visualHierarchy: [
            'Dominant Subject (Left 40%): Close-up expressive face showing intense curiosity/shock with emerald green rim lighting',
            'Contrast Element (Right 60%): Split comparison showing a red "0% Growth" chart vs glowing electric green "+420% Exponential" curve',
            'Text Overlay: Maximum 3-4 words in ultra-bold sans-serif with subtle 3D extrusion: "FIX THIS NOW!"'
          ],
          colorPalette: {
            background: '#090D16 (Deep space navy)',
            accents: '#00F59B (Electric Neon Green)',
            contrast: '#EF4444 (Alert Red)',
            text: '#FFFFFF (Crisp White with drop shadow)'
          },
          recommendedExpressions: 'One eyebrow raised, pointing directly towards the green metric spike',
          estimatedCtrBoost: '+4.8% over generic stock thumbnail'
        }
      });
    }

    if (type === 'image_prompt') {
      return NextResponse.json({
        success: true,
        type,
        data: {
          midjourneyV6: `ultra-modern cinematic 3D render of ${concept}, glowing electric green neon holographic UI overlays, dark charcoal brushed titanium background, high-tech minimalism, volumetric lighting, 8k resolution, octane render, photorealistic, cinematic composition --ar 16:9 --style raw --v 6.0`,
          dalle3: `A sophisticated, high-end 3D digital illustration illustrating ${concept}. Sleek dark slate and navy aesthetic with subtle luminous emerald green accents and crisp holographic data visualizations. Minimalist and elegant composition suitable for a premium tech SaaS hero graphic.`,
          fluxPro: `cinematic photography of sleek futuristic command center screen displaying ${concept}, illuminated in neon emerald green and midnight blue, shallow depth of field, clean glassmorphic panels, highly detailed, photorealistic 35mm film aesthetic.`
        }
      });
    }

    // visual_post
    return NextResponse.json({
      success: true,
      type,
      data: {
        layoutRecommendation: '4:5 Vertical Carousel (Optimal for Instagram & LinkedIn feeds)',
        slidesCount: 5,
        slideBreakdown: [
          { slide: 1, type: 'Hook Slide', headline: 'The Death of Boring Social Posts', subheadline: 'How top brands get 10x more saves with visual frameworks' },
          { slide: 2, type: 'The Conflict', headline: 'Why Text Alone Gets Ignored', subheadline: 'Human brains process visual structures 60,000x faster than plain text' },
          { slide: 3, type: 'The Framework', headline: 'The 3-Box Architecture', subheadline: '1. The Disruption / 2. The Evidence / 3. The Implementation' },
          { slide: 4, type: 'Case Study', headline: 'Real Metrics: +340% Saves', subheadline: 'Replacing stock photos with diagrammatic frameworks immediately doubles saves' },
          { slide: 5, type: 'Actionable CTA', headline: 'Ready to automate this?', subheadline: 'Follow @TechVanguard and save this carousel for your next campaign' }
        ]
      }
    });
  } catch (error) {
    console.error('Error in media assistant:', error);
    return NextResponse.json({ error: 'Failed to generate media concepts' }, { status: 500 });
  }
}

