'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import { RetentionGraph } from '@/components/RetentionGraph';
import { PlatformBadge } from '@/components/PlatformBadge';
import { Platform, GrowthDiagnostic } from '@/types';
import {
  TrendingUp,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Filter,
  ShieldCheck,
  RefreshCw,
  Zap,
  Info,
  Layers,
  ChevronDown,
  Check
} from 'lucide-react';
import Link from 'next/link';

export default function GrowthAnalyzerPage() {
  const { diagnostics, accounts, addTask } = useSocialPilotStore();
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | 'all'>('all');
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [addedTasks, setAddedTasks] = useState<Record<string, boolean>>({});

  const filteredDiagnostics = selectedPlatform === 'all'
    ? diagnostics
    : diagnostics.filter((d) => d.platform === selectedPlatform);

  const criticalIssuesCount = diagnostics.filter((d) => d.impactLevel === 'critical').length;
  const highIssuesCount = diagnostics.filter((d) => d.impactLevel === 'high').length;

  const handleAddTaskToCoach = (diag: GrowthDiagnostic) => {
    addTask(
      diag.actionableTask.title,
      diag.recommendedSolution,
      diag.category === 'hooks' ? 'hook' : diag.category === 'cadence' ? 'consistency' : 'engagement',
      diag.platform
    );
    setAddedTasks((prev) => ({ ...prev, [diag.id]: true }));
  };

  const handleReScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
    }, 1200);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              AI Growth Analyzer
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/30">
              Flagship Engine
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Algorithmic root-cause analysis based on verified performance data across all connected channels.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleReScan}
            disabled={isScanning}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 border border-white/[0.08] transition disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin text-[#00F59B]' : ''}`} />
            <span>{isScanning ? 'Re-analyzing Feed Data...' : 'Re-run Diagnostic Audit'}</span>
          </button>

          <Link
            href="/dashboard/growth-coach"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_15px_rgba(0,245,155,0.3)] transition"
          >
            <span>Open Growth Coach</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Compliance & Methodology Banner */}
      <div className="p-4 rounded-xl bg-slate-900/70 border border-white/[0.08] flex items-start gap-3">
        <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            <span className="font-semibold text-white">Data Integrity & Algorithmic Diagnostics Protocol:</span>{' '}
            SocialPilot AI evaluates actual historical post metrics, dwell time, and comment depth against platform algorithms. We distinguish directly measured metrics from projections and do not promise artificial viral guarantees.
          </p>
          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Verified Measured Account Data
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              Algorithmic Benchmark Model
            </span>
          </div>
        </div>
      </div>

      {/* Account Health Index & Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-gradient-to-br from-[#10192A] to-[#0A1220] border border-[#00F59B]/30 shadow-[0_0_20px_-5px_rgba(0,245,155,0.15)]">
          <div className="flex items-center justify-between text-xs text-slate-400 uppercase font-semibold">
            <span>Overall Growth Index</span>
            <Zap className="w-4 h-4 text-[#00F59B]" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">74</span>
            <span className="text-xs text-slate-400">/ 100</span>
          </div>
          <p className="mt-2 text-xs text-emerald-400 font-medium">
            Moderate Growth Velocity • 5 Bottlenecks
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-white/[0.08]">
          <div className="flex items-center justify-between text-xs text-slate-400 uppercase font-semibold">
            <span>Critical Bottlenecks</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-rose-400">{criticalIssuesCount}</span>
            <span className="text-xs text-slate-400">Immediate Action</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Hook Decay at 2.4s in short-form video
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-white/[0.08]">
          <div className="flex items-center justify-between text-xs text-slate-400 uppercase font-semibold">
            <span>High Impact Issues</span>
            <TrendingUp className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-amber-400">{highIssuesCount}</span>
            <span className="text-xs text-slate-400">Impression Leaks</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Publishing Gaps & Passive CTAs
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-white/[0.08]">
          <div className="flex items-center justify-between text-xs text-slate-400 uppercase font-semibold">
            <span>Estimated Reach Unlock</span>
            <Sparkles className="w-4 h-4 text-[#00F59B]" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">+48.5K</span>
            <span className="text-xs text-[#00F59B]">Reach / mo</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            If recommended solutions are applied
          </p>
        </div>
      </div>

      {/* Interactive Video Retention Graph Deep Dive */}
      <RetentionGraph />

      {/* Filter by Platform Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedPlatform('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              selectedPlatform === 'all'
                ? 'bg-[#00F59B] text-slate-950 font-bold'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-white/[0.08]'
            }`}
          >
            All Channels ({diagnostics.length})
          </button>
          {(['tiktok', 'x', 'linkedin', 'instagram', 'youtube'] as Platform[]).map((p) => {
            const count = diagnostics.filter((d) => d.platform === p).length;
            return (
              <button
                key={p}
                onClick={() => setSelectedPlatform(p)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
                  selectedPlatform === p
                    ? 'bg-slate-800 text-white border border-[#00F59B]/40'
                    : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-white/[0.06]'
                }`}
              >
                <PlatformBadge platform={p} showLabel={false} size="sm" />
                <span>{p}</span>
                <span className="text-[10px] opacity-70">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Diagnostic Issues List */}
      <div className="space-y-4">
        {filteredDiagnostics.map((diag) => (
          <div
            key={diag.id}
            className={`p-6 rounded-2xl border transition-all ${
              diag.impactLevel === 'critical'
                ? 'bg-gradient-to-r from-rose-950/20 via-[#0F172A] to-[#0F172A] border-rose-500/30'
                : diag.impactLevel === 'high'
                ? 'bg-gradient-to-r from-amber-950/20 via-[#0F172A] to-[#0F172A] border-amber-500/30'
                : 'bg-[#0F172A]/90 border-white/[0.08]'
            }`}
          >
            {/* Issue Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <PlatformBadge platform={diag.platform} />
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    diag.impactLevel === 'critical'
                      ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                      : diag.impactLevel === 'high'
                      ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                      : 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                  }`}
                >
                  {diag.impactLevel} Impact
                </span>
                <span className="text-xs text-slate-400 capitalize">
                  Category: {diag.category.replace('_', ' ')}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Measured Account Evidence</span>
              </div>
            </div>

            {/* Problem & Evidence */}
            <div className="mt-4 space-y-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                  <span>{diag.problemDetected}</span>
                </h3>
              </div>

              {/* Data Evidence Callout */}
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-white/[0.08] text-xs">
                <span className="font-semibold text-white block mb-1">
                  📊 Measured Evidence from Account Data:
                </span>
                <p className="text-slate-300 font-mono text-[11px] leading-relaxed">
                  {diag.evidence}
                </p>
              </div>

              {/* In-depth Algorithmic Explanation */}
              <div className="text-xs text-slate-300 leading-relaxed">
                <span className="font-semibold text-slate-200">Algorithmic Cause: </span>
                {diag.explanation}
              </div>

              {/* Recommended Solution */}
              <div className="p-3.5 rounded-xl bg-[#00F59B]/5 border border-[#00F59B]/20 text-xs text-slate-200">
                <span className="font-semibold text-[#00F59B] block mb-1">
                  💡 Recommended Growth Solution:
                </span>
                <p>{diag.recommendedSolution}</p>
              </div>
            </div>

            {/* Actionable Task Bar */}
            <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-white">Actionable Task:</span>
                <span className="text-xs text-slate-300">{diag.actionableTask.title}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleAddTaskToCoach(diag)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                    addedTasks[diag.id]
                      ? 'bg-slate-800 text-[#00F59B]'
                      : 'bg-slate-800/80 text-slate-300 hover:text-white border border-white/[0.08]'
                  }`}
                >
                  {addedTasks[diag.id] ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added to Growth Plan</span>
                    </>
                  ) : (
                    <span>+ Add to 30-Day Plan</span>
                  )}
                </button>

                <Link
                  href={`/dashboard/studio?platform=${diag.platform}&prompt=${encodeURIComponent(
                    diag.actionableTask.studioPrompt || ''
                  )}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_12px_rgba(0,245,155,0.3)] transition"
                >
                  <span>{diag.actionableTask.ctaLabel}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

