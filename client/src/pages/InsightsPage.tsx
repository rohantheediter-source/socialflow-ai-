import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  RefreshCw,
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
          <h2 className="text-2xl font-bold tracking-tight text-white">AI Growth Insights & Diagnostics</h2>
          <p className="text-xs text-secondary-slate mt-1">
            Algorithmic analysis of your connected channels. Pinpoint retention drops, engagement catalysts, and action items.
          </p>
        </div>

        <button
          onClick={handleRunAudit}
          disabled={isAuditing}
          className="btn-primary text-xs flex items-center gap-2 self-start"
        >
          <RefreshCw className={`w-4 h-4 ${isAuditing ? 'animate-spin' : ''}`} />
          <span>{isAuditing ? 'Analyzing Accounts...' : 'Refresh AI Diagnostics'}</span>
        </button>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: 'all', label: 'All Growth Tips' },
          { id: 'reach_decline', label: 'Why Views Drop' },
          { id: 'best_performing', label: 'What Works Best' },
          { id: 'mistakes', label: 'Mistakes to Fix' }
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
              activeCategory === cat.id
                ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white border-transparent shadow-sm'
                : 'bg-[#101827] border-[#1F2E47] text-secondary-slate hover:text-white hover:border-primary-blue/40'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Insights Cards List */}
      <div className="space-y-5">
        {filteredInsights.map((ins) => (
          <div
            key={ins.id}
            className="glass-card rounded-2xl p-6 space-y-4 border border-[#1F2E47] hover:border-primary-blue/50 hover:shadow-glow-blue transition-all"
          >
            {/* Insight Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1F2E47] pb-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                    ins.impactLevel === 'critical'
                      ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                      : ins.impactLevel === 'high'
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      : 'bg-primary-blue/15 text-highlight-cyan border border-primary-blue/30'
                  }`}
                >
                  {ins.impactLevel === 'critical' ? 'Urgent Fix' : ins.impactLevel === 'high' ? 'High Opportunity' : 'Recommendation'}
                </span>
                <span className="text-xs text-secondary-slate font-mono font-semibold">
                  {ins.category.replace('_', ' ').toUpperCase()}
                </span>
              </div>
              <span className="text-xs text-secondary-slate font-mono">
                {new Date(ins.createdAt).toLocaleDateString()}
              </span>
            </div>

            {/* Title & Problem */}
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">{ins.title}</h3>
              <div className="mt-2 p-3.5 bg-rose-500/10 border border-rose-500/25 rounded-xl text-xs text-rose-300 font-medium flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-400" />
                <span>What's happening: {ins.problemDetected}</span>
              </div>
            </div>

            {/* Evidence & Explanation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#101827] border border-[#1F2E47] rounded-xl p-4">
                <span className="text-secondary-slate font-bold uppercase tracking-wider text-[10px] block mb-1">What the data shows:</span>
                <p className="text-primary-text leading-relaxed">{ins.evidence}</p>
              </div>

              <div className="bg-[#101827] border border-[#1F2E47] rounded-xl p-4">
                <span className="text-secondary-slate font-bold uppercase tracking-wider text-[10px] block mb-1">Why this happens:</span>
                <p className="text-primary-text leading-relaxed">{ins.explanation}</p>
              </div>
            </div>

            {/* What to do next - Non-Tech Action Steps */}
            <div className="bg-gradient-to-r from-primary-blue/10 via-[#101827] to-accent-purple/10 border border-highlight-cyan/30 rounded-xl p-5 space-y-3">
              <span className="text-xs font-bold text-highlight-cyan flex items-center gap-2 uppercase tracking-wider">
                <Target className="w-4 h-4" />
                Actionable Solution:
              </span>
              <p className="text-xs text-white font-medium leading-relaxed">{ins.recommendedSolution}</p>

              <div className="pt-2 border-t border-[#1F2E47]">
                <span className="text-[10px] font-bold text-secondary-slate uppercase tracking-wider block mb-2">
                  Checklist: 3-Step Execution
                </span>
                <ul className="space-y-2">
                  {ins.actionableSteps.map((step, idx) => (
                    <li key={idx} className="text-xs text-secondary-slate flex items-start gap-2.5">
                      <span className="w-4 h-4 rounded-full bg-highlight-cyan text-[#080D18] font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="text-primary-text font-medium">{step}</span>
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
