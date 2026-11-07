'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import { GrowthHeatmap } from '@/components/GrowthHeatmap';
import { PlatformBadge } from '@/components/PlatformBadge';
import { Platform } from '@/types';
import {
  Compass,
  CheckCircle2,
  Circle,
  Sparkles,
  Calendar,
  Clock,
  TrendingUp,
  FileText,
  Printer,
  Plus,
  ArrowRight,
  Target,
  Award,
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function GrowthCoachPage() {
  const { tasks, toggleTask, addTask, workspace } = useSocialPilotStore();
  const [activePlanDuration, setActivePlanDuration] = useState<'7d' | '30d'>('7d');
  const [selectedPlatformFilter, setSelectedPlatformFilter] = useState<string>('all');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPlatform, setNewTaskPlatform] = useState<Platform>('linkedin');
  const [isAddingTask, setIsAddingTask] = useState(false);

  const displayedTasks = tasks.filter((t) => {
    if (activePlanDuration === '7d' && t.dayNumber > 7) return false;
    if (selectedPlatformFilter !== 'all' && t.suggestedPlatform !== selectedPlatformFilter) return false;
    return true;
  });

  const completedCount = displayedTasks.filter((t) => t.completed).length;
  const progressPercent = displayedTasks.length > 0 ? Math.round((completedCount / displayedTasks.length) * 100) : 0;

  const handleToggle = (taskId: string) => {
    toggleTask(taskId);
    try {
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.8 },
        colors: ['#00F59B', '#10B981', '#38BDF8'],
      });
    } catch {
      // Confetti fallback
    }
  };

  const handleAddNewTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      addTask(newTaskTitle.trim(), 'Custom growth initiative for brand expansion.', 'optimization', newTaskPlatform);
      setNewTaskTitle('');
      setIsAddingTask(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              AI Growth Coach
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/30">
              Personalized
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Guided daily execution blueprints, optimal publishing matrices, and historical growth velocity tracking.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 border border-white/[0.08] transition"
          >
            <FileText className="w-3.5 h-3.5 text-[#00F59B]" />
            <span>Generate Weekly Growth Report</span>
          </button>
        </div>
      </div>

      {/* Progress & Milestone Overview */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#10192A] via-[#0E1726] to-[#0A111E] border border-[#00F59B]/25 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#00F59B]/15 border border-[#00F59B]/30 flex items-center justify-center text-[#00F59B]">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {activePlanDuration === '7d' ? '7-Day High-Velocity Sprint' : '30-Day Channel Scale Sprint'}
              </h3>
              <p className="text-xs text-slate-400">
                {completedCount} of {displayedTasks.length} growth directives executed ({progressPercent}%)
              </p>
            </div>
          </div>

          {/* 7-day vs 30-day switcher */}
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-950 border border-white/[0.08]">
            <button
              onClick={() => setActivePlanDuration('7d')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                activePlanDuration === '7d'
                  ? 'bg-[#00F59B] text-slate-950 shadow-[0_0_10px_rgba(0,245,155,0.3)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              7-Day Sprint
            </button>
            <button
              onClick={() => setActivePlanDuration('30d')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                activePlanDuration === '30d'
                  ? 'bg-[#00F59B] text-slate-950 shadow-[0_0_10px_rgba(0,245,155,0.3)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              30-Day Blueprint
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#00F59B] to-[#10B981] rounded-full transition-all duration-500 shadow-[0_0_12px_#00F59B]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Week-over-Week Benchmark Performance Comparison */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/70 border border-white/[0.08] space-y-1">
          <span className="text-xs text-slate-400 uppercase font-semibold">Net Follower Velocity</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">+1,840</span>
            <span className="text-xs text-emerald-400 font-bold">+24% vs last week</span>
          </div>
          <p className="text-[11px] text-slate-500">Accelerated by LinkedIn document carousels</p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/70 border border-white/[0.08] space-y-1">
          <span className="text-xs text-slate-400 uppercase font-semibold">Average Dwell Time / Views</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">42.8s</span>
            <span className="text-xs text-emerald-400 font-bold">+15% retention</span>
          </div>
          <p className="text-[11px] text-slate-500">Improved after applying pattern interrupts</p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/70 border border-white/[0.08] space-y-1">
          <span className="text-xs text-slate-400 uppercase font-semibold">Comment Engagement Rate</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">3.42%</span>
            <span className="text-xs text-emerald-400 font-bold">1.6x niche average</span>
          </div>
          <p className="text-[11px] text-slate-500">Debate CTAs generating reply cascades</p>
        </div>
      </div>

      {/* Optimal Posting Times Heatmap */}
      <GrowthHeatmap />

      {/* Actionable Daily Roadmap Checklist */}
      <div className="rounded-2xl bg-[#0F172A]/80 border border-white/[0.08] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-white">Actionable Growth Directives</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Check off completed directives. The AI dynamically recalibrates weekly priorities based on your actions.
            </p>
          </div>

          <button
            onClick={() => setIsAddingTask(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:text-white border border-white/[0.08] transition"
          >
            <Plus className="w-3.5 h-3.5 text-[#00F59B]" />
            <span>Add Custom Objective</span>
          </button>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {displayedTasks.map((t) => (
            <div
              key={t.id}
              onClick={() => handleToggle(t.id)}
              className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                t.completed
                  ? 'bg-slate-950/40 border-white/[0.04] opacity-60'
                  : 'bg-slate-900/60 border-white/[0.08] hover:border-[#00F59B]/30'
              }`}
            >
              <button
                type="button"
                className="mt-0.5 shrink-0 text-[#00F59B]"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggle(t.id);
                }}
              >
                {t.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#00F59B] fill-[#00F59B]/20" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-500 hover:text-[#00F59B]" />
                )}
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold">
                    Day {t.dayNumber}
                  </span>
                  <PlatformBadge platform={t.suggestedPlatform} size="sm" />
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded">
                    +{t.impactScore}% Impact
                  </span>
                </div>

                <h4
                  className={`text-sm font-semibold ${
                    t.completed ? 'line-through text-slate-400' : 'text-white'
                  }`}
                >
                  {t.title}
                </h4>

                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {t.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Task Modal */}
      {isAddingTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-md rounded-2xl bg-[#0F172A] border border-white/[0.12] p-6 shadow-2xl">
            <h4 className="text-base font-bold text-white mb-1">Add Growth Objective</h4>
            <p className="text-xs text-slate-400 mb-4">
              Add a custom action item into your growth coach roadmap.
            </p>

            <form onSubmit={handleAddNewTask} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase mb-1">
                  Directive Title
                </label>
                <input
                  type="text"
                  required
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="e.g. Host a live AMA or audit hook CTR"
                  className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase mb-1">
                  Target Channel
                </label>
                <select
                  value={newTaskPlatform}
                  onChange={(e) => setNewTaskPlatform(e.target.value as Platform)}
                  className="w-full text-xs rounded-xl bg-slate-950 border border-white/[0.1] px-3.5 py-2.5 text-slate-100 focus:outline-none focus:border-[#00F59B]"
                >
                  <option value="linkedin">LinkedIn</option>
                  <option value="instagram">Instagram</option>
                  <option value="tiktok">TikTok</option>
                  <option value="youtube">YouTube</option>
                  <option value="x">X (Twitter)</option>
                  <option value="facebook">Facebook</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddingTask(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_12px_rgba(0,245,155,0.3)]"
                >
                  Add Objective
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Weekly AI Growth Report Modal (Printable / PDF) */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-3xl rounded-2xl bg-[#0F172A] border border-white/[0.12] p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#00F59B]" />
                <h3 className="text-base font-bold text-white">
                  Executive Weekly Growth Intelligence Report
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  onClick={() => setIsReportModalOpen(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="py-5 space-y-6 text-slate-200 text-xs leading-relaxed">
              <div className="p-4 rounded-xl bg-slate-900 border border-white/[0.06] space-y-2">
                <div className="flex justify-between text-slate-400">
                  <span>Workspace: <b>{workspace.name}</b></span>
                  <span>Generated: <b>November 7, 2026</b></span>
                </div>
                <h4 className="text-sm font-bold text-white">Executive Retrospective Summary</h4>
                <p>
                  During the evaluated period, overall brand reach expanded by <b>+18.9%</b> driven primarily by top-tier discussion depth on LinkedIn and organic search indexing on YouTube.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Top Diagnosed Opportunities</h4>
                <ul className="list-disc pl-4 space-y-1.5 text-slate-300">
                  <li>
                    <b>Pattern Interrupt Hooks:</b> Short-form video 3-second retention is leaking 64% of viewers. Implementing text-disruption hooks will compound organic discovery.
                  </li>
                  <li>
                    <b>Cadence Stability on X:</b> Eradicate 4+ day gaps; queue evergreen tweet threads during weekday morning windows.
                  </li>
                  <li>
                    <b>Polarizing CTAs:</b> Double comment volume on thought-leadership pieces by ending with debatable questions rather than generic sign-offs.
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Upcoming 7-Day Priority Protocol</h4>
                <p>
                  Focus execution on Day 3 (LinkedIn Carousel deployment) and Day 5 (Queueing peak-time X post matrix).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

