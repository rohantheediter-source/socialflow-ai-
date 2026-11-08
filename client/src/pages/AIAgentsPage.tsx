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
      alert('Post approved and dispatched to publishing pipeline!');
      loadExecutions();
    } catch (err: any) {
      alert(err.message || 'Approval failed');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-white">Central Autonomous AI Orchestrator</h2>
        <p className="text-xs text-sf-muted mt-0.5">
          Execute multi-agent autonomous coordination loops. Give 1 natural language instruction to coordinate 10 specialized subagents.
        </p>
      </div>

      {/* Autonomous Dispatch Box */}
      <div className="bg-sf-surface border border-sf-border rounded-lg p-5 space-y-4">
        <form onSubmit={handleDispatch} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-white mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-blue-400" />
                Natural Language Command Instruction
              </span>
              <span className="text-[11px] text-sf-dim font-mono">10 Autonomous Agents Swarm</span>
            </label>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                required
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                placeholder="e.g. 'Create and publish today\'s Instagram animation'"
                className="flex-1 bg-sf-bg border border-sf-border rounded-md px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500 font-medium"
              />

              <button
                type="submit"
                disabled={isRunning}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-blue-600/20"
              >
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>{isRunning ? 'Swarm Coordinating...' : 'Dispatch Swarm'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-sf-border text-xs">
            {/* Quick Command Presets */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-sf-dim text-[11px]">Presets:</span>
              {[
                "Create and publish today's Instagram animation",
                "Create a 16:9 YouTube breakdown on AI Swarms",
                "Generate an architectural LinkedIn teardown"
              ].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setCommandInput(preset)}
                  className="px-2 py-0.5 rounded bg-sf-bg hover:bg-sf-subtle text-[11px] text-sf-muted hover:text-white border border-sf-border transition-colors truncate max-w-[240px]"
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
                className="w-4 h-4 rounded text-blue-600 accent-blue-600"
              />
              <label htmlFor="orchApproval" className="text-xs text-sf-text select-none cursor-pointer">
                Pause for human approval before publishing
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
        <div className="bg-sf-surface border border-sf-border rounded-lg p-5 space-y-3">
          <h3 className="text-xs font-semibold text-white uppercase tracking-wider">
            Past Swarm Executions ({executions.length})
          </h3>

          <div className="divide-y divide-sf-border/60">
            {executions.map((e) => (
              <div
                key={e.id}
                onClick={() => setActiveExecution(e)}
                className={`py-3 flex items-center justify-between cursor-pointer text-xs transition-colors px-2 rounded ${
                  activeExecution?.id === e.id ? 'bg-sf-subtle font-semibold text-white' : 'text-sf-muted hover:bg-sf-hover/60 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3 truncate">
                  <Bot className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span className="truncate">"{e.command}"</span>
                </div>

                <div className="flex items-center gap-3 text-sf-dim font-mono text-[11px] flex-shrink-0">
                  <span className="capitalize">{e.status.replace('_', ' ')}</span>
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

