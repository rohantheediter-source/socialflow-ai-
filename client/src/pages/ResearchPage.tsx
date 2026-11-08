import React, { useState, useEffect } from 'react';
import {
  Search,
  Sparkles,
  TrendingUp,
  Target,
  ExternalLink,
  Bot,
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
  const [sources, setSources] = useState<{ title: string; url: string; snippet: string }[]>([]);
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
          <h2 className="text-xl font-bold tracking-tight text-white">Autonomous AI Content Research</h2>
          <p className="text-xs text-sf-muted mt-0.5">
            Identify high-velocity topics, uncover legitimate competitor gaps, and generate narrative angles.
          </p>
        </div>

        {/* Prominent Non-Guarantee Disclaimer as strictly requested in Section 4 */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-sf-subtle border border-sf-border rounded-md text-[11px] text-sf-dim max-w-xs">
          <ShieldAlert className="w-4 h-4 text-amber-400 flex-shrink-0" />
          <span>Research detects audience intent. Algorithmic distribution depends on quality; viral reach is never guaranteed.</span>
        </div>
      </div>

      {/* Discovery Search Bar */}
      <div className="bg-sf-surface border border-sf-border rounded-lg p-5">
        <form onSubmit={handleDiscover} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 text-sf-dim absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter topic keyword or competitor domain: e.g. Multi-Agent AI Swarms, Next.js 15, Video Editing..."
                className="w-full bg-sf-bg border border-sf-border rounded-md pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-sf-bg border border-sf-border rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              <option value="Technology & AI">Technology & AI</option>
              <option value="Creator Economy">Creator Economy</option>
              <option value="SaaS & Startups">SaaS & Startups</option>
              <option value="Marketing & Growth">Marketing & Growth</option>
            </select>

            <button
              type="submit"
              disabled={isSearching}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isSearching ? 'Scanning Web & Signals...' : 'Discover Signals'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Competitor Gaps & Sources (if available) */}
      {competitorGaps.length > 0 && (
        <div className="bg-sf-surface border border-sf-border rounded-lg p-4">
          <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-blue-400" />
            <span>Public Competitor Whitespace & Opportunities</span>
          </h3>
          <ul className="space-y-1.5 text-xs text-sf-muted">
            {competitorGaps.map((gap, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">•</span>
                <span>{gap}</span>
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
            className="bg-sf-surface border border-sf-border rounded-lg p-5 flex flex-col justify-between space-y-4 hover:border-sf-border/90 transition-colors"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  {t.category}
                </span>
                <div className="flex items-center gap-1 text-xs font-mono font-semibold text-emerald-400">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Trend Score: {t.trendScore}/100</span>
                </div>
              </div>

              <h3 className="text-sm font-semibold text-white leading-snug">{t.topic}</h3>

              {/* Generated Hook */}
              {t.generatedHook && (
                <div className="mt-2.5 p-2.5 bg-sf-subtle border border-sf-border rounded text-xs text-white italic">
                  Hook Idea: "{t.generatedHook}"
                </div>
              )}

              {/* Audience Interest & Angle */}
              <div className="mt-3 space-y-1.5 text-xs">
                <div>
                  <span className="text-sf-dim font-medium">Audience Demand: </span>
                  <span className="text-sf-muted">{t.audienceInterest}</span>
                </div>
                <div>
                  <span className="text-sf-dim font-medium">Content Opportunity Angle: </span>
                  <span className="text-sf-muted">{t.opportunityAngle}</span>
                </div>
              </div>
            </div>

            {/* Target Platforms & Action */}
            <div className="pt-3 border-t border-sf-border flex items-center justify-between">
              <div className="flex items-center gap-1">
                {t.suggestedPlatforms?.map((p) => (
                  <PlatformBadge key={p} platform={p} showLabel={false} size="sm" />
                ))}
              </div>

              <button
                onClick={() => {
                  if (onUseTopicForScript) onUseTopicForScript(t.topic);
                  onSelectPage('story');
                }}
                className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
              >
                <span>Draft Story Script</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

