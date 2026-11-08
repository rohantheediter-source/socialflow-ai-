import React, { useState, useEffect } from 'react';
import {
  Lightbulb,
  Sparkles,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  CheckCircle2,
  RefreshCw,
  Target,
  Zap,
  HelpCircle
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
          <h2 className="text-2xl font-black tracking-tight text-white">AI Growth Tips & Secrets</h2>
          <p className="text-xs text-slate-300 font-medium mt-0.5">
            Clear, honest analysis of your account. Understand why views change and what simple tweaks will double your reach.
          </p>
        </div>

        <button
          onClick={handleRunAudit}
          disabled={isAuditing}
          className="px-4 py-2.5 bg-[#00F59B] text-black font-black rounded-xl text-xs flex items-center gap-2 border-2 border-black shadow-[3px_3px_0px_#FFFFFF] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[2px] active:translate-y-[2px] transition-all self-start"
        >
          <RefreshCw className={`w-4 h-4 ${isAuditing ? 'animate-spin' : ''}`} />
          <span>{isAuditing ? 'Analyzing Your Accounts...' : 'Refresh AI Tips'}</span>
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
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border-2 ${
              activeCategory === cat.id
                ? 'bg-[#00F59B] text-black border-black shadow-[2px_2px_0px_#FFF]'
                : 'bg-[#0F172A] border-[#1E293B] text-slate-300 hover:border-slate-500'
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
            className="bg-[#0F172A] border-2 border-[#1E293B] rounded-2xl p-6 space-y-4 shadow-[4px_4px_0px_#1E293B] hover:shadow-[4px_4px_0px_#00F59B] hover:border-[#00F59B] transition-all"
          >
            {/* Insight Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-[#1E293B] pb-3">
              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] font-black px-2.5 py-0.5 rounded border border-black uppercase ${
                    ins.impactLevel === 'critical'
                      ? 'bg-[#F43F5E] text-white shadow-[1px_1px_0px_#000]'
                      : ins.impactLevel === 'high'
                      ? 'bg-[#F59E0B] text-black shadow-[1px_1px_0px_#FFF]'
                      : 'bg-[#38BDF8] text-black shadow-[1px_1px_0px_#FFF]'
                  }`}
                >
                  {ins.impactLevel === 'critical' ? 'Urgent Fix' : ins.impactLevel === 'high' ? 'High Opportunity' : 'Recommendation'}
                </span>
                <span className="text-xs text-slate-400 font-bold">
                  {ins.category.replace('_', ' ').toUpperCase()}
                </span>
              </div>
              <span className="text-xs text-slate-400 font-medium">
                {new Date(ins.createdAt).toLocaleDateString()}
              </span>
            </div>

            {/* Title & Problem */}
            <div>
              <h3 className="text-lg font-black text-white">{ins.title}</h3>
              <div className="mt-2 p-3 bg-[#F43F5E]/15 border-2 border-[#F43F5E]/30 rounded-xl text-xs text-[#F43F5E] font-bold flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>What's happening: {ins.problemDetected}</span>
              </div>
            </div>

            {/* Simple Explanation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#141E34] border-2 border-[#1E293B] rounded-xl p-4">
                <span className="text-slate-400 font-extrabold uppercase text-[10px] block mb-1">What the data shows:</span>
                <p className="text-slate-200 font-medium leading-relaxed">{ins.evidence}</p>
              </div>

              <div className="bg-[#141E34] border-2 border-[#1E293B] rounded-xl p-4">
                <span className="text-slate-400 font-extrabold uppercase text-[10px] block mb-1">Why this happens:</span>
                <p className="text-slate-200 font-medium leading-relaxed">{ins.explanation}</p>
              </div>
            </div>

            {/* What to do next - Non-Tech Action Steps */}
            <div className="bg-[#0B1120] border-2 border-[#00F59B] rounded-xl p-4 space-y-2.5 shadow-[3px_3px_0px_#00F59B]">
              <span className="text-xs font-black text-[#00F59B] flex items-center gap-1.5 uppercase tracking-wider">
                <Target className="w-4 h-4" />
                Simple Solution:
              </span>
              <p className="text-xs text-white font-bold leading-relaxed">{ins.recommendedSolution}</p>

              <div className="pt-2 border-t border-white/10">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block mb-1.5">
                  Checklist: Do these 3 things
                </span>
                <ul className="space-y-1.5">
                  {ins.actionableSteps.map((step, idx) => (
                    <li key={idx} className="text-xs text-slate-200 font-medium flex items-start gap-2">
                      <span className="w-4 h-4 rounded-full bg-[#00F59B] text-black font-black text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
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
