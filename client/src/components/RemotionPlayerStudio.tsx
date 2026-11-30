import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, Smartphone, Monitor, Square } from 'lucide-react';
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
  audioTrackUrl: _audioTrackUrl,
  primaryColor: _primaryColor
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const fps = 30;

  const totalDurationSec = scenes.reduce((acc, s) => acc + (s.durationSeconds || 4), 0) || 16;
  const totalFrames = totalDurationSec * fps;

  const sceneBoundaries = scenes.reduce<number[]>((acc, s, idx) => {
    const prev = idx === 0 ? 0 : acc[idx - 1];
    acc.push(prev + (s.durationSeconds || 4) * fps);
    return acc;
  }, []);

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

  const getAspectClasses = () => {
    switch (aspectRatio) {
      case '16:9':
        return 'w-full max-w-[580px] aspect-video';
      case '1:1':
        return 'w-full max-w-[360px] aspect-square';
      case '9:16':
      default:
        return 'w-full max-w-[260px] aspect-[9/16]';
    }
  };

  return (
    <div className="flex flex-col items-center glass-card rounded-2xl p-5 border border-[#1F2E47] shadow-xl">
      {/* Top Header Controls */}
      <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-[#1F2E47] pb-3">
        <div>
          <span className="text-[10px] font-bold text-highlight-cyan bg-primary-blue/20 px-2.5 py-0.5 rounded-full border border-primary-blue/30 uppercase tracking-wider">
            2D Remotion Canvas • 60 FPS
          </span>
          <h4 className="text-sm font-bold text-white mt-1 tracking-tight">{title}</h4>
        </div>

        {/* Aspect Ratio Switcher */}
        {onAspectRatioChange && (
          <div className="flex items-center gap-1 bg-[#101827] border border-[#1F2E47] p-1 rounded-xl">
            <button
              onClick={() => onAspectRatioChange('9:16')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                aspectRatio === '9:16'
                  ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-sm'
                  : 'text-secondary-slate hover:text-white'
              }`}
              title="Phone (Shorts/Reels/TikTok)"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>9:16</span>
            </button>
            <button
              onClick={() => onAspectRatioChange('16:9')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                aspectRatio === '16:9'
                  ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-sm'
                  : 'text-secondary-slate hover:text-white'
              }`}
              title="YouTube Landscape"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>16:9</span>
            </button>
            <button
              onClick={() => onAspectRatioChange('1:1')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                aspectRatio === '1:1'
                  ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-sm'
                  : 'text-secondary-slate hover:text-white'
              }`}
              title="Square Feed"
            >
              <Square className="w-3.5 h-3.5" />
              <span>1:1</span>
            </button>
          </div>
        )}
      </div>

      {/* Programmatic Remotion Canvas Container */}
      <div className={`relative bg-[#080D18] rounded-2xl overflow-hidden border border-[#1F2E47] shadow-2xl flex flex-col justify-between ${getAspectClasses()}`}>
        {/* Dynamic Glow Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-blue/20 via-[#0B1120] to-[#080D18] pointer-events-none"></div>

        {/* Grid lines overlay */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to right, #477BFF 1px, transparent 1px), linear-gradient(to bottom, #477BFF 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}
        ></div>

        {/* Canvas Header / Watermark */}
        <div className="relative z-10 p-3 flex items-center justify-between text-[11px] text-secondary-slate font-semibold">
          <span className="flex items-center gap-1.5 bg-[#101827]/80 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-[#1F2E47]">
            <span className="w-2 h-2 rounded-full bg-highlight-cyan animate-pulse"></span>
            SCENE {currentSceneIndex + 1}/{scenes.length || 4}
          </span>
          <span className="text-[10px] font-mono text-highlight-cyan font-bold tracking-wider">REMOTION ENGINE</span>
        </div>

        {/* Dynamic 2D Animation Stage */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-4 text-center">
          {/* Animated 2D Character / Bot */}
          <div className="relative mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary-blue to-accent-purple border border-white/20 flex items-center justify-center shadow-glow-blue animate-bounce duration-1000">
              <Sparkles className="w-8 h-8 text-white fill-white" />
            </div>
            <div className="absolute -inset-2 rounded-2xl bg-highlight-cyan/20 blur-md pointer-events-none"></div>
          </div>

          {/* Kinetic On-Screen Headline */}
          <div className="mb-3 px-3.5 py-1 bg-[#101827]/90 backdrop-blur-md rounded-xl border border-primary-blue/40 shadow-sm">
            <span className="text-xs font-bold tracking-wider text-highlight-cyan uppercase font-mono">
              {activeScene.onScreenText || 'AUTONOMOUS SOCIALFLOW'}
            </span>
          </div>

          {/* Spoken Narration Subtitle Box */}
          <div className="max-w-[90%] bg-[#151F30]/90 backdrop-blur-md border border-[#1F2E47] rounded-xl p-3 shadow-lg">
            <p className="text-xs text-white font-medium leading-relaxed">
              "{activeScene.narration}"
            </p>
          </div>
        </div>

        {/* Audio Waveform Simulation Bar */}
        <div className="relative z-10 px-4 py-2 bg-[#101827]/80 backdrop-blur-md border-t border-[#1F2E47] flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[20, 60, 40, 90, 50, 75, 45, 95, 30, 80, 55, 70].map((val, i) => (
              <span
                key={i}
                className="w-1 bg-highlight-cyan rounded-full transition-all duration-150"
                style={{
                  height: isPlaying ? `${Math.max(4, Math.sin(currentFrame / 4 + i) * val * 0.25)}px` : '4px'
                }}
              ></span>
            ))}
          </div>
          <span className="text-[10px] font-mono text-secondary-slate font-medium">
            {currentSec}s / {totalDurationSec}s
          </span>
        </div>
      </div>

      {/* Scrubber & Timeline Controls */}
      <div className="w-full mt-4 space-y-2.5">
        {/* Progress Bar */}
        <div
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickRatio = (e.clientX - rect.left) / rect.width;
            setCurrentFrame(Math.floor(clickRatio * totalFrames));
          }}
          className="h-2 bg-[#101827] rounded-full cursor-pointer relative overflow-hidden border border-[#1F2E47]"
        >
          <div
            className="h-full bg-gradient-to-r from-primary-blue to-accent-purple rounded-full transition-all"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        {/* Playback Button Bar */}
        <div className="flex items-center justify-between text-xs text-secondary-slate pt-1">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              onClick={() => { setIsPlaying(false); setCurrentFrame(0); }}
              className="p-1.5 rounded-lg bg-[#101827] hover:bg-[#151F30] text-secondary-slate hover:text-white border border-[#1F2E47] transition-all"
              title="Reset"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Scene Dots */}
          <div className="flex items-center gap-2">
            {scenes.map((_s, idx) => (
              <button
                key={idx}
                onClick={() => {
                  const targetStart = idx === 0 ? 0 : sceneBoundaries[idx - 1];
                  setCurrentFrame(targetStart);
                }}
                className={`h-2 rounded-full transition-all ${
                  currentSceneIndex === idx
                    ? 'bg-gradient-to-r from-primary-blue to-highlight-cyan w-6'
                    : 'bg-[#1F2E47] w-2 hover:bg-secondary-slate'
                }`}
                title={`Jump to Scene ${idx + 1}`}
              ></button>
            ))}
          </div>

          {/* Mute Toggle */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-1.5 rounded-lg bg-[#101827] text-secondary-slate hover:text-white border border-[#1F2E47] transition-all"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
};
