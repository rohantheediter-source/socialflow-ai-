'use client';

import React, { useState } from 'react';
import { Clock, Sparkles } from 'lucide-react';

interface HeatmapCell {
  day: string;
  hour: number;
  score: number; // 0 to 100
  activeFollowers: number;
  recommended: boolean;
}

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const hours = [6, 8, 10, 12, 14, 16, 18, 20, 22];

// Generate deterministic high-fidelity heatmap data
const generateHeatmap = (): HeatmapCell[] => {
  const cells: HeatmapCell[] = [];
  days.forEach((day, dIdx) => {
    hours.forEach((hour) => {
      // Natural spikes around 9-11am and 6-8pm on Tue/Wed/Thu
      let base = 25;
      if (['Tue', 'Wed', 'Thu'].includes(day)) base += 25;
      if (hour >= 9 && hour <= 11) base += 35;
      if (hour >= 17 && hour <= 19) base += 30;
      if (day === 'Sun' && hour === 18) base += 40;

      const score = Math.min(98, Math.max(12, base + ((dIdx * 7 + hour * 3) % 15)));
      const activeFollowers = Math.floor(score * 420);
      const recommended = score > 80;

      cells.push({ day, hour, score, activeFollowers, recommended });
    });
  });
  return cells;
};

export function GrowthHeatmap({ onSelectSlot }: { onSelectSlot?: (day: string, hour: number) => void }) {
  const [data] = useState<HeatmapCell[]>(generateHeatmap());
  const [activeCell, setActiveCell] = useState<HeatmapCell | null>(null);

  const getIntensityClass = (score: number) => {
    if (score > 80) return 'bg-[#00F59B] text-slate-950 font-bold shadow-[0_0_12px_rgba(0,245,155,0.4)]';
    if (score > 65) return 'bg-[#10B981]/70 text-white';
    if (score > 50) return 'bg-[#10B981]/40 text-slate-200';
    if (score > 35) return 'bg-slate-700/60 text-slate-300';
    return 'bg-slate-800/40 text-slate-500';
  };

  return (
    <div className="rounded-xl bg-[#0F172A]/90 border border-white/[0.08] p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold text-white">Audience Activity & Optimal Posting Matrix</h4>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#00F59B]/10 text-[#00F59B] border border-[#00F59B]/20 flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" />
              AI Calculated
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Historical engagement probability heatmap. Neon green highlights peak engagement windows.
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>Low</span>
          <div className="flex items-center gap-1">
            <span className="w-3.5 h-3.5 rounded bg-slate-800/60" />
            <span className="w-3.5 h-3.5 rounded bg-[#10B981]/40" />
            <span className="w-3.5 h-3.5 rounded bg-[#10B981]/70" />
            <span className="w-3.5 h-3.5 rounded bg-[#00F59B]" />
          </div>
          <span>Peak Velocity</span>
        </div>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="min-w-[540px]">
          {/* Hour headers */}
          <div className="grid grid-cols-10 gap-1.5 mb-2 text-center">
            <div className="text-[11px] font-medium text-slate-500 text-left pl-1">Day</div>
            {hours.map((h) => (
              <div key={h} className="text-[11px] font-mono text-slate-400">
                {h === 12 ? '12 PM' : h < 12 ? `${h} AM` : `${h - 12} PM`}
              </div>
            ))}
          </div>

          {/* Days rows */}
          <div className="space-y-1.5">
            {days.map((day) => (
              <div key={day} className="grid grid-cols-10 gap-1.5 items-center">
                <span className="text-xs font-semibold text-slate-300 pl-1">{day}</span>
                {hours.map((h) => {
                  const cell = data.find((c) => c.day === day && c.hour === h) || {
                    day,
                    hour: h,
                    score: 30,
                    activeFollowers: 1000,
                    recommended: false,
                  };
                  return (
                    <button
                      key={h}
                      onClick={() => onSelectSlot && onSelectSlot(day, h)}
                      onMouseEnter={() => setActiveCell(cell)}
                      onMouseLeave={() => setActiveCell(null)}
                      className={`h-9 rounded-md transition-all flex items-center justify-center text-xs relative group cursor-pointer ${getIntensityClass(
                        cell.score
                      )}`}
                    >
                      {cell.recommended ? (
                        <Sparkles className="w-3 h-3 animate-pulse" />
                      ) : (
                        <span className="text-[10px] opacity-80">{cell.score}%</span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tooltip / Selected cell callout */}
      <div className="mt-4 p-3 rounded-lg bg-slate-900/80 border border-white/[0.06] flex items-center justify-between text-xs">
        {activeCell ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-slate-200">
              <Clock className="w-3.5 h-3.5 text-[#00F59B]" />
              <span className="font-semibold">{activeCell.day} at {activeCell.hour}:00</span>
            </div>
            <span className="text-slate-400">|</span>
            <span className="text-[#00F59B] font-semibold">{activeCell.score}% Engagement Probability</span>
            <span className="text-slate-400">|</span>
            <span className="text-slate-300 font-mono">~{activeCell.activeFollowers.toLocaleString()} Active Audience</span>
          </div>
        ) : (
          <div className="text-slate-400 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#00F59B]" />
            <span>Hover over any slot to preview engagement metrics. Top peak slots: <b>Tuesday 10:00 AM</b> & <b>Thursday 6:00 PM</b>.</span>
          </div>
        )}

        <span className="text-[11px] text-slate-500 font-medium">Click slot to auto-schedule</span>
      </div>
    </div>
  );
}

