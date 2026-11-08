import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Sparkles,
  ArrowRight,
  Languages,
  Clock,
  Film,
  Music,
  CheckCircle2,
  Copy,
  Layers
} from 'lucide-react';
import { PlatformBadge } from '../components/PlatformBadge';
import { ApiClient } from '../api/client';
import { StoryScript, SceneDescription, SocialPlatform } from '../types';
import { PageId } from '../components/Sidebar';

interface StoryGeneratorPageProps {
  onSelectPage: (page: PageId) => void;
  initialTopic?: string;
  onSendToAnimationStudio?: (script: StoryScript) => void;
}

export const StoryGeneratorPage: React.FC<StoryGeneratorPageProps> = ({
  onSelectPage,
  initialTopic,
  onSendToAnimationStudio
}) => {
  const [topic, setTopic] = useState(initialTopic || '');
  const [category, setCategory] = useState<'educational' | 'entertainment' | 'storytelling' | 'informational'>('educational');
  const [language, setLanguage] = useState('English');
  const [targetPlatform, setTargetPlatform] = useState<SocialPlatform>('instagram');
  const [isGenerating, setIsGenerating] = useState(false);
  const [scripts, setScripts] = useState<StoryScript[]>([]);
  const [activeScript, setActiveScript] = useState<StoryScript | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadScripts();
  }, []);

  useEffect(() => {
    if (initialTopic) {
      setTopic(initialTopic);
    }
  }, [initialTopic]);

  const loadScripts = async () => {
    try {
      const data = await ApiClient.getScripts();
      setScripts(data.scripts || []);
      if (data.scripts && data.scripts.length > 0) {
        setActiveScript(data.scripts[0]);
      }
    } catch (err) {
      console.error('Failed to load scripts:', err);
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;
    try {
      setIsGenerating(true);
      const newScript = await ApiClient.generateScript({
        topic,
        category,
        language,
        targetPlatform
      });
      setScripts((prev) => [newScript, ...prev]);
      setActiveScript(newScript);
    } catch (err: any) {
      alert(err.message || 'Script generation failed');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyScriptText = () => {
    if (!activeScript) return;
    navigator.clipboard.writeText(activeScript.fullNarration);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-white">AI Script & Storyboard Generator</h2>
        <p className="text-xs text-sf-muted mt-0.5">
          Generate narrative hooks, dialogue, kinetic scene breakdowns, and sound effect cues in multiple languages.
        </p>
      </div>

      {/* Script Generation Form */}
      <div className="bg-sf-surface border border-sf-border rounded-lg p-5">
        <form onSubmit={handleGenerate} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-sf-muted mb-1">Topic or Video Story Concept</label>
            <input
              type="text"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Why Autonomous Multi-Agent Swarms beat Single Chat Prompts..."
              className="w-full bg-sf-bg border border-sf-border rounded-md px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-sf-muted mb-1">Content Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-sf-bg border border-sf-border rounded-md px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value="educational">Educational / Teardown</option>
                <option value="storytelling">Storytelling Narrative</option>
                <option value="entertainment">Entertainment / Kinetic</option>
                <option value="informational">Informational / News</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-sf-muted mb-1">Target Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-sf-bg border border-sf-border rounded-md px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value="English">English</option>
                <option value="Hindi">Hindi (हिंदी)</option>
                <option value="Spanish">Spanish (Español)</option>
                <option value="German">German (Deutsch)</option>
                <option value="French">French (Français)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-sf-muted mb-1">Primary Platform</label>
              <select
                value={targetPlatform}
                onChange={(e) => setTargetPlatform(e.target.value as any)}
                className="w-full bg-sf-bg border border-sf-border rounded-md px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value="instagram">Instagram Reels (9:16)</option>
                <option value="youtube">YouTube Shorts / Long (16:9 / 9:16)</option>
                <option value="linkedin">LinkedIn Video</option>
                <option value="x">X (Twitter)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isGenerating}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isGenerating ? 'Drafting Storyboard & Scenes...' : 'Generate Complete Storyboard'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Script Viewer & Storyboard Stage */}
      {activeScript && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Saved Scripts Sidebar */}
          <div className="bg-sf-surface border border-sf-border rounded-lg p-4 space-y-2 max-h-[600px] overflow-y-auto">
            <span className="text-xs font-semibold text-sf-dim uppercase tracking-wider block mb-2">
              Generated Scripts ({scripts.length})
            </span>
            {scripts.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveScript(s)}
                className={`w-full text-left p-3 rounded-md border text-xs transition-colors ${
                  activeScript.id === s.id
                    ? 'bg-sf-subtle border-blue-500/50 text-white font-semibold'
                    : 'border-sf-border text-sf-muted hover:bg-sf-hover/60 hover:text-white'
                }`}
              >
                <p className="truncate font-semibold">{s.title}</p>
                <div className="flex items-center gap-2 mt-1 text-[10px] text-sf-dim">
                  <span className="capitalize">{s.category}</span>
                  <span>•</span>
                  <span>{s.language}</span>
                  <span>•</span>
                  <span>{s.scenes.length} Scenes</span>
                </div>
              </button>
            ))}
          </div>

          {/* Active Script Details */}
          <div className="lg:col-span-2 bg-sf-surface border border-sf-border rounded-lg p-5 space-y-5">
            {/* Title & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sf-border pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <PlatformBadge platform={activeScript.targetPlatform} size="sm" />
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 capitalize">
                    {activeScript.category}
                  </span>
                  <span className="text-xs text-sf-dim font-mono flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {activeScript.estimatedDurationSec}s
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mt-1.5">{activeScript.title}</h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={copyScriptText}
                  className="px-2.5 py-1.5 bg-sf-subtle hover:bg-sf-hover text-sf-text border border-sf-border rounded text-xs flex items-center gap-1"
                >
                  <Copy className="w-3 h-3 text-sf-dim" />
                  <span>{copied ? 'Copied!' : 'Copy Script'}</span>
                </button>

                <button
                  onClick={() => {
                    if (onSendToAnimationStudio) onSendToAnimationStudio(activeScript);
                    onSelectPage('animation');
                  }}
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-semibold flex items-center gap-1.5 shadow-sm"
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>Send to Animation Studio</span>
                </button>
              </div>
            </div>

            {/* Magnetic Hook Callout */}
            <div className="bg-sf-subtle border border-blue-500/30 rounded-lg p-3.5">
              <span className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider block mb-1">
                Visual & Audio Hook (First 2.0s):
              </span>
              <p className="text-xs text-white font-semibold italic">"{activeScript.hook}"</p>
            </div>

            {/* Scene-by-Scene Storyboard Breakdown */}
            <div className="space-y-3">
              <span className="text-xs font-semibold text-sf-muted uppercase tracking-wider block">
                Scene-by-Scene Animation Storyboard
              </span>

              {activeScript.scenes.map((scene) => (
                <div
                  key={scene.sceneNumber}
                  className="bg-sf-subtle border border-sf-border rounded-lg p-4 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between text-sf-dim border-b border-sf-border/60 pb-2">
                    <span className="font-semibold text-white">
                      Scene {scene.sceneNumber}: {scene.title}
                    </span>
                    <span className="font-mono text-[11px]">{scene.durationSeconds} Seconds</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-sf-dim block">Spoken Narration:</span>
                      <p className="text-white mt-0.5 leading-relaxed font-medium">"{scene.narration}"</p>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-bold text-sf-dim block">2D Character Action:</span>
                      <p className="text-sf-muted mt-0.5">{scene.characterAction}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-[11px] text-sf-dim border-t border-sf-border/40">
                    <div>
                      <span className="font-semibold text-sf-muted">Visual Effect: </span>
                      <span>{scene.visualEffects}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-sf-muted">On-Screen Headline: </span>
                      <span className="text-blue-400 font-mono font-semibold">{scene.onScreenText}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Audio & Music Cues */}
            <div className="bg-sf-bg border border-sf-border rounded-lg p-3.5 text-xs space-y-1.5">
              <div className="flex items-center gap-1.5 text-sf-muted font-medium">
                <Music className="w-3.5 h-3.5 text-blue-400" />
                <span>Background Music Vibe:</span>
                <span className="text-white">{activeScript.bgMusicVibe}</span>
              </div>
              <div className="text-[11px] text-sf-dim">
                <span className="font-medium">Sound Effects Cues: </span>
                <span>{activeScript.soundEffectsCues?.join(' • ')}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

