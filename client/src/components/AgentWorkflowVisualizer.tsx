import React from 'react';
import {
  CheckCircle2,
  Clock,
  Search,
  BarChart,
  Compass,
  FileText,
  Film,
  Scissors,
  Image,
  Hash,
  Calendar,
  Send,
  Zap,
  Sparkles
} from 'lucide-react';
import { AgentExecution } from '../types';

interface AgentWorkflowVisualizerProps {
  execution: AgentExecution | null;
  onApprovePost?: (postId: string) => void;
}

const AGENT_ICONS = [
  Search,      // 1. Research
  BarChart,    // 2. Analytics
  Compass,     // 3. Strategy
  FileText,    // 4. Script
  Film,        // 5. Animation
  Scissors,    // 6. Video Editing
  Image,       // 7. Thumbnail
  Hash,        // 8. SEO
  Calendar,    // 9. Scheduling
  Send         // 10. Publishing
];

export const AgentWorkflowVisualizer: React.FC<AgentWorkflowVisualizerProps> = ({
  execution,
  onApprovePost
}) => {
  if (!execution) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center text-secondary-slate border border-[#1F2E47]">
        <div className="w-12 h-12 rounded-xl bg-primary-blue/20 text-highlight-cyan flex items-center justify-center mx-auto mb-3 border border-primary-blue/30 shadow-glow-blue">
          <Zap className="w-6 h-6" />
        </div>
        <h4 className="text-base font-bold text-white tracking-tight">AI Assistant Standing By</h4>
        <p className="text-xs text-secondary-slate mt-1 max-w-md mx-auto">
          Type what you want to create above (e.g. <em>"Make today's Instagram video"</em>) and tap <strong>Run Swarm</strong>.
        </p>
      </div>
    );
  }

  const currentStep = execution.currentStep;
  const isAwaitingApproval = execution.status === 'awaiting_approval';
  const isCompleted = execution.status === 'completed';
  const isFailed = execution.status === 'failed';

  return (
    <div className="glass-card rounded-2xl overflow-hidden space-y-6 p-6 border border-[#1F2E47] shadow-xl">
      {/* Execution Summary Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1F2E47] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
              isAwaitingApproval
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : isCompleted
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : isFailed
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                : 'bg-primary-blue/20 text-highlight-cyan border border-primary-blue/30'
            }`}>
              {isAwaitingApproval ? 'Ready for Your Approval' : execution.status.replace('_', ' ')}
            </span>
            <span className="text-xs text-secondary-slate font-mono">Job #{execution.id.slice(0, 8)}</span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1.5 tracking-tight">"{execution.command}"</h3>
        </div>

        {isAwaitingApproval && execution.artifacts.scheduledPost && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onApprovePost && onApprovePost(execution.artifacts.scheduledPost!.id)}
              className="btn-primary text-xs flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Approve & Schedule</span>
            </button>
          </div>
        )}
      </div>

      {/* 10 Agent Swarm Steps Progress Grid */}
      <div>
        <div className="text-xs font-bold text-secondary-slate uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-highlight-cyan" />
          <span>Automated Progress (10 Steps)</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {[
            '1. Research',
            '2. Analytics',
            '3. Strategy',
            '4. Story Script',
            '5. Animation',
            '6. Video Edit',
            '7. Thumbnail',
            '8. Captions & SEO',
            '9. Best Time Slot',
            '10. Broadcast'
          ].map((agentLabel, idx) => {
            const stepNum = idx + 1;
            const isStepDone = currentStep > stepNum || (currentStep === stepNum && (isCompleted || isAwaitingApproval));
            const isStepActive = currentStep === stepNum && !isCompleted && !isAwaitingApproval;
            const Icon = AGENT_ICONS[idx] || Sparkles;

            return (
              <div
                key={agentLabel}
                className={`p-3 rounded-xl border transition-all ${
                  isStepDone
                    ? 'bg-[#101827]/80 border-primary-blue/50 text-white shadow-sm'
                    : isStepActive
                    ? 'bg-gradient-to-br from-primary-blue/20 to-accent-purple/20 border-highlight-cyan text-highlight-cyan shadow-glow-blue'
                    : 'bg-[#101827]/40 border-[#1F2E47] text-secondary-slate/60'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <Icon className={`w-4 h-4 ${isStepDone ? 'text-primary-blue' : isStepActive ? 'text-highlight-cyan' : 'text-secondary-slate/50'}`} />
                  {isStepDone ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  ) : isStepActive ? (
                    <span className="w-2.5 h-2.5 rounded-full bg-highlight-cyan animate-ping"></span>
                  ) : (
                    <Clock className="w-3.5 h-3.5 text-secondary-slate/40" />
                  )}
                </div>
                <div className="text-[11px] font-bold truncate">{agentLabel}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Generated Artifacts Showcase */}
      {execution.artifacts && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Artifact: Script Preview */}
          {execution.artifacts.script && (
            <div className="glass-card rounded-xl p-4 space-y-2 border border-[#1F2E47] bg-[#101827]/60">
              <div className="flex items-center justify-between text-xs text-secondary-slate font-semibold border-b border-[#1F2E47] pb-2">
                <span className="flex items-center gap-1.5 text-white">
                  <FileText className="w-4 h-4 text-primary-blue" />
                  Video Storyboard ({execution.artifacts.script.scenes.length} Scenes)
                </span>
                <span className="text-[11px] text-secondary-slate font-mono">{execution.artifacts.script.estimatedDurationSec}s video</span>
              </div>
              <p className="text-xs font-bold text-white">{execution.artifacts.script.title}</p>
              <div className="p-2.5 bg-[#080D18] rounded-lg border border-[#1F2E47] text-xs text-white/90 italic">
                Opening Hook: "{execution.artifacts.script.hook}"
              </div>
              <p className="text-[11px] text-secondary-slate line-clamp-3 leading-relaxed">
                {execution.artifacts.script.fullNarration}
              </p>
            </div>
          )}

          {/* Artifact: SEO & Caption */}
          {execution.artifacts.seo && (
            <div className="glass-card rounded-xl p-4 space-y-2 border border-[#1F2E47] bg-[#101827]/60">
              <div className="flex items-center justify-between text-xs text-secondary-slate font-semibold border-b border-[#1F2E47] pb-2">
                <span className="flex items-center gap-1.5 text-white">
                  <Hash className="w-4 h-4 text-accent-purple" />
                  Caption & Hashtags (Ready to Post)
                </span>
                <span className="text-[11px] text-highlight-cyan font-mono font-semibold">Optimized</span>
              </div>
              <p className="text-xs text-secondary-slate line-clamp-3 leading-relaxed">
                {execution.artifacts.seo.caption}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {execution.artifacts.seo.hashtags.map((tag) => (
                  <span key={tag} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary-blue/15 text-highlight-cyan border border-primary-blue/30">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Activity Log Terminal */}
      <div>
        <div className="text-xs font-bold text-secondary-slate uppercase tracking-wider mb-2 flex items-center justify-between">
          <span>Swarm Activity Telemetry</span>
          <span className="font-mono text-[10px] text-secondary-slate">{execution.logs.length} events logged</span>
        </div>

        <div className="bg-[#080D18] border border-[#1F2E47] rounded-xl p-3.5 font-mono text-xs max-h-52 overflow-y-auto space-y-1.5">
          {execution.logs.map((l, i) => (
            <div key={i} className="flex items-start gap-2 leading-relaxed">
              <span className="text-secondary-slate/60 text-[10px] whitespace-nowrap">
                {new Date(l.timestamp).toLocaleTimeString()}
              </span>
              <span className="text-highlight-cyan font-bold text-[11px] whitespace-nowrap">
                [{l.agentName}]
              </span>
              <span className={l.status === 'failed' ? 'text-rose-400 font-semibold' : 'text-primary-text'}>
                {l.message}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
