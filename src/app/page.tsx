'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PlatformBadge } from '@/components/PlatformBadge';
import { Platform } from '@/types';
import {
  TrendingUp,
  Sparkles,
  Share2,
  Calendar,
  MessageSquare,
  ShieldCheck,
  Zap,
  ArrowRight,
  CheckCircle2,
  Lock,
  Play,
  Layers,
  ChevronRight,
  BarChart3,
  Users,
  Compass
} from 'lucide-react';

export default function LandingPage() {
  const [activeScannerPlatform, setActiveScannerPlatform] = useState<Platform>('tiktok');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);

  const scannerInsights: Record<Platform, { issue: string; impact: string; fix: string; retention: string }> = {
    tiktok: {
      issue: 'Critical 2.4s Hook Decay: 64% audience drop-off before 3s mark.',
      impact: 'High Algorithm Penalty',
      fix: 'Cut introductory logo cards; open directly in media res with visual contrast.',
      retention: '35.8% (Target: 74%)',
    },
    x: {
      issue: 'Erratic Publishing Cadence: 4.8-day gaps between tweets.',
      impact: 'Timeline Priority Drop',
      fix: 'Batch schedule 2-3 tweets daily and 1 comprehensive breakdown thread on Thursdays.',
      retention: '41% lower reach after gaps',
    },
    linkedin: {
      issue: 'Weak Call-to-Action: Passive closing questions resulting in 0.28% comments.',
      impact: 'Suppressed Discussion Depth',
      fix: 'Replace closing statements with polarizing binary debate questions.',
      retention: '0.28% Comment Conversion',
    },
    youtube: {
      issue: 'Tutorial Mid-Video Retention Slump at minutes 4:00 - 6:30.',
      impact: 'Watch Time Reduction',
      fix: 'Add kinetic b-roll overlays and camera zooms every 8-12 seconds.',
      retention: '32% mid-drop',
    },
    instagram: {
      issue: 'Saturated Mega-Hashtags: >40M posts drowning out discovery.',
      impact: 'Discovery Dilution',
      fix: 'Adopt 3-tier semantic hashtag clustering (3 broad, 5 niche, 2 branded).',
      retention: '1.9% hashtag reach',
    },
    facebook: {
      issue: 'Image-only reach declining; algorithm prioritizing native Reels.',
      impact: 'Low organic distribution',
      fix: 'Cross-post vertical video clips with captions embedded.',
      retention: '0.8% organic reach',
    },
  };

  const handleRunScan = () => {
    setIsScanning(true);
    setScanResult(null);
    setTimeout(() => {
      setIsScanning(false);
      setScanResult(scannerInsights[activeScannerPlatform].issue);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 flex flex-col selection:bg-[#00F59B]/20 selection:text-[#00F59B]">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-40 bg-[#0B0F17]/95 backdrop-blur-md border-b-2 border-white/10 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#00F59B] to-[#10B981] flex items-center justify-center text-slate-950 font-black text-lg border-2 border-black shadow-[2px_2px_0px_#fff] group-hover:scale-105 transition">
            S
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-black text-white text-base tracking-tight uppercase">SocialPilot</span>
            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-[#00F59B] text-slate-950 border border-black shadow-[1px_1px_0px_#fff]">
              AI
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-slate-300">
          <a href="#features" className="hover:text-[#00F59B] transition">Features</a>
          <a href="#growth-engine" className="hover:text-[#00F59B] transition">Why Am I Not Growing?</a>
          <a href="#channels" className="hover:text-[#00F59B] transition">Connected Channels</a>
          <a href="#pricing" className="hover:text-[#00F59B] transition">Pricing</a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/auth/login"
            className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white transition"
          >
            Sign In
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#fff] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition"
          >
            <span>Open Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-16 sm:pt-24 pb-20 px-4 sm:px-8 overflow-hidden">
        {/* Glow backdrop decorative gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#00F59B]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          {/* Release Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border-2 border-white/20 shadow-[2px_2px_0px_#00F59B] text-xs font-bold text-slate-200">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00F59B] animate-pulse" />
            <span className="font-black text-white uppercase">The Easy Social Media AI</span>
            <span className="text-[#00F59B] font-mono">| Simple 3-Step Content & Fixes</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.1] uppercase">
            All Your Social Accounts.{' '}
            <span className="text-[#00F59B] block mt-1">
              Zero Guesswork. 100% Growth.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-medium">
            The simplest tool for creators and businesses. Post to Instagram, LinkedIn, YouTube, TikTok, X, and Facebook in one click. Discover exactly why your views are stuck and fix them in seconds.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[4px_4px_0px_#fff] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition flex items-center justify-center gap-2 group cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-slate-950" />
              <span>Launch Live Dashboard (No Signup Needed)</span>
              <ArrowRight className="w-4 h-4 stroke-[3] group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              href="/dashboard/growth-analyzer"
              className="w-full sm:w-auto px-7 py-4 rounded-xl text-sm font-black uppercase bg-[#1E293B] hover:bg-slate-800 text-white border-2 border-white/20 shadow-[4px_4px_0px_#00F59B] active:translate-x-0.5 active:translate-y-0.5 transition flex items-center justify-center gap-2"
            >
              <TrendingUp className="w-4 h-4 text-[#00F59B]" />
              <span>See Why Views Are Low</span>
            </Link>
          </div>

          {/* Security & Official API Guarantee */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300 font-bold">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#00F59B]" />
              <span>Official OAuth 2.0 Security</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-[#00F59B]" />
              <span>Never Enter Your Password</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#00F59B]" />
              <span>100% Safe For Non-Tech Users</span>
            </span>
          </div>
        </div>

        {/* INTERACTIVE GROWTH SCANNER PREVIEW WIDGET */}
        <div className="max-w-4xl mx-auto mt-14 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[6px_6px_0px_#00F59B] p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-white/10">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#00F59B]" />
              <h3 className="text-sm font-black text-white uppercase tracking-wider">
                Interactive Fix-My-Growth Test
              </h3>
            </div>
            <span className="text-xs text-slate-300 font-bold">Pick your platform to see a real audit:</span>
          </div>

          {/* Channel selector */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {(['tiktok', 'x', 'linkedin', 'youtube', 'instagram', 'facebook'] as Platform[]).map(
              (p) => (
                <button
                  key={p}
                  onClick={() => {
                    setActiveScannerPlatform(p);
                    setScanResult(null);
                  }}
                  className={`py-2 px-3 rounded-xl border-2 text-xs font-black capitalize transition cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeScannerPlatform === p
                      ? 'bg-[#00F59B] border-black text-slate-950 shadow-[2px_2px_0px_#fff]'
                      : 'bg-slate-950 border-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  <PlatformBadge platform={p} showLabel={false} size="sm" />
                  <span>{p}</span>
                </button>
              )
            )}
          </div>

          {/* Scanner Output Box */}
          <div className="p-4 rounded-xl bg-slate-950 border-2 border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-400">
                Auditing: <b className="text-white capitalize">{activeScannerPlatform} Channel Feed</b>
              </span>
              <button
                onClick={handleRunScan}
                disabled={isScanning}
                className="px-3.5 py-2 rounded-xl text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff] active:translate-x-0.5 active:translate-y-0.5 transition cursor-pointer disabled:opacity-50"
              >
                {isScanning ? 'Diagnosing...' : 'Test Audit Now'}
              </button>
            </div>

            <div className="pt-2 border-t-2 border-white/10 space-y-2 text-xs">
              <div>
                <span className="font-black text-rose-400 uppercase block mb-0.5">
                  🔴 What's Hurting Your Reach:
                </span>
                <p className="text-slate-200 font-bold text-xs leading-relaxed">
                  {scannerInsights[activeScannerPlatform].issue}
                </p>
              </div>

              <div>
                <span className="font-black text-[#00F59B] uppercase block mb-0.5">
                  💡 Easy 1-Click Fix:
                </span>
                <p className="text-slate-300 font-medium">
                  {scannerInsights[activeScannerPlatform].fix}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES SECTION */}
      <section id="features" className="py-20 px-4 sm:px-8 border-t-2 border-white/10 bg-slate-950/60">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
              Everything You Need in One Clean App
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-medium">
              No tech jargon. No complicated dashboards. Just 1-click tools that actually grow your channels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#00F59B] space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#00F59B] text-slate-950 flex items-center justify-center font-black border-2 border-black shadow-[2px_2px_0px_#fff]">
                <TrendingUp className="w-6 h-6 stroke-[3]" />
              </div>
              <h3 className="text-base font-black text-white uppercase">Why Am I Not Growing?</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                Our AI scans your posts and tells you in plain English why people swipe away—like opening hooks that are too slow or boring captions.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#38BDF8] space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-400 text-slate-950 flex items-center justify-center font-black border-2 border-black shadow-[2px_2px_0px_#fff]">
                <Sparkles className="w-6 h-6 stroke-[3]" />
              </div>
              <h3 className="text-base font-black text-white uppercase">Express 3-Step AI Writer</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                Pick your platform, choose your goal (like "Grow Followers" or "Get Leads"), and get a complete, high-performing post in 3 seconds.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#A855F7] space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-400 text-slate-950 flex items-center justify-center font-black border-2 border-black shadow-[2px_2px_0px_#fff]">
                <Calendar className="w-6 h-6 stroke-[3]" />
              </div>
              <h3 className="text-base font-black text-white uppercase">One-Click Visual Calendar</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                See all your upcoming posts at a glance. Schedule across all 6 networks and let SocialPilot publish them automatically.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#F43F5E] space-y-4">
              <div className="w-12 h-12 rounded-xl bg-rose-400 text-slate-950 flex items-center justify-center font-black border-2 border-black shadow-[2px_2px_0px_#fff]">
                <MessageSquare className="w-6 h-6 stroke-[3]" />
              </div>
              <h3 className="text-base font-black text-white uppercase">100% Safe Inbox</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                All your comments and DMs in one inbox. Generate smart replies with AI, but nothing is ever sent without your 1-click confirmation.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#F59E0B] space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black border-2 border-black shadow-[2px_2px_0px_#fff]">
                <Layers className="w-6 h-6 stroke-[3]" />
              </div>
              <h3 className="text-base font-black text-white uppercase">Multiple Brand Workspaces</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                Managing clients or multiple side projects? Keep each brand's accounts, calendar, and tone guidelines cleanly separated.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#10B981] space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-400 text-slate-950 flex items-center justify-center font-black border-2 border-black shadow-[2px_2px_0px_#fff]">
                <BarChart3 className="w-6 h-6 stroke-[3]" />
              </div>
              <h3 className="text-base font-black text-white uppercase">Weekly 1-Click PDF Reports</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                Download a clean, printable report anytime to show your clients or team how many real followers, views, and clicks you gained.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-20 px-4 sm:px-8 border-t-2 border-white/10">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
              Simple, Honest Pricing
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-medium">
              Start free today. Upgrade only when your audience starts growing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Free */}
            <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#1E293B] space-y-5 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-xs font-black text-slate-400 uppercase">Starter Free</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-white">$0</span>
                  <span className="text-xs text-slate-400 font-bold">/ forever</span>
                </div>
                <p className="text-xs text-slate-300 font-medium">Perfect for testing with your personal accounts.</p>

                <ul className="space-y-2.5 text-xs text-slate-300 pt-3 border-t-2 border-white/10 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00F59B] stroke-[3]" />
                    <span>Up to 2 Connected Accounts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00F59B] stroke-[3]" />
                    <span>50 AI Posts per Month</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00F59B] stroke-[3]" />
                    <span>Visual Content Calendar</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/dashboard"
                className="w-full py-3 rounded-xl text-xs font-black uppercase bg-[#1E293B] text-slate-200 hover:text-white border-2 border-white/20 shadow-[2px_2px_0px_#fff] active:translate-x-0.5 active:translate-y-0.5 text-center block"
              >
                Start Free (No Card)
              </Link>
            </div>

            {/* Pro */}
            <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-[#00F59B] shadow-[6px_6px_0px_#00F59B] space-y-5 flex flex-col justify-between relative">
              <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-md text-[10px] font-black uppercase bg-[#00F59B] text-slate-950 border border-black shadow-[1px_1px_0px_#fff]">
                Most Popular
              </div>

              <div className="space-y-3">
                <span className="text-xs font-black text-[#00F59B] uppercase">Growth Pro</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-white">$499</span>
                  <span className="text-xs text-slate-400 font-bold">/ month</span>
                </div>
                <p className="text-xs text-slate-300 font-medium">For creators and businesses wanting serious reach.</p>

                <ul className="space-y-2.5 text-xs text-slate-200 pt-3 border-t-2 border-white/10 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00F59B] stroke-[3]" />
                    <span>Up to 5 Connected Accounts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00F59B] stroke-[3]" />
                    <span>250 AI Posts per Month</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00F59B] stroke-[3]" />
                    <span>Full "Why Am I Not Growing?" Engine</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00F59B] stroke-[3]" />
                    <span>7-Day & 30-Day Guided Plan</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00F59B] stroke-[3]" />
                    <span>Best Times to Post Schedule</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/dashboard/billing"
                className="w-full py-3 rounded-xl text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#fff] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none text-center block transition"
              >
                Start 14-Day Free Pro Trial
              </Link>
            </div>

            {/* Agency */}
            <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#A855F7] space-y-5 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-xs font-black text-purple-400 uppercase">Agency Scale</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-white">$999</span>
                  <span className="text-xs text-slate-400 font-bold">/ month</span>
                </div>
                <p className="text-xs text-slate-300 font-medium">For agencies managing client social media.</p>

                <ul className="space-y-2.5 text-xs text-slate-300 pt-3 border-t-2 border-white/10 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00F59B] stroke-[3]" />
                    <span>Up to 15 Connected Accounts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00F59B] stroke-[3]" />
                    <span>1,000 AI Posts per Month</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00F59B] stroke-[3]" />
                    <span>10 Separate Client Brand Workspaces</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00F59B] stroke-[3]" />
                    <span>Team Roles & Client Post Approvals</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00F59B] stroke-[3]" />
                    <span>Client-Ready PDF Reports</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/dashboard/billing"
                className="w-full py-3 rounded-xl text-xs font-black uppercase bg-[#1E293B] text-slate-200 hover:text-white border-2 border-white/20 shadow-[2px_2px_0px_#A855F7] active:translate-x-0.5 active:translate-y-0.5 text-center block transition"
              >
                Scale Agency Operations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-white/[0.08] bg-[#0B0F17] py-10 px-4 sm:px-8 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white text-sm">SocialPilot AI</span>
            <span>• Next-Gen Social Growth & Automation</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="hover:text-slate-300 transition">Command Center</Link>
            <Link href="/dashboard/growth-analyzer" className="hover:text-slate-300 transition">Growth Engine</Link>
            <Link href="/dashboard/accounts" className="hover:text-slate-300 transition">API Integrations</Link>
            <Link href="/dashboard/settings" className="hover:text-slate-300 transition">Security & Privacy</Link>
          </div>

          <div>
            © 2026 SocialPilot AI Inc. Built for high-velocity creators and agencies.
          </div>
        </div>
      </footer>
    </div>
  );
}
