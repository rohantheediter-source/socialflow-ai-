import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Maximize2, Sparkles, Smartphone, Monitor, Square } from 'lucide-react';
import { SceneDescription } from '../types';

interface RemotionPlayerStudioProps {
  title: string;
  scenes: SceneDescription[];
  aspectRatio?: '9:16' | '16:9' | '1:1';
  onAspectRatioChange?: (ratio: '9:16' | '16:9' | '1:1') => void;
  audioTrackUrl?: string;
  primaryColor?: string;
}

export const RemotionPlayerStudio: React.FC<RemotionPlayerStudioProps> = ({
  title,
  scenes,
  aspectRatio = '9:16',
  onAspectRatioChange,
  audioTrackUrl,
  primaryColor = '#3B82F6'
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const fps = 30;

  // Calculate total duration
  const totalDurationSec = scenes.reduce((acc, s) => acc + (s.durationSeconds || 4), 0) || 16;
  const totalFrames = totalDurationSec * fps;

  // Scene boundaries
  const sceneBoundaries = scenes.reduce<number[]>((acc, s, idx) => {
    const prev = idx === 0 ? 0 : acc[idx - 1];
    acc.push(prev + (s.durationSeconds || 4) * fps);
    return acc;
  }, []);

  // Update current scene based on frame
  useEffect(() => {
    let activeIdx = 0;
    for (let i = 0; i < sceneBoundaries.length; i++) {
      if (currentFrame < sceneBoundaries[i]) {
        activeIdx = i;
        break;
      }
    }
    setCurrentSceneIndex(activeIdx);
  }, [currentFrame, sceneBoundaries]);

  // Frame timer loop
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentFrame((prev) => {
          if (prev >= totalFrames - 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000 / fps);
    }
    return () => clearInterval(interval);
  }, [isPlaying, totalFrames, fps]);

  const activeScene = scenes[currentSceneIndex] || scenes[0] || {
    sceneNumber: 1,
    title: 'Autonomous Swarm',
    narration: 'Single prompts break down on complex tasks.',
    characterAction: 'AI bot analyzing data streams',
    onScreenText: 'REPLACE SINGLE PROMPTS'
  };

  const progressPercent = (currentFrame / totalFrames) * 100;
  const currentSec = (currentFrame / fps).toFixed(1);

  // Aspect ratio styles
  const getAspectClasses = () => {
    switch (aspectRatio) {
      case '16:9':
        return 'w-full max-w-[640px] aspect-video';
      case '1:1':
        return 'w-full max-w-[400px] aspect-square';
      case '9:16':
      default:
        return 'w-full max-w-[280px] aspect-[9/16]';
    }
  };

  return (
    <div className="flex flex-col items-center bg-sf-surface border border-sf-border rounded-lg p-5">
      {/* Top Header Controls */}
      <div className="w-full flex items-center justify-between mb-4 border-b border-sf-border pb-3">
        <div>
          <span className="text-[11px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 uppercase">
            Remotion Dynamic Canvas
          </span>
          <h4 className="text-sm font-semibold text-white mt-1">{title}</h4>
        </div>

        {/* Aspect Ratio Switcher */}
        {onAspectRatioChange && (
          <div className="flex items-center gap-1 bg-sf-bg border border-sf-border p-1 rounded-md">
            <button
              onClick={() => onAspectRatioChange('9:16')}
              className={`p-1 rounded text-xs flex items-center gap-1 ${
                aspectRatio === '9:16' ? 'bg-sf-subtle text-blue-400 font-semibold' : 'text-sf-dim hover:text-white'
              }`}
              title="9:16 Vertical (Shorts/Reels/TikTok)"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="text-[10px]">9:16</span>
            </button>
            <button
              onClick={() => onAspectRatioChange('16:9')}
              className={`p-1 rounded text-xs flex items-center gap-1 ${
                aspectRatio === '16:9' ? 'bg-sf-subtle text-blue-400 font-semibold' : 'text-sf-dim hover:text-white'
              }`}
              title="16:9 Landscape (YouTube/Vimeo)"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="text-[10px]">16:9</span>
            </button>
            <button
              onClick={() => onAspectRatioChange('1:1')}
              className={`p-1 rounded text-xs flex items-center gap-1 ${
                aspectRatio === '1:1' ? 'bg-sf-subtle text-blue-400 font-semibold' : 'text-sf-dim hover:text-white'
              }`}
              title="1:1 Square (Instagram Feed/LinkedIn)"
            >
              <Square className="w-3.5 h-3.5" />
              <span className="text-[10px]">1:1</span>
            </button>
          </div>
        )}
      </div>

      {/* Programmatic Remotion Canvas Container */}
      <div className={`relative bg-[#050608] rounded-xl overflow-hidden border border-sf-border shadow-2xl flex flex-col justify-between ${getAspectClasses()}`}>
        {/* Dynamic Canvas Background & Animated Particles */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-[#06080C] to-black pointer-events-none"></div>

        {/* Grid lines overlay */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to right, #3B82F6 1px, transparent 1px), linear-gradient(to bottom, #3B82F6 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}
        ></div>

        {/* Canvas Header / Watermark */}
        <div className="relative z-10 p-3 flex items-center justify-between text-[10px] text-sf-dim font-mono">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            SCENE {currentSceneIndex + 1}/{scenes.length || 4}
          </span>
          <span>60 FPS • REMOTION</span>
        </div>

        {/* Dynamic 2D Animation Stage */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-4 text-center">
          {/* Animated 2D Vector Character / Bot */}
          <div className="relative mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/20 animate-bounce duration-1000">
              <Sparkles className="w-8 h-8 text-white animate-spin duration-3000" />
            </div>
            {/* Glowing Ring */}
            <div className="absolute -inset-1.5 rounded-2xl bg-blue-500/30 blur-sm pointer-events-none"></div>
          </div>

          {/* Kinetic On-Screen Headline */}
          <div className="mb-3 px-3 py-1 bg-black/60 backdrop-blur-md rounded border border-blue-500/30 shadow-md">
            <span className="text-xs font-bold tracking-wider text-blue-400 uppercase font-mono">
              {activeScene.onScreenText || 'AUTONOMOUS MULTI-AGENT SWARM'}
            </span>
          </div>

          {/* Spoken Narration Subtitle Box */}
          <div className="max-w-[85%] bg-sf-surface/90 backdrop-blur-md border border-sf-border rounded-lg p-2.5 shadow-lg">
            <p className="text-xs text-white font-medium leading-relaxed">
              "{activeScene.narration}"
            </p>
          </div>
        </div>

        {/* Audio Waveform Simulation Bar */}
        <div className="relative z-10 px-4 py-2 bg-black/40 backdrop-blur-sm border-t border-sf-border/50 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[30, 70, 45, 90, 60, 80, 50, 95, 40, 75, 60, 85].map((val, i) => (
              <span
                key={i}
                className="w-1 bg-blue-500/80 rounded-full transition-all duration-150"
                style={{
                  height: isPlaying ? `${Math.max(4, Math.sin(currentFrame / 4 + i) * val * 0.25)}px` : '4px'
                }}
              ></span>
            ))}
          </div>
          <span className="text-[10px] font-mono text-sf-dim">
            {currentSec}s / {totalDurationSec}s
          </span>
        </div>
      </div>

      {/* Scrubber & Timeline Controls */}
      <div className="w-full mt-4 space-y-2">
        {/* Progress Bar */}
        <div
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickRatio = (e.clientX - rect.left) / rect.width;
            setCurrentFrame(Math.floor(clickRatio * totalFrames));
          }}
          className="h-1.5 bg-sf-subtle rounded-full cursor-pointer relative overflow-hidden border border-sf-border"
        >
          <div
            className="h-full bg-blue-500 rounded-full transition-all"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        {/* Playback Button Bar */}
        <div className="flex items-center justify-between text-xs text-sf-muted pt-1">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1.5 rounded-md bg-blue-600 hover:bg-blue-500 text-white font-medium flex items-center gap-1 transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              onClick={() => { setIsPlaying(false); setCurrentFrame(0); }}
              className="p-1.5 rounded-md bg-sf-subtle hover:bg-sf-hover text-sf-muted hover:text-white transition-colors"
              title="Reset"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Scene Dots */}
          <div className="flex items-center gap-1.5">
            {scenes.map((s, idx) => (
              <button
                key={idx}
                onClick={() => {
                  const targetStart = idx === 0 ? 0 : sceneBoundaries[idx - 1];
                  setCurrentFrame(targetStart);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentSceneIndex === idx ? 'bg-blue-500 w-4' : 'bg-sf-border hover:bg-sf-dim'
                }`}
                title={`Jump to Scene ${idx + 1}`}
              ></button>
            ))}
          </div>

          {/* Mute Toggle */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-1.5 rounded-md hover:bg-sf-subtle text-sf-dim hover:text-white transition-colors"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
};
