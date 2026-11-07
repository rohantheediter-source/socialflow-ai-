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
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-white/10">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              7-Day Growth Coach
            </h1>
            <span className="px-3 py-1 rounded-lg text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff]">
              Action Plan
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
            Daily bite-sized growth tasks. Check them off as you go to increase views and reach.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black bg-[#0F172A] text-slate-200 hover:text-white border-2 border-white/20 shadow-[3px_3px_0px_#00F59B] hover:shadow-[4px_4px_0px_#00F59B] transition cursor-pointer"
          >
            <FileText className="w-4 h-4 text-[#00F59B] stroke-[2.5]" />
            <span>📄 Print Weekly Report</span>
          </button>
        </div>
      </div>

      {/* Progress & Milestone Overview */}
      <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[5px_5px_0px_#00F59B] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff] flex items-center justify-center font-black">
              <Award className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">
                {activePlanDuration === '7d' ? '7-Day High-Velocity Growth Plan' : '30-Day Channel Scale Sprint'}
              </h3>
              <p className="text-xs text-slate-300 font-medium">
                {completedCount} of {displayedTasks.length} tasks completed ({progressPercent}%)
              </p>
            </div>
          </div>

          {/* 7-day vs 30-day switcher */}
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-950 border-2 border-white/20 shadow-[2px_2px_0px_#fff]">
            <button
              onClick={() => setActivePlanDuration('7d')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                activePlanDuration === '7d'
                  ? 'bg-[#00F59B] text-slate-950 border border-black shadow-[1px_1px_0px_#000]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              7-Day Sprint
            </button>
            <button
              onClick={() => setActivePlanDuration('30d')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                activePlanDuration === '30d'
                  ? 'bg-[#00F59B] text-slate-950 border border-black shadow-[1px_1px_0px_#000]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              30-Day Scale
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3 rounded-full bg-slate-950 border border-white/10 overflow-hidden">
          <div
            className="h-full bg-[#00F59B] rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Week-over-Week Benchmark Performance Comparison */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#00F59B] space-y-1">
          <span className="text-xs text-slate-400 uppercase font-black">New Followers This Week</span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">+1,840</span>
            <span className="text-xs text-[#00F59B] font-extrabold">+24% vs last week</span>
          </div>
          <p className="text-xs text-slate-300 font-medium">Spurred by LinkedIn document posts</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#38BDF8] space-y-1">
          <span className="text-xs text-slate-400 uppercase font-black">Average Watch Time</span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">42.8s</span>
            <span className="text-xs text-sky-400 font-extrabold">+15% retention</span>
          </div>
          <p className="text-xs text-slate-300 font-medium">Improved after using 3-second hooks</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[4px_4px_0px_#F59E0B] space-y-1">
          <span className="text-xs text-slate-400 uppercase font-black">Comments per Post</span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">3.42%</span>
            <span className="text-xs text-amber-400 font-extrabold">1.6x niche average</span>
          </div>
          <p className="text-xs text-slate-300 font-medium">Conversation endings sparked replies</p>
        </div>
      </div>

      {/* Optimal Posting Times Heatmap */}
      <GrowthHeatmap />

      {/* Actionable Daily Roadmap Checklist */}
      <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[5px_5px_0px_#00F59B] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-white/10">
          <div>
            <h3 className="text-base font-black text-white">Daily Growth To-Do List</h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Tap any task when done. The coach updates recommendations automatically.
            </p>
          </div>

          <button
            onClick={() => setIsAddingTask(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>+ Add Custom Task</span>
          </button>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {displayedTasks.map((t) => (
            <div
              key={t.id}
              onClick={() => handleToggle(t.id)}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-start gap-3.5 ${
                t.completed
                  ? 'bg-slate-950/40 border-white/10 opacity-60'
                  : 'bg-slate-900 border-white/15 hover:border-[#00F59B] shadow-[2px_2px_0px_#000]'
              }`}
            >
              <button
                type="button"
                className="mt-0.5 shrink-0 text-[#00F59B] cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggle(t.id);
                }}
              >
                {t.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#00F59B] fill-[#00F59B]/20" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-400 hover:text-[#00F59B]" />
                )}
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-800 text-white font-black border border-white/10">
                    Day {t.dayNumber}
                  </span>
                  <PlatformBadge platform={t.suggestedPlatform} size="sm" />
                  <span className="text-[10px] font-black text-[#00F59B] uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                    +{t.impactScore}% Boost
                  </span>
                </div>

                <h4
                  className={`text-sm font-black ${
                    t.completed ? 'line-through text-slate-400' : 'text-white'
                  }`}
                >
                  {t.title}
                </h4>

                <p className="text-xs text-slate-300 mt-1 leading-relaxed font-medium">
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

