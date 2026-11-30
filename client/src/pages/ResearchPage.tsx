import React, { useState, useEffect } from 'react';
import {
  Search,
  Sparkles,
  TrendingUp,
  ArrowRight,
  ShieldAlert,
  Compass
} from 'lucide-react';
import { PlatformBadge } from '../components/PlatformBadge';
import { ApiClient } from '../api/client';
import { ResearchTopic } from '../types';
import { PageId } from '../components/Sidebar';

interface ResearchPageProps {
  onSelectPage: (page: PageId) => void;
  onUseTopicForScript?: (topic: string) => void;
}

export const ResearchPage: React.FC<ResearchPageProps> = ({
  onSelectPage,
  onUseTopicForScript
}) => {
  const [topics, setTopics] = useState<ResearchTopic[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('Technology & AI');
  const [isSearching, setIsSearching] = useState(false);
  const [, setSources] = useState<{ title: string; url: string; snippet: string }[]>([]);
  const [competitorGaps, setCompetitorGaps] = useState<string[]>([]);

  useEffect(() => {
    loadTopics();
  }, []);

  const loadTopics = async () => {
    try {
      const data = await ApiClient.getResearchTopics();
      setTopics(data.topics || []);
    } catch (err) {
      console.error('Failed to load research topics:', err);
    }
  };

  const handleDiscover = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery) return;
    try {
      setIsSearching(true);
      const res = await ApiClient.discoverResearch({ query: searchQuery, category });
      setTopics((prev) => [...(res.topics || []), ...prev]);
      setSources(res.sources || []);
      setCompetitorGaps(res.competitorGaps || []);
    } catch (err: any) {
      alert(err.message || 'Discovery failed');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Autonomous AI Content Research</h2>
          <p className="text-xs text-secondary-slate mt-1">
            Identify high-velocity topics, uncover legitimate competitor gaps, and generate narrative angles.
          </p>
        </div>

        {/* Disclaimer */}
        <div className="flex items-center gap-2.5 px-3.5 py-2 bg-[#101827] border border-[#1F2E47] rounded-xl text-[11px] text-secondary-slate max-w-xs">
          <ShieldAlert className="w-4 h-4 text-amber-400 flex-shrink-0" />
          <span>Research detects audience intent. Distribution depends on content quality; viral reach is never guaranteed.</span>
        </div>
      </div>

      {/* Discovery Search Bar */}
      <div className="glass-card rounded-2xl p-6 border border-[#1F2E47] shadow-xl">
        <form onSubmit={handleDiscover} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 text-secondary-slate absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter topic keyword or competitor domain: e.g. Multi-Agent AI Swarms, Next.js 15, Video Editing..."
                className="input-field text-xs pl-10"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-field text-xs sm:w-56"
            >
              <option value="Technology & AI" className="bg-[#101827]">Technology & AI</option>
              <option value="Creator Economy" className="bg-[#101827]">Creator Economy</option>
              <option value="SaaS & Startups" className="bg-[#101827]">SaaS & Startups</option>
              <option value="Marketing & Growth" className="bg-[#101827]">Marketing & Growth</option>
            </select>

            <button
              type="submit"
              disabled={isSearching}
              className="btn-primary text-xs flex items-center justify-center gap-2 px-5 py-2.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isSearching ? 'Scanning Signals...' : 'Discover Signals'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Competitor Gaps & Opportunities */}
      {competitorGaps.length > 0 && (
        <div className="glass-card rounded-2xl p-5 border border-[#1F2E47]">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-2.5 flex items-center gap-2">
            <Compass className="w-4 h-4 text-highlight-cyan" />
            <span>Public Competitor Whitespace & Opportunities</span>
          </h3>
          <ul className="space-y-2 text-xs text-secondary-slate">
            {competitorGaps.map((gap, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-primary-blue font-bold">•</span>
                <span className="text-primary-text">{gap}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Discovered Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {topics.map((t) => (
          <div
            key={t.id}
            className="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-4 border border-[#1F2E47] hover:border-primary-blue/50 hover:shadow-glow-blue transition-all"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-primary-blue/15 text-highlight-cyan border border-primary-blue/30 font-semibold">
                  {t.category}
                </span>
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-highlight-cyan">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Velocity: {t.trendScore}/100</span>
                </div>
              </div>

              <h3 className="text-base font-bold text-white leading-snug tracking-tight">{t.topic}</h3>

              {/* Generated Hook */}
              {t.generatedHook && (
                <div className="mt-3 p-3 bg-[#101827] border border-[#1F2E47] rounded-xl text-xs text-white/90 italic">
                  Hook: "{t.generatedHook}"
                </div>
              )}

              {/* Audience Interest & Angle */}
              <div className="mt-3 space-y-2 text-xs">
                <div>
                  <span className="text-secondary-slate font-medium">Audience Demand: </span>
                  <span className="text-primary-text">{t.audienceInterest}</span>
                </div>
                <div>
                  <span className="text-secondary-slate font-medium">Content Opportunity Angle: </span>
                  <span className="text-primary-text">{t.opportunityAngle}</span>
                </div>
              </div>
            </div>

            {/* Target Platforms & Action */}
            <div className="pt-3 border-t border-[#1F2E47] flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {t.suggestedPlatforms?.map((p) => (
                  <PlatformBadge key={p} platform={p} showLabel={false} size="sm" />
                ))}
              </div>

              <button
                onClick={() => {
                  if (onUseTopicForScript) onUseTopicForScript(t.topic);
                  onSelectPage('story');
                }}
                className="text-xs text-highlight-cyan hover:text-white font-semibold flex items-center gap-1.5 transition-colors"
              >
                <span>Draft Story Script</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
