import React from 'react';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  Play,
  Bot,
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
  ExternalLink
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
      <div className="bg-sf-surface border border-sf-border rounded-lg p-8 text-center text-sf-muted">
        <Bot className="w-8 h-8 text-sf-dim mx-auto mb-2" />
        <h4 className="text-sm font-semibold text-white">No active autonomous workflow</h4>
        <p className="text-xs text-sf-dim mt-1 max-w-sm mx-auto">
          Enter an instruction above or click "Run Autonomous Swarm" to dispatch the 10-agent orchestration loop.
        </p>
      </div>
    );
  }

  const currentStep = execution.currentStep;
  const isAwaitingApproval = execution.status === 'awaiting_approval';
  const isCompleted = execution.status === 'completed';
  const isFailed = execution.status === 'failed';

  return (
    <div className="bg-sf-surface border border-sf-border rounded-lg overflow-hidden space-y-6 p-6">
      {/* Execution Summary Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sf-border pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-semibold uppercase ${
              isAwaitingApproval
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : isCompleted
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : isFailed
                ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
            }`}>
              {execution.status.replace('_', ' ')}
            </span>
            <span className="text-xs text-sf-dim font-mono">ID: {execution.id}</span>
          </div>
          <h3 className="text-base font-semibold text-white mt-1">"{execution.command}"</h3>
        </div>

        {isAwaitingApproval && execution.artifacts.scheduledPost && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onApprovePost && onApprovePost(execution.artifacts.scheduledPost!.id)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-lg shadow-emerald-600/20"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Approve & Dispatch Post
            </button>
          </div>
        )}
      </div>

      {/* 10 Agent Swarm Steps Progress Grid */}
      <div>
        <div className="text-xs font-semibold text-sf-muted uppercase tracking-wider mb-3">
          Swarm Execution Pipeline (10 Agents)
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {[
            '1. Research',
            '2. Analytics',
            '3. Strategy',
            '4. Script',
            '5. Animation',
            '6. Video Edit',
            '7. Thumbnail',
            '8. SEO & Copy',
            '9. Schedule',
            '10. Publish'
          ].map((agentLabel, idx) => {
            const stepNum = idx + 1;
            const isStepDone = currentStep > stepNum || (currentStep === stepNum && (isCompleted || isAwaitingApproval));
            const isStepActive = currentStep === stepNum && !isCompleted && !isAwaitingApproval;
            const Icon = AGENT_ICONS[idx] || Bot;

            return (
              <div
                key={agentLabel}
                className={`p-2.5 rounded-lg border transition-all ${
                  isStepDone
                    ? 'bg-sf-subtle/80 border-emerald-500/30 text-white'
                    : isStepActive
                    ? 'bg-blue-500/10 border-blue-500/40 text-blue-400 ring-1 ring-blue-500/30'
                    : 'bg-sf-bg/50 border-sf-border text-sf-dim'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <Icon className={`w-3.5 h-3.5 ${isStepDone ? 'text-emerald-400' : isStepActive ? 'text-blue-400' : 'text-sf-dim'}`} />
                  {isStepDone ? (
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  ) : isStepActive ? (
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
                  ) : (
                    <Clock className="w-3 h-3 text-sf-dim" />
                  )}
                </div>
                <div className="text-[11px] font-medium truncate">{agentLabel}</div>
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
            <div className="bg-sf-subtle border border-sf-border rounded-lg p-3.5">
              <div className="flex items-center justify-between text-xs text-sf-muted font-medium mb-2">
                <span className="flex items-center gap-1.5 text-white">
                  <FileText className="w-3.5 h-3.5 text-blue-400" />
                  Script Generated ({execution.artifacts.script.scenes.length} Scenes)
                </span>
                <span className="text-[11px] text-sf-dim">{execution.artifacts.script.estimatedDurationSec}s estimated</span>
              </div>
              <p className="text-xs font-semibold text-white mb-1">{execution.artifacts.script.title}</p>
              <div className="p-2 bg-sf-bg rounded border border-sf-border text-[11px] text-sf-muted italic mb-2">
                Hook: "{execution.artifacts.script.hook}"
              </div>
              <p className="text-[11px] text-sf-dim line-clamp-3">
                {execution.artifacts.script.fullNarration}
              </p>
            </div>
          )}

          {/* Artifact: SEO & Caption */}
          {execution.artifacts.seo && (
            <div className="bg-sf-subtle border border-sf-border rounded-lg p-3.5">
              <div className="flex items-center justify-between text-xs text-sf-muted font-medium mb-2">
                <span className="flex items-center gap-1.5 text-white">
                  <Hash className="w-3.5 h-3.5 text-blue-400" />
                  SEO Caption & Tags
                </span>
                <span className="text-[11px] text-blue-400 font-mono">High CTR</span>
              </div>
              <p className="text-[11px] text-white line-clamp-3 mb-2 leading-relaxed">
                {execution.artifacts.seo.caption}
              </p>
              <div className="flex flex-wrap gap-1">
                {execution.artifacts.seo.hashtags.map((tag) => (
                  <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Real-Time Execution Logs Terminal */}
      <div>
        <div className="text-xs font-semibold text-sf-muted uppercase tracking-wider mb-2 flex items-center justify-between">
          <span>Agent Console Stream</span>
          <span className="font-mono text-[10px] text-sf-dim">{execution.logs.length} events logged</span>
        </div>

        <div className="bg-[#050608] border border-sf-border rounded-lg p-3 font-mono text-xs max-h-56 overflow-y-auto space-y-1.5">
          {execution.logs.map((l, i) => (
            <div key={i} className="flex items-start gap-2 leading-relaxed">
              <span className="text-sf-dim text-[10px] whitespace-nowrap">
                {new Date(l.timestamp).toLocaleTimeString()}
              </span>
              <span className="text-blue-400 font-semibold text-[11px] whitespace-nowrap">
                [{l.agentName}]
              </span>
              <span className={l.status === 'failed' ? 'text-rose-400' : 'text-slate-300'}>
                {l.message}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

