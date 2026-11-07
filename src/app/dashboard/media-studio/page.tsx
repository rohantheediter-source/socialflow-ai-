'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import {
  Video,
  Image as ImageIcon,
  Sparkles,
  Copy,
  Check,
  Clapperboard,
  Layers,
  Wand2,
  Send,
  Eye,
  Camera,
  Film,
  Lightbulb,
  Maximize2
} from 'lucide-react';
import confetti from 'canvas-confetti';

type AssistantMode = 'scene_plan' | 'thumbnail_concept' | 'image_prompt' | 'visual_post';

export default function MediaStudioPage() {
  const { workspace } = useSocialPilotStore();
  const [mode, setMode] = useState<AssistantMode>('scene_plan');
  const [concept, setConcept] = useState<string>(
    'How to audit 3-second video hook retention and 10x social reach using AI'
  );
  const [platform, setPlatform] = useState<string>('tiktok');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [sceneData, setSceneData] = useState<any>({
    title: 'Scene-by-Scene Reel Blueprint: Retention Optimization',
    recommendedDuration: '30 seconds',
    audioBgmStyle: 'Cyber-bass tech house, 126 BPM, building tension',
    scenes: [
      {
        timestamp: '00:00 - 00:03',
        visual: 'Fast handheld camera punch-in on speaker holding a sleek transparent glass device with dramatic green rim lighting.',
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
    ],
  });

  const [thumbnailData, setThumbnailData] = useState<any>({
    conceptName: 'High-CTR YouTube/Reel Thumbnail',
    visualHierarchy: [
      'Dominant Subject (Left 40%): Close-up expressive face showing intense curiosity with emerald green rim lighting',
      'Contrast Element (Right 60%): Split comparison showing a red "0% Growth" chart vs glowing electric green "+420% Exponential" curve',
      'Text Overlay: Maximum 3-4 words in ultra-bold sans-serif with subtle 3D extrusion: "FIX THIS NOW!"',
    ],
    colorPalette: {
      background: '#090D16 (Deep space navy)',
      accents: '#00F59B (Electric Neon Green)',
      contrast: '#EF4444 (Alert Red)',
      text: '#FFFFFF (Crisp White with drop shadow)',
    },
    recommendedExpressions: 'One eyebrow raised, pointing directly towards the green metric spike',
    estimatedCtrBoost: '+4.8% over generic stock thumbnail',
  });

  const [promptData, setPromptData] = useState<any>({
    midjourneyV6: `ultra-modern cinematic 3D render of AI social media analytics command center, glowing electric green neon holographic UI overlays, dark charcoal brushed titanium background, high-tech minimalism, volumetric lighting, 8k resolution, octane render, photorealistic, cinematic composition --ar 16:9 --style raw --v 6.0`,
    dalle3: `A sophisticated, high-end 3D digital illustration of a social media growth analyzer. Sleek dark slate and navy aesthetic with subtle luminous emerald green accents and crisp holographic data visualizations. Minimalist and elegant composition suitable for a premium tech SaaS hero graphic.`,
    fluxPro: `cinematic photography of sleek futuristic command center screen displaying growth metrics, illuminated in neon emerald green and midnight blue, shallow depth of field, clean glassmorphic panels, highly detailed, photorealistic 35mm film aesthetic.`,
  });

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/ai/media', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: mode,
          concept,
          platform,
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        if (mode === 'scene_plan') setSceneData(data.data);
        if (mode === 'thumbnail_concept') setThumbnailData(data.data);
        if (mode === 'image_prompt') setPromptData(data.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-white/10">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              Video & Reel Studio
            </h1>
            <span className="px-3 py-1 rounded-lg text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff]">
              Creative AI
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
            Turn your ideas into complete scene-by-scene Reel scripts, viral video hooks, and thumbnail concepts.
          </p>
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {
            id: 'scene_plan',
            label: 'Reel & Shorts Script',
            desc: 'Scene-by-scene script & actions',
            icon: Clapperboard,
          },
          {
            id: 'thumbnail_concept',
            label: 'Thumbnail Ideas',
            desc: 'Eye-catching cover concepts',
            icon: Camera,
          },
          {
            id: 'image_prompt',
            label: 'AI Image Prompts',
            desc: 'Ready for Midjourney & DALL-E',
            icon: ImageIcon,
          },
          {
            id: 'visual_post',
            label: 'Carousel Blueprint',
            desc: 'Multi-slide LinkedIn & IG posts',
            icon: Layers,
          },
        ].map((item) => {
          const isCurrent = mode === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setMode(item.id as AssistantMode)}
              className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                isCurrent
                  ? 'bg-[#00F59B] text-slate-950 border-black shadow-[3px_3px_0px_#ffffff]'
                  : 'bg-[#0F172A] border-white/15 text-slate-300 hover:border-white/30'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-5 h-5 ${isCurrent ? 'text-slate-950 stroke-[2.5]' : 'text-slate-400'}`} />
                {isCurrent && <span className="w-2.5 h-2.5 rounded-full bg-slate-950" />}
              </div>
              <h4 className={`text-xs font-black ${isCurrent ? 'text-slate-950' : 'text-white'}`}>{item.label}</h4>
              <p className={`text-[11px] mt-0.5 ${isCurrent ? 'text-slate-900 font-bold' : 'text-slate-400'}`}>{item.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Concept Input Bar */}
      <div className="p-5 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#00F59B] space-y-3">
        <label className="block text-xs font-black text-white uppercase tracking-wider">
          What is your video or image idea?
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={concept}
            onChange={(e) => setConcept(e.target.value)}
            placeholder="e.g. 3 tools that save me 10 hours a week or how to start an online store"
            className="flex-1 text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/20 px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#00F59B]"
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="shrink-0 px-6 py-3 rounded-xl text-xs font-black bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#ffffff] hover:shadow-[4px_4px_0px_#ffffff] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Wand2 className={`w-4 h-4 stroke-[2.5] ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'Creating Plan...' : 'Generate Video Plan'}</span>
          </button>
        </div>
      </div>

      {/* RESULT 1: SCENE-BY-SCENE REEL PLAN */}
      {mode === 'scene_plan' && (
        <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
            <div>
              <h3 className="text-base font-bold text-white">{sceneData.title}</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Pacing Duration: <b className="text-slate-200">{sceneData.recommendedDuration}</b> • Audio Style: <b className="text-cyan-400">{sceneData.audioBgmStyle}</b>
              </p>
            </div>

            <button
              onClick={() => copyText(JSON.stringify(sceneData.scenes, null, 2), 'scenes')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white border border-white/[0.08] transition"
            >
              {copiedId === 'scenes' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#00F59B]" />
                  <span className="text-[#00F59B]">Copied Script!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Full Script</span>
                </>
              )}
            </button>
          </div>

          {/* Timeline Table / Cards */}
          <div className="space-y-4">
            {sceneData.scenes.map((scene: any, index: number) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-slate-900/70 border border-white/[0.06] hover:border-white/[0.12] transition grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
              >
                <div className="md:col-span-2 space-y-1">
                  <span className="text-xs font-mono font-bold text-[#00F59B] px-2 py-0.5 rounded bg-[#00F59B]/10 border border-[#00F59B]/20 inline-block">
                    {scene.timestamp}
                  </span>
                  <p className="text-[11px] text-slate-400 font-medium">Scene #{index + 1}</p>
                </div>

                <div className="md:col-span-4 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Visual & Camera Action
                  </span>
                  <p className="text-xs text-slate-200">{scene.visual}</p>
                  <p className="text-[11px] text-cyan-400 font-mono">🎥 {scene.cameraAngle}</p>
                </div>

                <div className="md:col-span-3 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#00F59B]">
                    Spoken Script (Voiceover)
                  </span>
                  <p className="text-xs text-slate-100 italic bg-slate-950/70 p-2 rounded-lg border border-white/[0.04]">
                    {scene.voiceover}
                  </p>
                </div>

                <div className="md:col-span-3 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                    On-Screen Kinetic Text
                  </span>
                  <p className="text-xs font-bold text-white bg-slate-950/90 p-2 rounded-lg border border-amber-500/20 text-amber-300">
                    {scene.onScreenText}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RESULT 2: THUMBNAIL ARCHITECT */}
      {mode === 'thumbnail_concept' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-5">
            <h3 className="text-base font-bold text-white">{thumbnailData.conceptName}</h3>

            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Visual Composition Hierarchy
              </span>
              <ul className="space-y-2 text-xs text-slate-300">
                {thumbnailData.visualHierarchy.map((item: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-900/60 border border-white/[0.04]">
                    <span className="w-5 h-5 rounded-full bg-[#00F59B]/10 text-[#00F59B] flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
                      {i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between text-xs">
              <span className="text-emerald-400 font-semibold">Projected CTR Lift:</span>
              <span className="text-white font-mono font-bold">{thumbnailData.estimatedCtrBoost}</span>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-4">
            <h4 className="text-sm font-bold text-white">Simulated Thumbnail Preview</h4>
            <div className="relative aspect-video rounded-xl overflow-hidden border border-[#00F59B]/30 shadow-[0_0_20px_rgba(0,245,155,0.2)] bg-slate-950 flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80"
                alt="Thumbnail concept"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#00F59B] text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg">
                FIX THIS NOW!
              </div>
              <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 text-[11px] font-mono text-white">
                12:45
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RESULT 3: AI IMAGE PROMPT STUDIO */}
      {mode === 'image_prompt' && (
        <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-6">
          <h3 className="text-base font-bold text-white">Photorealistic & 3D Render Prompt Blueprints</h3>
          <p className="text-xs text-slate-400">
            Engineered parameters for high-fidelity generation in Midjourney v6, DALL-E 3, and Flux Pro.
          </p>

          <div className="space-y-4">
            {/* Midjourney v6 */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-white/[0.06] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#00F59B] uppercase font-mono">
                  Midjourney v6 Prompt (--ar 16:9 --style raw)
                </span>
                <button
                  onClick={() => copyText(promptData.midjourneyV6, 'mj')}
                  className="text-xs text-slate-400 hover:text-[#00F59B] flex items-center gap-1"
                >
                  {copiedId === 'mj' ? <Check className="w-3.5 h-3.5 text-[#00F59B]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copy</span>
                </button>
              </div>
              <p className="text-xs text-slate-200 font-mono bg-slate-950 p-3 rounded-lg border border-white/[0.04]">
                {promptData.midjourneyV6}
              </p>
            </div>

            {/* DALL-E 3 */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-white/[0.06] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-400 uppercase font-mono">
                  DALL-E 3 Precision Prompt
                </span>
                <button
                  onClick={() => copyText(promptData.dalle3, 'dalle')}
                  className="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1"
                >
                  {copiedId === 'dalle' ? <Check className="w-3.5 h-3.5 text-[#00F59B]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copy</span>
                </button>
              </div>
              <p className="text-xs text-slate-200 font-mono bg-slate-950 p-3 rounded-lg border border-white/[0.04]">
                {promptData.dalle3}
              </p>
            </div>

            {/* Flux Pro */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-white/[0.06] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-400 uppercase font-mono">
                  Flux Pro Cinematic Prompt
                </span>
                <button
                  onClick={() => copyText(promptData.fluxPro, 'flux')}
                  className="text-xs text-slate-400 hover:text-purple-400 flex items-center gap-1"
                >
                  {copiedId === 'flux' ? <Check className="w-3.5 h-3.5 text-[#00F59B]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copy</span>
                </button>
              </div>
              <p className="text-xs text-slate-200 font-mono bg-slate-950 p-3 rounded-lg border border-white/[0.04]">
                {promptData.fluxPro}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* RESULT 4: VISUAL POST CAROUSEL BLUEPRINT */}
      {mode === 'visual_post' && (
        <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-6">
          <h3 className="text-base font-bold text-white">5-Slide Framework Carousel Architecture</h3>
          <p className="text-xs text-slate-400">
            Formatted for 4:5 vertical display on LinkedIn documents and Instagram carousels.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {[
              { num: 1, title: 'Slide 1: Hook', desc: 'Visual disruption + Big Promise' },
              { num: 2, title: 'Slide 2: Agitation', desc: 'Why the old way is failing' },
              { num: 3, title: 'Slide 3: The System', desc: '3-part actionable diagram' },
              { num: 4, title: 'Slide 4: Proof', desc: 'Metrics & tangible case study' },
              { num: 5, title: 'Slide 5: CTA', desc: 'Save & comment trigger' },
            ].map((slide) => (
              <div
                key={slide.num}
                className="p-4 rounded-xl bg-slate-950 border border-white/[0.08] flex flex-col justify-between aspect-[4/5] hover:border-[#00F59B]/40 transition"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#00F59B]">#{slide.num}</span>
                  <Layers className="w-4 h-4 text-slate-500" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">{slide.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-1">{slide.desc}</p>
                </div>
                <div className="text-[10px] text-slate-600 font-mono">4:5 Canvas</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

