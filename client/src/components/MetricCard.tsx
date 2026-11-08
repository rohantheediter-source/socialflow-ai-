import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  change?: number; // e.g. +14.2 or -3.5
  changePeriod?: string; // e.g. "vs last 30d"
  icon?: React.ReactNode;
  subtitle?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  change,
  changePeriod = 'vs last month',
  icon,
  subtitle
}) => {
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;

  return (
    <div className="bg-sf-surface border border-sf-border rounded-lg p-4 hover:border-sf-border/80 transition-colors">
      <div className="flex items-center justify-between text-xs font-medium text-sf-muted mb-2">
        <span>{label}</span>
        {icon && <span className="text-sf-dim">{icon}</span>}
      </div>

      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-semibold tracking-tight text-sf-text">{value}</span>
      </div>

      {(change !== undefined || subtitle) && (
        <div className="mt-2 flex items-center gap-1.5 text-xs">
          {change !== undefined && (
            <span
              className={`inline-flex items-center gap-0.5 font-medium ${
                isPositive ? 'text-emerald-400' : isNegative ? 'text-rose-400' : 'text-sf-muted'
              }`}
            >
              {isPositive ? <TrendingUp className="w-3 h-3" /> : isNegative ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
              {change > 0 ? `+${change}%` : `${change}%`}
            </span>
          )}
          <span className="text-sf-dim">{subtitle || changePeriod}</span>
        </div>
      )}
    </div>
  );
};

