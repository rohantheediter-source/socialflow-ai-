import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Clock,
  Film,
  Music,
  Copy
} from 'lucide-react';
import { PlatformBadge } from '../components/PlatformBadge';
import { ApiClient } from '../api/client';
import { StoryScript, SocialPlatform } from '../types';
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
        <h2 className="text-2xl font-bold tracking-tight text-white">AI Script & Storyboard Studio</h2>
        <p className="text-xs text-secondary-slate mt-1">
          Generate narrative hooks, spoken dialogue, kinetic scene breakdowns, and sound effect cues in multiple languages.
        </p>
      </div>

      {/* Script Generation Form */}
      <div className="glass-card rounded-2xl p-6 border border-[#1F2E47] shadow-xl">
        <form onSubmit={handleGenerate} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-white mb-1.5">Topic or Video Story Concept</label>
            <input
              type="text"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Why Autonomous Multi-Agent Swarms beat Single Chat Prompts..."
              className="input-field text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-white mb-1.5">Content Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="input-field text-xs"
              >
                <option value="educational" className="bg-[#101827]">Educational / Teardown</option>
                <option value="storytelling" className="bg-[#101827]">Storytelling Narrative</option>
                <option value="entertainment" className="bg-[#101827]">Entertainment / Kinetic</option>
                <option value="informational" className="bg-[#101827]">Informational / News</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white mb-1.5">Target Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="input-field text-xs"
              >
                <option value="English" className="bg-[#101827]">English</option>
                <option value="Hindi" className="bg-[#101827]">Hindi (हिंदी)</option>
                <option value="Spanish" className="bg-[#101827]">Spanish (Español)</option>
                <option value="German" className="bg-[#101827]">German (Deutsch)</option>
                <option value="French" className="bg-[#101827]">French (Français)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white mb-1.5">Primary Platform</label>
              <select
                value={targetPlatform}
                onChange={(e) => setTargetPlatform(e.target.value as any)}
                className="input-field text-xs"
              >
                <option value="instagram" className="bg-[#101827]">Instagram Reels (9:16)</option>
                <option value="youtube" className="bg-[#101827]">YouTube Shorts / Long (16:9 / 9:16)</option>
                <option value="linkedin" className="bg-[#101827]">LinkedIn Video</option>
                <option value="x" className="bg-[#101827]">X (Twitter)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isGenerating}
              className="btn-primary text-xs flex items-center gap-2"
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
          <div className="glass-card rounded-2xl p-4 space-y-2 max-h-[600px] overflow-y-auto border border-[#1F2E47]">
            <span className="text-xs font-bold text-secondary-slate uppercase tracking-wider block mb-2">
              Generated Scripts ({scripts.length})
            </span>
            {scripts.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveScript(s)}
                className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${
                  activeScript.id === s.id
                    ? 'bg-gradient-to-r from-primary-blue/20 to-accent-purple/20 border-primary-blue text-white font-bold shadow-sm'
                    : 'border-[#1F2E47] bg-[#101827]/40 text-secondary-slate hover:bg-[#101827] hover:text-white'
                }`}
              >
                <p className="truncate font-semibold">{s.title}</p>
                <div className="flex items-center gap-2 mt-1 text-[10px] text-secondary-slate font-mono">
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
          <div className="lg:col-span-2 glass-card rounded-2xl p-6 space-y-5 border border-[#1F2E47]">
            {/* Title & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1F2E47] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <PlatformBadge platform={activeScript.targetPlatform} size="sm" />
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-primary-blue/15 text-highlight-cyan border border-primary-blue/30 capitalize font-semibold">
                    {activeScript.category}
                  </span>
                  <span className="text-xs text-secondary-slate font-mono flex items-center gap-1">
                    <Clock className="w-3 h-3 text-secondary-slate" /> {activeScript.estimatedDurationSec}s
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mt-1.5 tracking-tight">{activeScript.title}</h3>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={copyScriptText}
                  className="px-3 py-1.5 bg-[#101827] hover:bg-[#151F30] text-secondary-slate hover:text-white border border-[#1F2E47] rounded-xl text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? 'Copied!' : 'Copy Script'}</span>
                </button>

                <button
                  onClick={() => {
                    if (onSendToAnimationStudio) onSendToAnimationStudio(activeScript);
                    onSelectPage('animation');
                  }}
                  className="btn-primary text-xs flex items-center gap-1.5"
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>Send to Animation Studio</span>
                </button>
              </div>
            </div>

            {/* Magnetic Hook Callout */}
            <div className="rounded-xl p-4 border border-primary-blue/40 bg-gradient-to-r from-primary-blue/15 via-[#151F30] to-accent-purple/15">
              <span className="text-[10px] font-bold text-highlight-cyan uppercase tracking-wider block mb-1">
                Visual & Audio Hook (First 2.0s):
              </span>
              <p className="text-xs text-white font-semibold italic">"{activeScript.hook}"</p>
            </div>

            {/* Scene-by-Scene Storyboard Breakdown */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-secondary-slate uppercase tracking-wider block">
                Scene-by-Scene Animation Storyboard
              </span>

              {activeScript.scenes.map((scene) => (
                <div
                  key={scene.sceneNumber}
                  className="bg-[#101827]/70 border border-[#1F2E47] rounded-xl p-4 space-y-2 text-xs hover:border-[#1F2E47]/90 transition-colors"
                >
                  <div className="flex items-center justify-between text-secondary-slate border-b border-[#1F2E47]/60 pb-2">
                    <span className="font-bold text-white">
                      Scene {scene.sceneNumber}: {scene.title}
                    </span>
                    <span className="font-mono text-[11px] text-highlight-cyan">{scene.durationSeconds} Seconds</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-secondary-slate block">Spoken Narration:</span>
                      <p className="text-white mt-0.5 leading-relaxed font-medium">"{scene.narration}"</p>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-bold text-secondary-slate block">2D Character Action:</span>
                      <p className="text-secondary-slate mt-0.5">{scene.characterAction}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-[11px] text-secondary-slate border-t border-[#1F2E47]/40">
                    <div>
                      <span className="font-semibold text-white/80">Visual Effect: </span>
                      <span>{scene.visualEffects}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-white/80">On-Screen Headline: </span>
                      <span className="text-highlight-cyan font-mono font-semibold">{scene.onScreenText}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Audio & Music Cues */}
            <div className="bg-[#101827] border border-[#1F2E47] rounded-xl p-4 text-xs space-y-1.5">
              <div className="flex items-center gap-2 text-secondary-slate font-medium">
                <Music className="w-3.5 h-3.5 text-accent-purple" />
                <span>Background Music Vibe:</span>
                <span className="text-white font-semibold">{activeScript.bgMusicVibe}</span>
              </div>
              <div className="text-[11px] text-secondary-slate">
                <span className="font-semibold text-white/70">Sound Effects Cues: </span>
                <span>{activeScript.soundEffectsCues?.join(' • ')}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
