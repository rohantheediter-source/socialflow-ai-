import React, { useState, useEffect } from 'react';
import {
  Lightbulb,
  Sparkles,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  CheckCircle2,
  RefreshCw,
  Film,
  Hash,
  Clock,
  Target
} from 'lucide-react';
import { ApiClient } from '../api/client';
import { GrowthInsight } from '../types';

export const InsightsPage: React.FC = () => {
  const [insights, setInsights] = useState<GrowthInsight[]>([]);
  const [isAuditing, setIsAuditing] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = async () => {
    try {
      const data = await ApiClient.getInsights();
      setInsights(data.insights || []);
    } catch (err) {
      console.error('Failed to load insights:', err);
    }
  };

  const handleRunAudit = async () => {
    try {
      setIsAuditing(true);
      await ApiClient.runDiagnosis();
      await loadInsights();
    } catch (err: any) {
      alert(err.message || 'Audit failed');
    } finally {
      setIsAuditing(false);
    }
  };

  const filteredInsights = activeCategory === 'all'
    ? insights
    : insights.filter(i => i.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">AI Growth Insights & Diagnostics</h2>
          <p className="text-xs text-sf-muted mt-0.5">
            Personalized algorithmic analysis explaining reach fluctuations, format fatigue, and actionable fixes.
          </p>
        </div>

        <button
          onClick={handleRunAudit}
          disabled={isAuditing}
          className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm self-start"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isAuditing ? 'animate-spin' : ''}`} />
          <span>{isAuditing ? 'Auditing Channels...' : 'Run Live AI Audit'}</span>
        </button>
      </div>

      {/* Categorized Filter Chips */}
      <div className="flex flex-wrap items-center gap-1.5">
        {[
          { id: 'all', label: 'All Diagnoses' },
          { id: 'reach_decline', label: 'Why Reach Is Decreasing' },
          { id: 'best_performing', label: 'Top Performing Content' },
          { id: 'series_growth', label: 'Growing Animation Series' },
          { id: 'mistakes', label: 'Account Mistakes & Traps' }
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-3 py-1.5 rounded-md text-xs transition-colors border ${
              activeCategory === cat.id
                ? 'bg-sf-subtle border-blue-500/50 text-white font-medium'
                : 'border-sf-border text-sf-muted hover:bg-sf-hover/60 hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Insights Cards List */}
      <div className="space-y-4">
        {filteredInsights.map((ins) => (
          <div
            key={ins.id}
            className="bg-sf-surface border border-sf-border rounded-lg p-5 space-y-4 hover:border-sf-border/90 transition-colors"
          >
            {/* Insight Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sf-border pb-3">
              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded font-semibold uppercase ${
                    ins.impactLevel === 'critical'
                      ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      : ins.impactLevel === 'high'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  }`}
                >
                  {ins.impactLevel} Impact
                </span>
                <span className="text-xs text-sf-dim font-mono">
                  Category: {ins.category.replace('_', ' ')}
                </span>
              </div>
              <span className="text-xs text-sf-dim">
                {new Date(ins.createdAt).toLocaleDateString()}
              </span>
            </div>

            {/* Title & Problem */}
            <div>
              <h3 className="text-base font-semibold text-white">{ins.title}</h3>
              <p className="text-xs text-rose-300/90 mt-1 font-medium bg-rose-500/10 border border-rose-500/20 p-2.5 rounded">
                ⚠️ Problem Detected: {ins.problemDetected}
              </p>
            </div>

            {/* Explanation & Evidence */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-sf-subtle border border-sf-border rounded-lg p-3">
                <span className="text-sf-dim font-semibold block mb-1">Analytical Evidence:</span>
                <p className="text-sf-muted leading-relaxed">{ins.evidence}</p>
              </div>

              <div className="bg-sf-subtle border border-sf-border rounded-lg p-3">
                <span className="text-sf-dim font-semibold block mb-1">Algorithmic Explanation:</span>
                <p className="text-sf-muted leading-relaxed">{ins.explanation}</p>
              </div>
            </div>

            {/* Actionable Solution & Steps */}
            <div className="bg-sf-bg border border-sf-border rounded-lg p-3.5 space-y-2">
              <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5" />
                Recommended Solution:
              </span>
              <p className="text-xs text-white leading-relaxed">{ins.recommendedSolution}</p>

              <div className="pt-2 border-t border-sf-border/60">
                <span className="text-[11px] font-semibold text-sf-dim uppercase tracking-wider block mb-1.5">
                  Actionable Steps to Execute:
                </span>
                <ul className="space-y-1">
                  {ins.actionableSteps.map((step, idx) => (
                    <li key={idx} className="text-xs text-sf-muted flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

