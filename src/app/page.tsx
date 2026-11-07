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
      <nav className="sticky top-0 z-40 bg-[#0B0F17]/90 backdrop-blur-md border-b border-white/[0.08] px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#00F59B] to-[#10B981] flex items-center justify-center text-slate-950 font-black text-lg shadow-[0_0_15px_rgba(0,245,155,0.4)] group-hover:scale-105 transition">
            S
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-extrabold text-white text-base tracking-tight">SocialPilot</span>
            <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/30">
              AI
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-300">
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#growth-engine" className="hover:text-white transition">Growth Diagnostics</a>
          <a href="#channels" className="hover:text-white transition">Supported APIs</a>
          <a href="#pricing" className="hover:text-white transition">Pricing</a>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/auth/login"
            className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition"
          >
            Sign In
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_15px_rgba(0,245,155,0.3)] transition"
          >
            <span>Open Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-16 sm:pt-24 pb-20 px-4 sm:px-8 overflow-hidden">
        {/* Glow backdrop decorative gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#00F59B]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          {/* Release Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-[#00F59B]/30 text-xs font-medium text-slate-200">
            <span className="w-2 h-2 rounded-full bg-[#00F59B] animate-pulse" />
            <span className="font-semibold text-white">Next-Gen SaaS:</span>
            <span className="text-[#00F59B]">AI Growth Analyzer & Multi-Channel Commander</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.1]">
            Manage All Social Accounts.{' '}
            <span className="gradient-text-green block mt-1">
              Diagnose Why You Aren't Growing.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            The all-in-one AI platform for creators, agencies, and businesses. Connect Instagram, LinkedIn, YouTube, TikTok, X, and Facebook. Pinpoint hook decay, schedule cross-network campaigns, and automate growth strategies.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_25px_rgba(0,245,155,0.4)] transition flex items-center justify-center gap-2 group cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-slate-950" />
              <span>Launch Live Command Center</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              href="/dashboard/growth-analyzer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-white/[0.1] transition flex items-center justify-center gap-2"
            >
              <TrendingUp className="w-4 h-4 text-[#00F59B]" />
              <span>Test Growth Diagnostic Engine</span>
            </Link>
          </div>

          {/* Security & Official API Guarantee */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#00F59B]" />
              <span>Official OAuth 2.0 PKCE</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-[#00F59B]" />
              <span>Zero Password Storage</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#00F59B]" />
              <span>Verified API Permissions</span>
            </span>
          </div>
        </div>

        {/* INTERACTIVE GROWTH SCANNER PREVIEW WIDGET */}
        <div className="max-w-4xl mx-auto mt-14 rounded-2xl bg-[#0F172A]/90 border border-[#00F59B]/30 p-6 shadow-2xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#00F59B]" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Instant Algorithmic Scanner Demo
              </h3>
            </div>
            <span className="text-xs text-slate-400">Select a channel to test real diagnostics:</span>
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
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold capitalize transition cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeScannerPlatform === p
                      ? 'bg-[#00F59B]/15 border-[#00F59B] text-[#00F59B] font-bold shadow-[0_0_10px_rgba(0,245,155,0.2)]'
                      : 'bg-slate-950/70 border-white/[0.06] text-slate-400 hover:text-white'
                  }`}
                >
                  <PlatformBadge platform={p} showLabel={false} size="sm" />
                  <span>{p}</span>
                </button>
              )
            )}
          </div>

          {/* Scanner Output Box */}
          <div className="p-4 rounded-xl bg-slate-950 border border-white/[0.08] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400">
                Auditing: <b className="text-white capitalize">{activeScannerPlatform} Channel Feed</b>
              </span>
              <button
                onClick={handleRunScan}
                disabled={isScanning}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 transition cursor-pointer disabled:opacity-50"
              >
                {isScanning ? 'Analyzing Feed...' : 'Run Diagnostic Scan'}
              </button>
            </div>

            <div className="pt-2 border-t border-white/[0.06] space-y-2 text-xs">
              <div>
                <span className="font-semibold text-rose-400 block mb-0.5">
                  🔴 Problem Detected:
                </span>
                <p className="text-slate-200 font-mono text-[11px]">
                  {scannerInsights[activeScannerPlatform].issue}
                </p>
              </div>

              <div>
                <span className="font-semibold text-[#00F59B] block mb-0.5">
                  💡 Algorithmic Solution:
                </span>
                <p className="text-slate-300">
                  {scannerInsights[activeScannerPlatform].fix}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES SECTION */}
      <section id="features" className="py-20 px-4 sm:px-8 border-t border-white/[0.06] bg-slate-950/40">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              An Entire Social Media Department in One Dashboard
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Eliminate disjointed tools, manual copy-pasting, and blind guesswork.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-[#0F172A]/80 border border-white/[0.08] hover:border-[#00F59B]/40 transition space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#00F59B]/15 text-[#00F59B] flex items-center justify-center font-bold">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">AI Growth Diagnostics</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Detect 3-second hook decays, erratic publishing blackouts, weak discussion depth, and hashtag dilution with concrete data evidence.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-[#0F172A]/80 border border-white/[0.08] hover:border-[#00F59B]/40 transition space-y-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">AI Content & Reel Studio</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Generate platform-native carousels, scene-by-scene Reel plans, High-CTR thumbnail concepts, and multi-tone post variations.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-[#0F172A]/80 border border-white/[0.08] hover:border-[#00F59B]/40 transition space-y-4">
              <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-400 flex items-center justify-center font-bold">
                <Calendar className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Cross-Platform Calendar</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Drag-and-drop scheduling, team review workflows, failure retry diagnostics, and auto-publishing through official provider APIs.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-2xl bg-[#0F172A]/80 border border-white/[0.08] hover:border-[#00F59B]/40 transition space-y-4">
              <div className="w-10 h-10 rounded-xl bg-pink-500/15 text-pink-400 flex items-center justify-center font-bold">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Safe Unified Social Inbox</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Aggregate comments and direct messages. Generate smart AI replies with strict review-before-sending safeguards.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-2xl bg-[#0F172A]/80 border border-white/[0.08] hover:border-[#00F59B]/40 transition space-y-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center font-bold">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Multi-Brand Agency Workspaces</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Isolate distinct client brands, manage team seats with granular RBAC permissions, and streamline client approvals.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-2xl bg-[#0F172A]/80 border border-white/[0.08] hover:border-[#00F59B]/40 transition space-y-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center font-bold">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Automated PDF Growth Reports</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Generate high-resolution executive growth retrospectives ready for stakeholder presentation and export.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-20 px-4 sm:px-8 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Transparent, Scalable SaaS Plans
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Start with the starter tier or scale across multiple client brands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Free */}
            <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/[0.08] space-y-5 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-xs font-bold text-slate-400 uppercase">Starter Free</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-white">$0</span>
                  <span className="text-xs text-slate-400">/ forever</span>
                </div>
                <p className="text-xs text-slate-400">Best for individual creator testing.</p>

                <ul className="space-y-2 text-xs text-slate-300 pt-3 border-t border-white/[0.06]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00F59B]" />
                    <span>Up to 2 Connected Accounts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00F59B]" />
                    <span>50 AI Studio Generations/mo</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00F59B]" />
                    <span>Standard Calendar</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/dashboard"
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700 transition text-center block"
              >
                Get Started Free
              </Link>
            </div>

            {/* Pro */}
            <div className="p-6 rounded-2xl bg-[#101B2E] border border-[#00F59B] shadow-[0_0_25px_-5px_rgba(0,245,155,0.25)] space-y-5 flex flex-col justify-between relative">
              <div className="absolute -top-3 right-5 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#00F59B] text-slate-950">
                Most Popular
              </div>

              <div className="space-y-3">
                <span className="text-xs font-bold text-[#00F59B] uppercase">Growth Pro</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-white">$29</span>
                  <span className="text-xs text-slate-400">/ month</span>
                </div>
                <p className="text-xs text-slate-300">For scaling brands and power creators.</p>

                <ul className="space-y-2 text-xs text-slate-300 pt-3 border-t border-white/[0.06]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00F59B]" />
                    <span>Up to 5 Connected Accounts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00F59B]" />
                    <span>250 AI Studio Generations/mo</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00F59B]" />
                    <span>Full AI Growth Analyzer</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00F59B]" />
                    <span>30-Day Guided Roadmap</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00F59B]" />
                    <span>Optimal Posting Times Matrix</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/dashboard/billing"
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 transition text-center block shadow-[0_0_12px_rgba(0,245,155,0.3)]"
              >
                Start 14-Day Free Trial
              </Link>
            </div>

            {/* Agency */}
            <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/[0.08] space-y-5 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-xs font-bold text-purple-400 uppercase">Agency Scale</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-white">$99</span>
                  <span className="text-xs text-slate-400">/ month</span>
                </div>
                <p className="text-xs text-slate-400">For agencies managing client portfolios.</p>

                <ul className="space-y-2 text-xs text-slate-300 pt-3 border-t border-white/[0.06]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00F59B]" />
                    <span>Up to 15 Connected Accounts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00F59B]" />
                    <span>1,000 AI Studio Generations/mo</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00F59B]" />
                    <span>Multi-Brand Workspaces (10 Brands)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00F59B]" />
                    <span>Approval Workflows & Team RBAC</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00F59B]" />
                    <span>White-label PDF Reports</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/dashboard/billing"
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700 transition text-center block"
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
