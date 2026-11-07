'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSocialPilotStore } from '@/lib/store';
import { PlatformBadge, platformMeta, getPlatformIcon } from '@/components/PlatformBadge';
import { Platform } from '@/types';
import {
  Sparkles,
  Copy,
  Calendar,
  Save,
  RefreshCw,
  Check,
  Wand2,
  Sliders,
  Send,
  Eye,
  Bookmark,
  Share2,
  Heart,
  MessageCircle,
  Repeat,
  Flame,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

type StudioTone = 'professional' | 'funny' | 'luxury' | 'casual' | 'engaging' | 'educational' | 'urgent';

function ContentStudioContent() {
  const searchParams = useSearchParams();
  const initialPlatform = (searchParams?.get('platform') as Platform) || 'linkedin';
  const initialPrompt = searchParams?.get('prompt') || '';

  const { createPost, workspace } = useSocialPilotStore();

  const [platform, setPlatform] = useState<Platform>(initialPlatform);
  const [topic, setTopic] = useState<string>(
    initialPrompt || 'Why 90% of SaaS companies fail at social media distribution and how to build a scalable content engine'
  );
  const [niche, setNiche] = useState<string>(workspace.industry || 'B2B SaaS & Tech');
  const [tone, setTone] = useState<StudioTone>('engaging');
  const [targetAudience, setTargetAudience] = useState<string>('Founders, CMOs, & Growth Marketers');
  const [customInstructions, setCustomInstructions] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  // Active output tab
  const [activeTab, setActiveTab] = useState<'preview' | 'hooks' | 'ctas' | 'hashtags' | 'variations'>('preview');

  // Generated Result State
  const [generatedResult, setGeneratedResult] = useState<{
    hooks: string[];
    body: string;
    ctas: { type: string; text: string }[];
    hashtags: { broad: string[]; niche: string[]; branded: string[] };
    variations: { angle: string; preview: string }[];
    estimatedRetentionScore: number;
  }>({
    hooks: [
      'Most creators obsess over hashtags, but here is what the 2026 algorithms actually reward: 👇',
      'If you are still posting without a 3-second pattern interrupt, you are burning 64% of your reach.',
      'Unpopular opinion: High follower counts are vanity. Here is the single metric that drives revenue.',
      'I audited 100+ viral tech profiles. Here is the exact framework they all secretly follow:',
      'Stop making this 1 costly mistake before you publish your next post.'
    ],
    body: `Most creators obsess over hashtags, but here is what the 2026 algorithms actually reward:

1. 3-Second Visual Disruption
If you don't break the viewer's scroll immediately with contrast or curiosity, nothing else matters.

2. Comment-to-Impression Depth
Platforms heavily weight active dialogue. If your post doesn't spark debate, distribution stalls.

3. Save & Bookmark Utility Ratio
Saves signal long-term reference value, triggering algorithmic second-wave virality.

We implemented this exact framework across 6 platforms. Result? +340% organic discovery without paid ads.`,
    ctas: [
      { type: 'Conversation Starter', text: 'Which of these 3 factors is your team currently prioritizing? Drop your thoughts below.' },
      { type: 'Direct Action', text: 'Repost ♻️ this if you found value, and follow @TechVanguard for weekly playbooks.' },
      { type: 'Save/Bookmark', text: 'Save this post 📌 to reference when crafting your next campaign.' },
    ],
    hashtags: {
      broad: ['#SocialMediaStrategy', '#GrowthMarketing'],
      niche: ['#ContentOperations', '#B2BSaaS', '#AItools'],
      branded: ['#SocialPilotAI', '#TechVanguard'],
    },
    variations: [
      { angle: 'Contrarian POV', preview: 'Why traditional social media playbooks are dead in 2026 and what replaces them.' },
      { angle: 'Step-by-Step Case Study', preview: 'How we scaled organic reach from 50k to 500k in 90 days using structured frameworks.' },
    ],
    estimatedRetentionScore: 92,
  });

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsGenerating(true);

    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform,
          topic,
          niche,
          tone,
          targetAudience,
          customInstructions,
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setGeneratedResult(data.data);
      }
    } catch (e) {
      console.error('Error generating:', e);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string, sectionName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionName);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handleSaveToCalendar = (isDraft = false) => {
    const scheduledDate = new Date();
    scheduledDate.setDate(scheduledDate.getDate() + 1);
    scheduledDate.setHours(14, 0, 0, 0);

    const fullContent = `${generatedResult.body}\n\n${generatedResult.hashtags.broad.join(' ')} ${generatedResult.hashtags.niche.join(' ')}`;

    createPost({
      platforms: [platform],
      content: fullContent,
      mediaUrls: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80'],
      mediaType: 'image',
      status: isDraft ? 'draft' : 'scheduled',
      scheduledFor: scheduledDate.toISOString(),
    });

    setSavedSuccess(true);
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#00F59B', '#10B981', '#38BDF8'],
      });
    } catch {
      // Confetti fallback
    }
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              AI Content Studio
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/30">
              Multi-Format Engine
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Engineered prompt architectures producing platform-native hooks, bodies, CTAs, and semantic hashtags.
          </p>
        </div>

        {savedSuccess && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 animate-in fade-in">
            <Check className="w-4 h-4" />
            <span>Scheduled into Content Calendar!</span>
          </div>
        )}
      </div>

      {/* Main Studio Grid: Controls on Left, Outputs & Live Mockup on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Config Panel (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-5 rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] space-y-4">
            {/* Channel Selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                1. Target Platform
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-2">
                {(['linkedin', 'x', 'instagram', 'tiktok', 'youtube', 'facebook'] as Platform[]).map(
                  (p) => {
                    const isSelected = platform === p;
                    const meta = platformMeta[p];
                    return (
                      <button
                        key={p}
                        onClick={() => setPlatform(p)}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-medium transition cursor-pointer ${
                          isSelected
                            ? `${meta.bg} ${meta.border} ${meta.color} font-bold ring-1 ring-[#00F59B]/40`
                            : 'bg-slate-900/60 border-white/[0.06] text-slate-400 hover:text-white'
                        }`}
                      >
                        {getPlatformIcon(p, 'w-4 h-4')}
                        <span className="capitalize">{p}</span>
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Core Topic / Hook Angle */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                2. Core Topic or Angle
              </label>
              <textarea
                rows={3}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="What is the key takeaway, lesson, or contrarian point you want to convey?"
                className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] p-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00F59B]"
              />
            </div>

            {/* Niche & Audience */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Niche
                </label>
                <input
                  type="text"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  placeholder="e.g. B2B SaaS, Creator Economy"
                  className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3 py-2 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Target Audience
                </label>
                <input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  placeholder="e.g. Founders & Operators"
                  className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3 py-2 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                />
              </div>
            </div>

            {/* Tone Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Brand Tone
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    'engaging',
                    'professional',
                    'funny',
                    'luxury',
                    'casual',
                    'educational',
                    'urgent',
                  ] as StudioTone[]
                ).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition cursor-pointer ${
                      tone === t
                        ? 'bg-[#00F59B] text-slate-950 font-bold shadow-[0_0_8px_rgba(0,245,155,0.3)]'
                        : 'bg-slate-900 text-slate-400 hover:text-white border border-white/[0.06]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Instructions */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Custom Constraints (Optional)
              </label>
              <input
                type="text"
                value={customInstructions}
                onChange={(e) => setCustomInstructions(e.target.value)}
                placeholder="e.g. Keep under 150 words, include bullet points, no buzzwords"
                className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3 py-2 text-slate-100 focus:outline-none focus:border-[#00F59B]"
              />
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full py-3 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_20px_rgba(0,245,155,0.35)] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Wand2 className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>{isGenerating ? 'Synthesizing Content...' : 'Generate Platform-Native Content'}</span>
            </button>
          </div>
        </div>

        {/* Right Output & Interactive Mockup Panel (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Output Navigation Tabs */}
          <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
            <div className="flex gap-2 overflow-x-auto">
              {[
                { id: 'preview', label: 'Platform Feed Mockup' },
                { id: 'hooks', label: `Hooks (${generatedResult.hooks.length})` },
                { id: 'ctas', label: `CTAs (${generatedResult.ctas.length})` },
                { id: 'hashtags', label: 'Semantic Hashtags' },
                { id: 'variations', label: 'A/B Angles' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-slate-800 text-[#00F59B] border border-[#00F59B]/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handleSaveToCalendar(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 transition shadow-[0_0_10px_rgba(0,245,155,0.25)]"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Schedule</span>
              </button>

              <button
                onClick={() => handleSaveToCalendar(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:text-white border border-white/[0.08] transition"
              >
                <Save className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Draft</span>
              </button>
            </div>
          </div>

          {/* TAB 1: Live Feed Mockup */}
          {activeTab === 'preview' && (
            <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <PlatformBadge platform={platform} />
                  <span className="text-xs text-slate-400">Feed Simulation</span>
                </div>
                <button
                  onClick={() => copyToClipboard(generatedResult.body, 'body')}
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-[#00F59B] transition"
                >
                  {copiedSection === 'body' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#00F59B]" />
                      <span className="text-[#00F59B]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Post</span>
                    </>
                  )}
                </button>
              </div>

              {/* Feed Card Mockup */}
              <div className="max-w-xl mx-auto rounded-xl bg-slate-950 border border-white/[0.1] p-4 shadow-xl space-y-3">
                {/* Author row */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#00F59B] to-[#10B981] flex items-center justify-center text-slate-950 font-bold">
                    TV
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white truncate">{workspace.name}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                      <span className="text-[11px] text-[#00F59B] font-medium">Follow</span>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate">{workspace.brandVoice} • 1h • 🌐</p>
                  </div>
                </div>

                {/* Post Body */}
                <div className="text-xs text-slate-200 whitespace-pre-line leading-relaxed">
                  {generatedResult.body}
                </div>

                {/* Hashtags display */}
                <div className="flex flex-wrap gap-1 text-[11px] text-cyan-400">
                  {generatedResult.hashtags.broad.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                  {generatedResult.hashtags.niche.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {/* Mock Image Attachment */}
                <div className="rounded-lg overflow-hidden border border-white/[0.08] relative aspect-video bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80"
                    alt="Framework visualization"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/70 text-[10px] text-white backdrop-blur-sm">
                    Framework Preview
                  </div>
                </div>

                {/* Interaction Footer Bar */}
                <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-xs text-slate-400">
                  <div className="flex items-center gap-1.5 hover:text-rose-400 cursor-pointer">
                    <Heart className="w-4 h-4" />
                    <span>342</span>
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-cyan-400 cursor-pointer">
                    <MessageCircle className="w-4 h-4" />
                    <span>48 comments</span>
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-[#00F59B] cursor-pointer">
                    <Repeat className="w-4 h-4" />
                    <span>29 reposts</span>
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-amber-400 cursor-pointer">
                    <Bookmark className="w-4 h-4" />
                    <span>Save</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Hooks List */}
          {activeTab === 'hooks' && (
            <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-5 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Flame className="w-4 h-4 text-rose-400" />
                <span>5 High-Converting Hook Variations</span>
              </h3>
              <p className="text-xs text-slate-400">
                Pattern interrupts tested to maximize retention through the opening 3-second window.
              </p>

              <div className="space-y-3">
                {generatedResult.hooks.map((h, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-slate-900/80 border border-white/[0.06] hover:border-[#00F59B]/30 transition flex items-start justify-between gap-3 group"
                  >
                    <div className="flex items-start gap-2.5 flex-1">
                      <span className="text-xs font-mono font-bold text-[#00F59B] mt-0.5">#{i + 1}</span>
                      <p className="text-xs text-slate-200 leading-relaxed">{h}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(h, `hook_${i}`)}
                      className="shrink-0 p-1.5 rounded-lg text-slate-400 hover:text-[#00F59B] hover:bg-slate-800 transition"
                    >
                      {copiedSection === `hook_${i}` ? (
                        <Check className="w-3.5 h-3.5 text-[#00F59B]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: CTAs List */}
          {activeTab === 'ctas' && (
            <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-5 space-y-4">
              <h3 className="text-sm font-bold text-white">Conversion & Conversation Starters</h3>
              <div className="space-y-3">
                {generatedResult.ctas.map((cta, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-slate-900/80 border border-white/[0.06] flex items-start justify-between gap-3"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#00F59B] block mb-1">
                        {cta.type}
                      </span>
                      <p className="text-xs text-slate-200">{cta.text}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(cta.text, `cta_${i}`)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-[#00F59B] hover:bg-slate-800 transition shrink-0"
                    >
                      {copiedSection === `cta_${i}` ? (
                        <Check className="w-3.5 h-3.5 text-[#00F59B]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Hashtags */}
          {activeTab === 'hashtags' && (
            <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-5 space-y-4">
              <h3 className="text-sm font-bold text-white">3-Tier Semantic Hashtag Cluster</h3>
              <p className="text-xs text-slate-400">
                Optimized to prevent shadowbanning and mega-tag dilution.
              </p>

              <div className="space-y-4">
                <div className="p-3 rounded-xl bg-slate-900/60 border border-white/[0.06]">
                  <span className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Broad Industry Tags (500k - 1M volume)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {generatedResult.hashtags.broad.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-md text-xs bg-slate-800 text-cyan-400 font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/60 border border-white/[0.06]">
                  <span className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Niche Problem-Specific Tags (20k - 250k volume)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {generatedResult.hashtags.niche.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-md text-xs bg-slate-800 text-[#00F59B] font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/60 border border-white/[0.06]">
                  <span className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Branded & Campaign Tags
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {generatedResult.hashtags.branded.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-md text-xs bg-slate-800 text-purple-400 font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Variations */}
          {activeTab === 'variations' && (
            <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-5 space-y-4">
              <h3 className="text-sm font-bold text-white">A/B Testing Angle Variations</h3>
              <div className="space-y-3">
                {generatedResult.variations.map((v, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-slate-900/80 border border-white/[0.06] space-y-2"
                  >
                    <span className="text-xs font-bold text-[#00F59B] uppercase tracking-wider">
                      Angle: {v.angle}
                    </span>
                    <p className="text-xs text-slate-200 leading-relaxed">{v.preview}</p>
                    <button
                      onClick={() => copyToClipboard(v.preview, `var_${i}`)}
                      className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-[#00F59B] transition pt-1"
                    >
                      {copiedSection === `var_${i}` ? <Check className="w-3 h-3 text-[#00F59B]" /> : <Copy className="w-3 h-3" />}
                      <span>Copy Angle</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ContentStudioPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs text-slate-400">Loading AI Content Studio...</div>}>
      <ContentStudioContent />
    </Suspense>
  );
}
