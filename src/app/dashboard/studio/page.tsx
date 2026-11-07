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

  const [wizardMode, setWizardMode] = useState<'simple' | 'advanced'>('simple');
  const [platform, setPlatform] = useState<Platform>(initialPlatform);
  const [selectedGoal, setSelectedGoal] = useState<string>('followers');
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

  // Quick Starter Prompts for non-tech users
  const quickStarters = [
    { title: 'Behind the Scenes', prompt: 'Behind the scenes: The real way we build and ship our product without burning out' },
    { title: '3 Common Mistakes', prompt: '3 costly mistakes people make when trying to grow on social media in 2026' },
    { title: 'Big Lesson', prompt: 'The most expensive business lesson I learned this year and what I do differently now' },
    { title: 'Helpful Checklist', prompt: 'A simple 5-step checklist anyone can use to get their first 1,000 engaged followers' },
  ];

  const goals = [
    { id: 'followers', label: 'Grow Followers', icon: '🚀', desc: 'High discoverability and pattern interrupts' },
    { id: 'sales', label: 'Sell / Get Leads', icon: '💰', desc: 'Clear value proposition with direct CTA' },
    { id: 'comments', label: 'Spark Comments', icon: '🗣️', desc: 'Contrarian question or active debate' },
    { id: 'tips', label: 'Share Helpful Tip', icon: '💡', desc: 'Actionable, save-worthy step-by-step insight' },
    { id: 'humor', label: 'Relatable & Funny', icon: '😂', desc: 'Lighthearted relatable observation' },
  ];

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

    const effectiveTone = wizardMode === 'simple'
      ? (selectedGoal === 'humor' ? 'funny' : selectedGoal === 'sales' ? 'urgent' : selectedGoal === 'tips' ? 'educational' : 'engaging')
      : tone;
    const effectiveInstructions = wizardMode === 'simple'
      ? `Main goal: ${selectedGoal}. Write in clear, everyday language that hooks people in the first 3 seconds. Use short punchy lines and avoid corporate jargon.`
      : customInstructions;

    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform,
          topic,
          niche,
          tone: effectiveTone,
          targetAudience,
          customInstructions: effectiveInstructions,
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
    scheduledDate.setHours(10, 0, 0, 0);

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
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Neo-Brutalist Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-white/10">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              AI Post Writer
            </h1>
            <span className="px-3 py-1 rounded-lg text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff]">
              Easy Mode
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
            Turn any idea into a high-engagement post for any social platform in seconds.
          </p>
        </div>

        {/* Simple vs Pro Mode Switch */}
        <div className="flex items-center gap-2">
          <div className="inline-flex p-1 rounded-xl bg-slate-950 border-2 border-white/20 shadow-[3px_3px_0px_#00F59B]">
            <button
              onClick={() => setWizardMode('simple')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-black transition cursor-pointer flex items-center gap-1.5 ${
                wizardMode === 'simple'
                  ? 'bg-[#00F59B] text-slate-950 border border-black shadow-[1px_1px_0px_#000]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>⚡ Simple (3 Steps)</span>
            </button>
            <button
              onClick={() => setWizardMode('advanced')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-black transition cursor-pointer flex items-center gap-1.5 ${
                wizardMode === 'advanced'
                  ? 'bg-[#00F59B] text-slate-950 border border-black shadow-[1px_1px_0px_#000]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>⚙️ Pro Settings</span>
            </button>
          </div>

          {savedSuccess && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff] animate-in fade-in">
              <Check className="w-4 h-4 stroke-[3]" />
              <span>Saved to Calendar!</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Studio Grid: Controls on Left, Outputs on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Config Panel (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#00F59B] space-y-5">
            {/* Step 1: Target Platform */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-md bg-[#00F59B] text-slate-950 flex items-center justify-center text-[11px] font-black border border-black">
                    1
                  </span>
                  Choose Where to Post
                </label>
                <span className="text-[11px] text-[#00F59B] font-bold capitalize">
                  {platform} Selected
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(['linkedin', 'x', 'instagram', 'tiktok', 'youtube', 'facebook'] as Platform[]).map(
                  (p) => {
                    const isSelected = platform === p;
                    const meta = platformMeta[p];
                    return (
                      <button
                        key={p}
                        onClick={() => setPlatform(p)}
                        className={`flex items-center gap-2 p-2.5 rounded-xl border-2 text-xs font-bold transition cursor-pointer ${
                          isSelected
                            ? 'bg-[#00F59B] text-slate-950 border-black shadow-[3px_3px_0px_#ffffff] scale-[1.02]'
                            : 'bg-slate-900 border-white/10 text-slate-300 hover:text-white hover:border-white/30'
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

            {/* Step 2: In Simple Mode, pick the goal */}
            {wizardMode === 'simple' ? (
              <div>
                <label className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5 mb-2">
                  <span className="w-5 h-5 rounded-md bg-[#38BDF8] text-slate-950 flex items-center justify-center text-[11px] font-black border border-black">
                    2
                  </span>
                  What is your main goal?
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {goals.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => setSelectedGoal(g.id)}
                      className={`p-2.5 rounded-xl border-2 text-left transition cursor-pointer flex items-center gap-2.5 ${
                        selectedGoal === g.id
                          ? 'bg-[#38BDF8] text-slate-950 border-black shadow-[2px_2px_0px_#ffffff]'
                          : 'bg-slate-900 border-white/10 text-slate-300 hover:border-white/30'
                      }`}
                    >
                      <span className="text-xl">{g.icon}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold truncate">{g.label}</div>
                        <div className={`text-[10px] truncate ${selectedGoal === g.id ? 'text-slate-900 font-medium' : 'text-slate-400'}`}>
                          {g.desc}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Advanced Mode parameters */
              <div className="space-y-4 pt-1 border-t-2 border-white/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                      Your Niche
                    </label>
                    <input
                      type="text"
                      value={niche}
                      onChange={(e) => setNiche(e.target.value)}
                      placeholder="e.g. Real Estate, Fitness, SaaS"
                      className="w-full text-xs rounded-xl bg-slate-950 border-2 border-white/20 p-2.5 text-white focus:outline-none focus:border-[#00F59B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                      Target Audience
                    </label>
                    <input
                      type="text"
                      value={targetAudience}
                      onChange={(e) => setTargetAudience(e.target.value)}
                      placeholder="e.g. Busy Moms, Tech Founders"
                      className="w-full text-xs rounded-xl bg-slate-950 border-2 border-white/20 p-2.5 text-white focus:outline-none focus:border-[#00F59B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1.5">
                    Tone of Voice
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {(['engaging', 'casual', 'funny', 'educational', 'professional', 'luxury'] as StudioTone[]).map((t) => (
                      <button
                        key={t}
                        onClick={() => setTone(t)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold capitalize transition cursor-pointer border ${
                          tone === t
                            ? 'bg-[#00F59B] text-slate-950 border-black shadow-[1px_1px_0px_#fff]'
                            : 'bg-slate-900 text-slate-400 border-white/10 hover:text-white'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: What do you want to talk about? */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-md bg-[#F43F5E] text-white flex items-center justify-center text-[11px] font-black border border-black">
                    3
                  </span>
                  What is this post about?
                </label>
                <span className="text-[10px] text-slate-400 font-mono">Any rough idea works!</span>
              </div>

              <textarea
                rows={3}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Type anything, e.g.: We just hit 1,000 customers! Here's what we learned..."
                className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/20 p-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#00F59B]"
              />

              {/* 1-Click Starter Prompts */}
              <div className="mt-2 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Need inspiration? Click any starter idea:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {quickStarters.map((qs, idx) => (
                    <button
                      key={idx}
                      onClick={() => setTopic(qs.prompt)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-[#00F59B] border border-white/10 hover:border-[#00F59B]/50 transition cursor-pointer text-left"
                    >
                      ⚡ {qs.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Giant Brutalist Action Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !topic.trim()}
              className="w-full py-3.5 rounded-xl text-sm font-black bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#ffffff] hover:shadow-[4px_4px_0px_#ffffff] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Wand2 className={`w-4 h-4 stroke-[2.5] ${isGenerating ? 'animate-spin' : ''}`} />
              <span>{isGenerating ? 'Writing Your Post...' : '✨ Write My Post Now (3 Seconds)'}</span>
            </button>
          </div>
        </div>

        {/* Right Output & Interactive Mockup Panel (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Output Navigation Tabs & Quick Action Buttons */}
          <div className="p-2 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[3px_3px_0px_#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex gap-1.5 overflow-x-auto">
              {[
                { id: 'preview', label: '📱 Ready Post Preview' },
                { id: 'hooks', label: `🪝 5 Hooks (${generatedResult.hooks.length})` },
                { id: 'ctas', label: `🎯 CTAs (${generatedResult.ctas.length})` },
                { id: 'hashtags', label: '#️⃣ Hashtags' },
                { id: 'variations', label: '🔄 Other Angles' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff]'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => handleSaveToCalendar(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff] hover:-translate-x-0.5 transition cursor-pointer"
                title="Schedule this post for tomorrow at 10 AM"
              >
                <Calendar className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Schedule Post</span>
              </button>

              <button
                onClick={() => handleSaveToCalendar(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-slate-200 hover:text-white border-2 border-white/20 hover:border-white/40 transition cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Draft</span>
              </button>
            </div>
          </div>

          {/* TAB 1: Live Feed Mockup */}
          {activeTab === 'preview' && (
            <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#00F59B] p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b-2 border-white/10">
                <div className="flex items-center gap-2">
                  <PlatformBadge platform={platform} />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Live Feed Preview</span>
                </div>
                <button
                  onClick={() => copyToClipboard(generatedResult.body, 'body')}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-black bg-[#00F59B] text-slate-950 border border-black shadow-[1px_1px_0px_#000] hover:-translate-x-0.5 transition cursor-pointer"
                >
                  {copiedSection === 'body' ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Full Post</span>
                    </>
                  )}
                </button>
              </div>

              {/* Feed Card Mockup */}
              <div className="max-w-xl mx-auto rounded-xl bg-slate-950 border-2 border-white/20 p-5 shadow-[4px_4px_0px_#00F59B] space-y-3">
                {/* Author row */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#00F59B] text-slate-950 flex items-center justify-center font-black text-sm border-2 border-black">
                    ⚡
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-black text-white truncate">{workspace.name}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                      <span className="text-[11px] text-[#00F59B] font-extrabold">Follow</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium truncate">{workspace.brandVoice || 'Official Account'} • Just now • 🌐</p>
                  </div>
                </div>

                {/* Post Body */}
                <div className="text-xs text-slate-100 whitespace-pre-line leading-relaxed font-medium">
                  {generatedResult.body}
                </div>

                {/* Hashtags display */}
                <div className="flex flex-wrap gap-1 text-[11px] font-bold text-[#00F59B]">
                  {generatedResult.hashtags.broad.map((tag) => (
                    <span key={tag} className="hover:underline cursor-pointer">{tag}</span>
                  ))}
                  {generatedResult.hashtags.niche.map((tag) => (
                    <span key={tag} className="hover:underline cursor-pointer">{tag}</span>
                  ))}
                </div>

                {/* Mock Image Attachment */}
                <div className="rounded-xl overflow-hidden border-2 border-white/10 relative aspect-video bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80"
                    alt="Visual Preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-md bg-black/85 text-[10px] font-black text-[#00F59B] border border-white/20">
                    Auto-Formatted Visual
                  </div>
                </div>

                {/* Interaction Footer Bar */}
                <div className="flex items-center justify-between pt-3 border-t-2 border-white/10 text-xs font-bold text-slate-400">
                  <div className="flex items-center gap-1.5 hover:text-rose-400 cursor-pointer">
                    <Heart className="w-4 h-4" />
                    <span>342 Likes</span>
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-cyan-400 cursor-pointer">
                    <MessageCircle className="w-4 h-4" />
                    <span>48 Comments</span>
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-[#00F59B] cursor-pointer">
                    <Repeat className="w-4 h-4" />
                    <span>29 Reposts</span>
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
            <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#F43F5E] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-2">
                    <Flame className="w-4 h-4 text-rose-400 stroke-[2.5]" />
                    <span>5 High-Converting Opening Hooks</span>
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Click any hook to copy or swap it as the first line of your post!
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {generatedResult.hooks.map((h, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-slate-900 border-2 border-white/10 hover:border-[#00F59B] transition flex items-start justify-between gap-3 group"
                  >
                    <div className="flex items-start gap-2.5 flex-1">
                      <span className="w-5 h-5 rounded-md bg-[#00F59B] text-slate-950 flex items-center justify-center text-xs font-black shrink-0 border border-black">
                        {i + 1}
                      </span>
                      <p className="text-xs text-slate-100 font-medium leading-relaxed">{h}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(h, `hook_${i}`)}
                      className="shrink-0 px-2.5 py-1 rounded-lg text-xs font-black bg-slate-800 text-slate-300 hover:text-slate-950 hover:bg-[#00F59B] border border-white/20 hover:border-black transition"
                    >
                      {copiedSection === `hook_${i}` ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: CTAs List */}
          {activeTab === 'ctas' && (
            <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#38BDF8] p-5 space-y-4">
              <h3 className="text-sm font-black uppercase tracking-wider text-white">Call-to-Action Endings</h3>
              <p className="text-xs text-slate-300">
                End your post with these proven triggers to get more replies, reposts, or sales.
              </p>
              <div className="space-y-3">
                {generatedResult.ctas.map((cta, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-slate-900 border-2 border-white/10 hover:border-[#38BDF8] flex items-start justify-between gap-3"
                  >
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#38BDF8] block mb-1">
                        {cta.type}
                      </span>
                      <p className="text-xs text-slate-100 font-medium">{cta.text}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(cta.text, `cta_${i}`)}
                      className="px-2.5 py-1 rounded-lg text-xs font-black bg-slate-800 text-slate-300 hover:text-slate-950 hover:bg-[#38BDF8] border border-white/20 hover:border-black transition shrink-0"
                    >
                      {copiedSection === `cta_${i}` ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Hashtags */}
          {activeTab === 'hashtags' && (
            <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#A855F7] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black uppercase tracking-wider text-white">Targeted Hashtags</h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Categorized by size to prevent algorithm shadowbanning.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const allTags = [...generatedResult.hashtags.broad, ...generatedResult.hashtags.niche, ...generatedResult.hashtags.branded].join(' ');
                    copyToClipboard(allTags, 'all_hashtags');
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs font-black bg-purple-500 text-white border border-black shadow-[2px_2px_0px_#fff] hover:-translate-x-0.5 transition cursor-pointer"
                >
                  {copiedSection === 'all_hashtags' ? 'Copied All!' : 'Copy All Tags'}
                </button>
              </div>

              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-slate-900 border-2 border-white/10">
                  <span className="text-xs font-extrabold text-cyan-400 block mb-2 uppercase">
                    Broad Audience Tags
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {generatedResult.hashtags.broad.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-lg text-xs bg-slate-950 text-cyan-300 font-mono border border-cyan-400/30">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900 border-2 border-white/10">
                  <span className="text-xs font-extrabold text-[#00F59B] block mb-2 uppercase">
                    Niche Community Tags
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {generatedResult.hashtags.niche.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-lg text-xs bg-slate-950 text-[#00F59B] font-mono border border-[#00F59B]/30">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900 border-2 border-white/10">
                  <span className="text-xs font-extrabold text-purple-400 block mb-2 uppercase">
                    Brand & Campaign Tags
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {generatedResult.hashtags.branded.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-lg text-xs bg-slate-950 text-purple-300 font-mono border border-purple-400/30">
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
            <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#F59E0B] p-5 space-y-4">
              <h3 className="text-sm font-black uppercase tracking-wider text-white">Alternative Post Angles</h3>
              <div className="space-y-3">
                {generatedResult.variations.map((v, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-slate-900 border-2 border-white/10 hover:border-amber-400 space-y-2"
                  >
                    <span className="text-xs font-black text-amber-400 uppercase tracking-wider">
                      Angle: {v.angle}
                    </span>
                    <p className="text-xs text-slate-100 font-medium leading-relaxed">{v.preview}</p>
                    <button
                      onClick={() => copyToClipboard(v.preview, `var_${i}`)}
                      className="px-2.5 py-1 rounded-lg text-xs font-black bg-slate-800 text-slate-300 hover:text-slate-950 hover:bg-amber-400 border border-white/20 hover:border-black transition"
                    >
                      {copiedSection === `var_${i}` ? 'Copied!' : 'Copy This Angle'}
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
