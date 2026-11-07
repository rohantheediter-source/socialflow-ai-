'use client';

import React, { useState } from 'react';

interface RetentionPoint {
  second: number;
  label: string;
  measured: number;
  benchmark: number;
}

const retentionData: RetentionPoint[] = [
  { second: 0, label: '0s (Start)', measured: 100, benchmark: 100 },
  { second: 1, label: '1s', measured: 84, benchmark: 92 },
  { second: 2, label: '2s', measured: 52, benchmark: 82 },
  { second: 3, label: '3s (Critical Hook)', measured: 35.8, benchmark: 74 },
  { second: 5, label: '5s', measured: 29.4, benchmark: 65 },
  { second: 10, label: '10s', measured: 26.1, benchmark: 54 },
  { second: 15, label: '15s', measured: 24.2, benchmark: 48 },
  { second: 20, label: '20s', measured: 22.0, benchmark: 43 },
  { second: 30, label: '30s (End)', measured: 19.5, benchmark: 39 },
];

export function RetentionGraph() {
  const [hoveredPoint, setHoveredPoint] = useState<RetentionPoint | null>(null);

  // SVG dimensions
  const width = 640;
  const height = 240;
  const padding = { top: 20, right: 30, bottom: 40, left: 45 };
  const graphWidth = width - padding.left - padding.right;
  const graphHeight = height - padding.top - padding.bottom;

  const maxSecond = 30;

  const getX = (sec: number) => padding.left + (sec / maxSecond) * graphWidth;
  const getY = (val: number) => padding.top + graphHeight - (val / 100) * graphHeight;

  // Build SVG path strings
  const measuredPath = retentionData.reduce((acc, curr, idx) => {
    const x = getX(curr.second);
    const y = getY(curr.measured);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  const benchmarkPath = retentionData.reduce((acc, curr, idx) => {
    const x = getX(curr.second);
    const y = getY(curr.benchmark);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  // Critical 3-second zone box coordinates
  const zoneX1 = getX(0);
  const zoneX2 = getX(3);

  return (
    <div className="relative w-full overflow-hidden rounded-xl bg-[#0F172A]/90 border border-white/[0.08] p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold text-white">Video Viewer Retention Drop-off Curve</h4>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/20">
              Hook Decay Detected
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Comparing your average short-form video retention against the top 10% B2B/Tech benchmark.
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-rose-400 rounded-full" />
            <span className="text-slate-300">Your Videos (Avg)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-[#00F59B] rounded-full" />
            <span className="text-slate-300">Niche Benchmark</span>
          </div>
        </div>
      </div>

      <div className="relative w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-w-[500px] overflow-visible"
        >
          <defs>
            <linearGradient id="measuredGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="benchmarkGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00F59B" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#00F59B" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((val) => (
            <g key={val}>
              <line
                x1={padding.left}
                y1={getY(val)}
                x2={width - padding.right}
                y2={getY(val)}
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="4 4"
              />
              <text
                x={padding.left - 10}
                y={getY(val) + 4}
                textAnchor="end"
                className="text-[10px] fill-slate-500 font-mono"
              >
                {val}%
              </text>
            </g>
          ))}

          {/* 3-second Critical Hook Zone highlight */}
          <rect
            x={zoneX1}
            y={padding.top}
            width={zoneX2 - zoneX1}
            height={graphHeight}
            fill="rgba(244, 63, 94, 0.08)"
            stroke="rgba(244, 63, 94, 0.25)"
            strokeDasharray="3 3"
          />
          <text
            x={(zoneX1 + zoneX2) / 2}
            y={padding.top + 16}
            textAnchor="middle"
            className="text-[10px] fill-rose-400 font-semibold uppercase tracking-wider"
          >
            Hook Window (0-3s)
          </text>

          {/* Benchmark line */}
          <path
            d={benchmarkPath}
            fill="none"
            stroke="#00F59B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Measured line */}
          <path
            d={measuredPath}
            fill="none"
            stroke="#F43F5E"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Data points */}
          {retentionData.map((pt) => {
            const mx = getX(pt.second);
            const my = getY(pt.measured);
            const bx = getX(pt.second);
            const by = getY(pt.benchmark);

            return (
              <g key={pt.second} className="cursor-pointer" onMouseEnter={() => setHoveredPoint(pt)}>
                {/* Measured circle */}
                <circle
                  cx={mx}
                  cy={my}
                  r="4"
                  fill="#0F172A"
                  stroke="#F43F5E"
                  strokeWidth="2"
                  className="transition-transform hover:scale-150"
                />
                {/* Benchmark circle */}
                <circle
                  cx={bx}
                  cy={by}
                  r="3.5"
                  fill="#0F172A"
                  stroke="#00F59B"
                  strokeWidth="2"
                />
              </g>
            );
          })}

          {/* X Axis labels */}
          {[0, 3, 5, 10, 15, 20, 25, 30].map((sec) => (
            <text
              key={sec}
              x={getX(sec)}
              y={height - 15}
              textAnchor="middle"
              className={`text-[10px] font-mono ${sec === 3 ? 'fill-rose-400 font-bold' : 'fill-slate-400'}`}
            >
              {sec}s
            </text>
          ))}
        </svg>

        {/* Hover info tooltip */}
        {hoveredPoint && (
          <div className="absolute top-4 right-4 bg-slate-900/95 border border-white/10 rounded-lg p-2.5 text-xs shadow-xl backdrop-blur-md pointer-events-none">
            <div className="font-semibold text-white mb-1">{hoveredPoint.label}</div>
            <div className="flex items-center gap-3">
              <span className="text-rose-400">Measured: <b>{hoveredPoint.measured}%</b></span>
              <span className="text-[#00F59B]">Benchmark: <b>{hoveredPoint.benchmark}%</b></span>
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              Delta: <span className="text-rose-400 font-bold">{(hoveredPoint.measured - hoveredPoint.benchmark).toFixed(1)}%</span> vs top creators
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-start gap-2 text-xs text-rose-300">
        <span className="font-bold text-rose-400">Diagnostic Insight:</span>
        <span>
          Viewers are dropping off <b>38.2% faster than benchmark</b> at the 3-second mark due to slow visual cues. Cut title cards and introduce immediate motion.
        </span>
      </div>
    </div>
  );
}

