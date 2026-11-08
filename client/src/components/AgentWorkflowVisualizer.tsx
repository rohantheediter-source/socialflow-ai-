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
  ExternalLink,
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
      <div className="bg-[#0F172A] border-2 border-[#1E293B] rounded-2xl p-8 text-center text-slate-300 shadow-[4px_4px_0px_#1E293B]">
        <div className="w-12 h-12 rounded-xl bg-[#00F59B]/20 text-[#00F59B] flex items-center justify-center mx-auto mb-3 border-2 border-[#00F59B]">
          <Zap className="w-6 h-6" />
        </div>
        <h4 className="text-base font-black text-white">AI Assistant Standing By</h4>
        <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
          Type what you want to create above (e.g. <em>"Make today's Instagram video"</em>) and tap <strong>Generate</strong>.
        </p>
      </div>
    );
  }

  const currentStep = execution.currentStep;
  const isAwaitingApproval = execution.status === 'awaiting_approval';
  const isCompleted = execution.status === 'completed';
  const isFailed = execution.status === 'failed';

  return (
    <div className="bg-[#0F172A] border-2 border-[#1E293B] rounded-2xl overflow-hidden space-y-6 p-6 shadow-[5px_5px_0px_#00F59B]">
      {/* Execution Summary Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#1E293B] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-black px-2.5 py-0.5 rounded border border-black uppercase ${
              isAwaitingApproval
                ? 'bg-[#F59E0B] text-black shadow-[1px_1px_0px_#FFF]'
                : isCompleted
                ? 'bg-[#00F59B] text-black shadow-[1px_1px_0px_#FFF]'
                : isFailed
                ? 'bg-[#F43F5E] text-white shadow-[1px_1px_0px_#000]'
                : 'bg-[#38BDF8] text-black shadow-[1px_1px_0px_#FFF]'
            }`}>
              {isAwaitingApproval ? 'Ready for Your Approval' : execution.status.replace('_', ' ')}
            </span>
            <span className="text-xs text-slate-400 font-mono">Job #{execution.id.slice(0, 8)}</span>
          </div>
          <h3 className="text-lg font-black text-white mt-1.5">"{execution.command}"</h3>
        </div>

        {isAwaitingApproval && execution.artifacts.scheduledPost && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onApprovePost && onApprovePost(execution.artifacts.scheduledPost!.id)}
              className="px-5 py-2.5 bg-[#00F59B] text-black font-black rounded-xl text-xs flex items-center gap-2 border-2 border-black shadow-[3px_3px_0px_#FFFFFF] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[2px] active:translate-y-[2px] transition-all"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Looks Great! Approve & Schedule</span>
            </button>
          </div>
        )}
      </div>

      {/* 10 Agent Swarm Steps Progress Grid */}
      <div>
        <div className="text-xs font-black text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <Zap className="w-4 h-4 text-[#00F59B]" />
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
            const Icon = AGENT_ICONS[idx] || Bot;

            return (
              <div
                key={agentLabel}
                className={`p-3 rounded-xl border-2 transition-all ${
                  isStepDone
                    ? 'bg-[#141E34] border-[#00F59B] text-white shadow-[2px_2px_0px_#00F59B]'
                    : isStepActive
                    ? 'bg-[#141E34] border-[#38BDF8] text-[#38BDF8] shadow-[2px_2px_0px_#38BDF8]'
                    : 'bg-[#0B1120] border-[#1E293B] text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <Icon className={`w-4 h-4 ${isStepDone ? 'text-[#00F59B]' : isStepActive ? 'text-[#38BDF8]' : 'text-slate-500'}`} />
                  {isStepDone ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00F59B]" />
                  ) : isStepActive ? (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8] animate-ping"></span>
                  ) : (
                    <Clock className="w-3.5 h-3.5 text-slate-600" />
                  )}
                </div>
                <div className="text-[11px] font-black truncate">{agentLabel}</div>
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
            <div className="bg-[#141E34] border-2 border-[#1E293B] rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-300 font-bold border-b border-[#1E293B] pb-2">
                <span className="flex items-center gap-1.5 text-white">
                  <FileText className="w-4 h-4 text-[#00F59B]" />
                  Video Storyboard ({execution.artifacts.script.scenes.length} Scenes)
                </span>
                <span className="text-[11px] text-slate-400 font-mono">{execution.artifacts.script.estimatedDurationSec}s video</span>
              </div>
              <p className="text-xs font-black text-white">{execution.artifacts.script.title}</p>
              <div className="p-2.5 bg-[#0F172A] rounded-lg border-2 border-[#1E293B] text-xs text-white italic">
                Opening Hook: "{execution.artifacts.script.hook}"
              </div>
              <p className="text-[11px] text-slate-300 line-clamp-3 leading-relaxed">
                {execution.artifacts.script.fullNarration}
              </p>
            </div>
          )}

          {/* Artifact: SEO & Caption */}
          {execution.artifacts.seo && (
            <div className="bg-[#141E34] border-2 border-[#1E293B] rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-300 font-bold border-b border-[#1E293B] pb-2">
                <span className="flex items-center gap-1.5 text-white">
                  <Hash className="w-4 h-4 text-[#38BDF8]" />
                  Caption & Hashtags (Ready to Post)
                </span>
                <span className="text-[11px] text-[#00F59B] font-mono font-bold">Optimized</span>
              </div>
              <p className="text-xs text-slate-200 line-clamp-3 leading-relaxed font-medium">
                {execution.artifacts.seo.caption}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {execution.artifacts.seo.hashtags.map((tag) => (
                  <span key={tag} className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#38BDF8]/20 text-[#38BDF8] border border-[#38BDF8]/40">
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
        <div className="text-xs font-black text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
          <span>Swarm Activity Log</span>
          <span className="font-mono text-[10px] text-slate-400">{execution.logs.length} events completed</span>
        </div>

        <div className="bg-[#070B14] border-2 border-[#1E293B] rounded-xl p-3 font-mono text-xs max-h-52 overflow-y-auto space-y-1.5">
          {execution.logs.map((l, i) => (
            <div key={i} className="flex items-start gap-2 leading-relaxed">
              <span className="text-slate-500 text-[10px] whitespace-nowrap">
                {new Date(l.timestamp).toLocaleTimeString()}
              </span>
              <span className="text-[#00F59B] font-bold text-[11px] whitespace-nowrap">
                [{l.agentName}]
              </span>
              <span className={l.status === 'failed' ? 'text-[#F43F5E] font-bold' : 'text-slate-200'}>
                {l.message}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
