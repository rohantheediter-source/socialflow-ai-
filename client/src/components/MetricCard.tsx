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
}) => {
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;

  return (
    <div className="bg-gradient-to-b from-[#1B283F]/90 to-[#151F30]/90 border border-[#1F2E47] hover:border-[#477BFF]/40 rounded-2xl p-5 shadow-[0_6px_20px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5">
      <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8] tracking-wider mb-2">
        <span>{label}</span>
        {icon && (
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#477BFF]/20 to-[#9B6DFF]/20 border border-[#477BFF]/30 flex items-center justify-center text-[#26D9E8]">
            {icon}
          </div>
        )}
      </div>

      <div className="flex items-baseline gap-2 mt-1">
        <span className="text-2xl font-extrabold tracking-tight text-[#F5F7FF]">{value}</span>
      </div>

      {(change !== undefined || subtitle) && (
        <div className="mt-3 flex items-center gap-2 text-xs">
          {change !== undefined && (
            <span
              className={`inline-flex items-center gap-1 font-bold px-2 py-0.5 rounded-md ${
                isPositive
                  ? 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30'
                  : isNegative
                  ? 'bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/30'
                  : 'bg-[#1F2E47] text-[#94A3B8]'
              }`}
            >
              {isPositive ? <TrendingUp className="w-3 h-3" /> : isNegative ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
              {change > 0 ? `+${change}%` : `${change}%`}
            </span>
          )}
          <span className="text-[11px] text-[#64748B] font-medium">{subtitle || changePeriod}</span>
        </div>
      )}
    </div>
  );
};
