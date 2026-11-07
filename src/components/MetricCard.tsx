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
      className={`relative overflow-hidden rounded-xl border p-5 transition-all duration-200 ${
        isAccent
          ? 'bg-[#10192A] border-[#00F59B]/30 shadow-[0_0_20px_-5px_rgba(0,245,155,0.15)]'
          : 'bg-[#0F172A]/80 border-white/[0.08] hover:border-white/[0.15]'
      }`}
    >
      {/* Background glow decoration */}
      {isAccent && (
        <div className="absolute -right-8 -top-8 w-28 h-28 bg-[#00F59B]/10 rounded-full blur-2xl pointer-events-none" />
      )}

      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-400 tracking-wide uppercase">{title}</span>
        <div className={`p-2 rounded-lg ${isAccent ? 'bg-[#00F59B]/10 text-[#00F59B]' : 'bg-slate-800 text-slate-300'}`}>
          {icon}
        </div>
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{value}</span>
      </div>

      <div className="mt-2 flex items-center gap-2 text-xs">
        {typeof change === 'number' && (
          <span
            className={`inline-flex items-center font-medium ${
              isPositive
                ? 'text-[#00F59B]'
                : isNegative
                ? 'text-rose-400'
                : 'text-slate-400'
            }`}
          >
            {isPositive && <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />}
            {isNegative && <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />}
            {!isPositive && !isNegative && <Minus className="w-3.5 h-3.5 mr-0.5" />}
            {Math.abs(change)}%
          </span>
        )}
        <span className="text-slate-500">{subtitle || changePeriod}</span>
      </div>
    </div>
  );
}

