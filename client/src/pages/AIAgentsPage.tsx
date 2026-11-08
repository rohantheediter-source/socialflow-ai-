import React, { useState, useEffect } from 'react';
import {
  Bot,
  Play,
  Sparkles,
  RotateCcw,
  Clock,
  Layers,
  CheckCircle2,
  AlertCircle,
  Terminal,
  Zap,
  ArrowRight
} from 'lucide-react';
import { AgentWorkflowVisualizer } from '../components/AgentWorkflowVisualizer';
import { ApiClient } from '../api/client';
import { AgentExecution } from '../types';

interface AIAgentsPageProps {
  lastExecution?: AgentExecution | null;
  onExecuteCommand?: (cmd: string) => Promise<void>;
}

export const AIAgentsPage: React.FC<AIAgentsPageProps> = ({
  lastExecution: propExecution,
  onExecuteCommand
}) => {
  const [executions, setExecutions] = useState<AgentExecution[]>([]);
  const [activeExecution, setActiveExecution] = useState<AgentExecution | null>(propExecution || null);
  const [commandInput, setCommandInput] = useState("Create and publish today's Instagram animation");
  const [requireApproval, setRequireApproval] = useState(true);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    loadExecutions();
  }, []);

  useEffect(() => {
    if (propExecution) {
      setActiveExecution(propExecution);
    }
  }, [propExecution]);

  const loadExecutions = async () => {
    try {
      const data = await ApiClient.getExecutions();
      setExecutions(data.executions || []);
      if (!activeExecution && data.executions && data.executions.length > 0) {
        setActiveExecution(data.executions[0]);
      }
    } catch (err) {
      console.error('Failed to load executions:', err);
    }
  };

  const handleDispatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commandInput.trim()) return;

    try {
      setIsRunning(true);
      const res = await ApiClient.dispatchAgent({
        command: commandInput.trim(),
        requireApproval
      });
      setActiveExecution(res.execution);
      setExecutions((prev) => [res.execution, ...prev]);
    } catch (err: any) {
      alert(err.message || 'Dispatch failed');
    } finally {
      setIsRunning(false);
    }
  };

  const handleApprovePost = async (postId: string) => {
    try {
      await ApiClient.approvePost(postId);
      alert('Post approved and scheduled for publishing!');
      loadExecutions();
    } catch (err: any) {
      alert(err.message || 'Approval failed');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#00F59B] text-black font-extrabold text-[11px] border border-black shadow-[1px_1px_0px_#FFF] mb-2">
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span>ZERO EDITING SKILLS NEEDED</span>
        </div>
        <h2 className="text-2xl font-black tracking-tight text-white">One-Click AI Magic</h2>
        <p className="text-xs text-slate-300 font-medium mt-0.5">
          Tell AI what to create in plain words. 10 specialized agents handle topic research, script writing, 2D animation, and automatic posting.
        </p>
      </div>

      {/* Autonomous Dispatch Box (Neo-Brutalist) */}
      <div className="bg-[#0F172A] border-2 border-[#1E293B] rounded-2xl p-6 shadow-[5px_5px_0px_#00F59B] space-y-4">
        <form onSubmit={handleDispatch} className="space-y-4">
          <div>
            <label className="block text-xs font-black text-white mb-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-[#00F59B]" />
                What do you want to create today?
              </span>
              <span className="text-[11px] text-[#00F59B] font-mono font-bold">10-AGENT SWARM ACTIVE</span>
            </label>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                required
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                placeholder="e.g. 'Create today's Instagram animation' or 'Explain AI agents in a YouTube video'"
                className="flex-1 bg-[#0B1120] border-2 border-[#1E293B] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#00F59B] font-bold placeholder-slate-500"
              />

              <button
                type="submit"
                disabled={isRunning}
                className="px-6 py-2.5 bg-[#00F59B] text-black font-black rounded-xl text-xs flex items-center justify-center gap-2 border-2 border-black shadow-[3px_3px_0px_#FFFFFF] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                <Sparkles className="w-4 h-4 fill-current" />
                <span>{isRunning ? 'Creating Video...' : 'Run Swarm'}</span>
              </button>
            </div>
          </div>

          {/* Quick Presets for Non-Tech Users */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-[#1E293B] text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400 font-bold text-[11px]">1-Tap Presets:</span>
              {[
                "Create and publish today's Instagram animation",
                "Create a 16:9 YouTube breakdown on AI Swarms",
                "Write an architectural post for LinkedIn"
              ].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setCommandInput(preset)}
                  className="px-3 py-1 rounded-lg bg-[#141E34] hover:bg-[#1E293B] text-[11px] text-slate-200 font-bold border-2 border-[#1E293B] hover:border-[#00F59B] transition-all truncate max-w-[260px]"
                >
                  {preset}
                </button>
              ))}
            </div>

            {/* Approval Gate Toggle */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="orchApproval"
                checked={requireApproval}
                onChange={(e) => setRequireApproval(e.target.checked)}
                className="w-4 h-4 rounded text-[#00F59B] accent-[#00F59B] cursor-pointer"
              />
              <label htmlFor="orchApproval" className="text-xs text-slate-300 font-bold select-none cursor-pointer">
                Let me review the video before publishing
              </label>
            </div>
          </div>
        </form>
      </div>

      {/* Main Execution Workflow Stage & Live Logs */}
      <AgentWorkflowVisualizer
        execution={activeExecution}
        onApprovePost={handleApprovePost}
      />

      {/* Execution History */}
      {executions.length > 0 && (
        <div className="bg-[#0F172A] border-2 border-[#1E293B] rounded-2xl p-5 space-y-3 shadow-[4px_4px_0px_#1E293B]">
          <h3 className="text-xs font-black text-white uppercase tracking-wider">
            Previous AI Generations ({executions.length})
          </h3>

          <div className="divide-y-2 divide-[#1E293B]">
            {executions.map((e) => (
              <div
                key={e.id}
                onClick={() => setActiveExecution(e)}
                className={`py-3 flex items-center justify-between cursor-pointer text-xs transition-all px-3 rounded-xl ${
                  activeExecution?.id === e.id
                    ? 'bg-[#141E34] font-black text-white border-2 border-[#00F59B]'
                    : 'text-slate-300 hover:bg-[#1E293B]'
                }`}
              >
                <div className="flex items-center gap-3 truncate">
                  <Bot className="w-4 h-4 text-[#00F59B] flex-shrink-0" />
                  <span className="truncate">"{e.command}"</span>
                </div>

                <div className="flex items-center gap-3 text-slate-400 font-mono text-[11px] flex-shrink-0">
                  <span className="font-bold text-[#00F59B] capitalize">{e.status.replace('_', ' ')}</span>
                  <span>{new Date(e.startedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
