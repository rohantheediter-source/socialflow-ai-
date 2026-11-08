import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  change?: number;
  changePeriod?: string;
  icon?: React.ReactNode;
  subtitle?: string;
  accent?: 'green' | 'sky' | 'amber';
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  change,
  changePeriod = 'vs last month',
  icon,
  subtitle,
  accent = 'green'
}) => {
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;

  const getBorderColor = () => {
    if (accent === 'sky') return 'border-2 border-[#1E293B] shadow-[4px_4px_0px_#38BDF8]';
    if (accent === 'amber') return 'border-2 border-[#1E293B] shadow-[4px_4px_0px_#F59E0B]';
    return 'border-2 border-[#1E293B] shadow-[4px_4px_0px_#00F59B]';
  };

  return (
    <div className={`bg-[#0F172A] rounded-xl p-4 transition-all hover:translate-x-[-1px] hover:translate-y-[-1px] ${getBorderColor()}`}>
      <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
        <span>{label}</span>
        {icon && <span className="text-slate-300">{icon}</span>}
      </div>

      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-black tracking-tight text-white">{value}</span>
      </div>

      {(change !== undefined || subtitle) && (
        <div className="mt-2.5 flex items-center gap-2 text-xs">
          {change !== undefined && (
            <span
              className={`inline-flex items-center gap-1 font-black px-1.5 py-0.5 rounded border border-black ${
                isPositive
                  ? 'bg-[#00F59B] text-black shadow-[1px_1px_0px_#FFF]'
                  : isNegative
                  ? 'bg-[#F43F5E] text-white shadow-[1px_1px_0px_#000]'
                  : 'bg-slate-700 text-white'
              }`}
            >
              {isPositive ? <TrendingUp className="w-3 h-3" /> : isNegative ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
              {change > 0 ? `+${change}%` : `${change}%`}
            </span>
          )}
          <span className="text-[11px] text-slate-400 font-medium">{subtitle || changePeriod}</span>
        </div>
      )}
    </div>
  );
};
