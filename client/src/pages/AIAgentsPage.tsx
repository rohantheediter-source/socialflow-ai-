import React, { useState, useEffect } from 'react';
import {
  Bot,
  Sparkles,
  Zap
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
  onExecuteCommand: _onExecuteCommand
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
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-highlight-cyan/15 text-highlight-cyan font-semibold text-xs border border-highlight-cyan/30 mb-2.5">
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span>AUTONOMOUS SWARM ORCHESTRATION</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-white">AI Agent Swarm Hub</h2>
        <p className="text-xs text-secondary-slate mt-1">
          Instruct your autonomous agents in natural language. Ten coordinated workers handle topic research, script generation, video rendering, and scheduled publishing.
        </p>
      </div>

      {/* Autonomous Dispatch Box */}
      <div className="glass-card rounded-2xl p-6 border border-[#1F2E47] shadow-xl space-y-4 bg-gradient-to-br from-[#151F30] to-[#101827]">
        <form onSubmit={handleDispatch} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-white mb-2 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-highlight-cyan" />
                What content do you want to produce?
              </span>
              <span className="text-[11px] text-highlight-cyan font-mono font-semibold bg-primary-blue/15 px-2.5 py-0.5 rounded-full border border-primary-blue/30">
                10 AGENTS ONLINE
              </span>
            </label>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                required
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                placeholder="e.g. 'Create today's Instagram animation' or 'Explain AI agents in a YouTube breakdown'"
                className="input-field text-xs flex-1"
              />

              <button
                type="submit"
                disabled={isRunning}
                className="btn-primary text-xs flex items-center justify-center gap-2 px-6"
              >
                <Sparkles className="w-4 h-4 fill-current" />
                <span>{isRunning ? 'Deploying Swarm...' : 'Run Swarm'}</span>
              </button>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#1F2E47] text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-secondary-slate font-medium text-[11px]">Quick Prompts:</span>
              {[
                "Create and publish today's Instagram animation",
                "Create a 16:9 YouTube breakdown on AI Swarms",
                "Write an architectural post for LinkedIn"
              ].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setCommandInput(preset)}
                  className="px-3 py-1 rounded-xl bg-[#101827] hover:bg-[#151F30] text-[11px] text-secondary-slate hover:text-white border border-[#1F2E47] hover:border-primary-blue/50 transition-all truncate max-w-[280px]"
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
                className="w-4 h-4 rounded text-primary-blue accent-primary-blue bg-[#151F30] border-[#1F2E47] cursor-pointer"
              />
              <label htmlFor="orchApproval" className="text-xs text-secondary-slate font-medium select-none cursor-pointer">
                Review output before publishing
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
        <div className="glass-card rounded-2xl p-5 space-y-3 border border-[#1F2E47]">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">
            Execution History ({executions.length})
          </h3>

          <div className="divide-y divide-[#1F2E47]/60">
            {executions.map((e) => (
              <div
                key={e.id}
                onClick={() => setActiveExecution(e)}
                className={`py-3 flex items-center justify-between cursor-pointer text-xs transition-all px-3 rounded-xl ${
                  activeExecution?.id === e.id
                    ? 'bg-[#101827] font-bold text-white border border-primary-blue/50 shadow-sm'
                    : 'text-secondary-slate hover:bg-[#101827]/40 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3 truncate">
                  <Bot className="w-4 h-4 text-highlight-cyan flex-shrink-0" />
                  <span className="truncate">"{e.command}"</span>
                </div>

                <div className="flex items-center gap-3 text-secondary-slate font-mono text-[11px] flex-shrink-0">
                  <span className="font-semibold text-highlight-cyan capitalize">{e.status.replace('_', ' ')}</span>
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
