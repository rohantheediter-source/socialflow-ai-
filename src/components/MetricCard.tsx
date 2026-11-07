import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number; // e.g. 14.2 or -3.1
  changePeriod?: string; // e.g. 'vs last month'
  icon: React.ReactNode;
  subtitle?: string;
  isAccent?: boolean;
}

export function MetricCard({
  title,
  value,
  change,
  changePeriod = 'vs last 30d',
  icon,
  subtitle,
  isAccent = false,
}: MetricCardProps) {
  const isPositive = typeof change === 'number' && change > 0;
  const isNegative = typeof change === 'number' && change < 0;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 p-5 transition-all duration-150 ${
        isAccent
          ? 'bg-[#0F172A] border-white/20 shadow-[4px_4px_0px_#00F59B] hover:shadow-[6px_6px_0px_#00F59B] hover:-translate-x-0.5 hover:-translate-y-0.5'
          : 'bg-[#0F172A] border-white/20 shadow-[4px_4px_0px_#1E293B] hover:border-[#00F59B] hover:shadow-[5px_5px_0px_#00F59B] hover:-translate-x-0.5 hover:-translate-y-0.5'
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-300 tracking-wide uppercase">{title}</span>
        <div
          className={`p-2 rounded-xl border-2 ${
            isAccent
              ? 'bg-[#00F59B]/15 border-[#00F59B]/50 text-[#00F59B]'
              : 'bg-slate-800 border-white/10 text-slate-300'
          }`}
        >
          {icon}
        </div>
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-2xl sm:text-3xl font-black tracking-tight text-white">{value}</span>
      </div>

      <div className="mt-2 flex items-center gap-2 text-xs">
        {typeof change === 'number' && (
          <span
            className={`inline-flex items-center font-bold px-2 py-0.5 rounded-md border text-[11px] ${
              isPositive
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                : isNegative
                ? 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                : 'bg-slate-800 border-white/10 text-slate-300'
            }`}
          >
            {isPositive && <ArrowUpRight className="w-3 h-3 mr-0.5 stroke-[3]" />}
            {isNegative && <ArrowDownRight className="w-3 h-3 mr-0.5 stroke-[3]" />}
            {!isPositive && !isNegative && <Minus className="w-3 h-3 mr-0.5 stroke-[3]" />}
            {Math.abs(change)}%
          </span>
        )}
        <span className="text-slate-400 font-medium text-[11px]">{subtitle || changePeriod}</span>
      </div>
    </div>
  );
}
