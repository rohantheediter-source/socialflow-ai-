import React, { useState } from 'react';
import {
  Scissors,
  Download,
  Volume2,
  Sliders,
  CheckCircle2,
  Smartphone,
  Monitor,
  Square,
  RefreshCw
} from 'lucide-react';
import { ApiClient } from '../api/client';

export const VideoEditorPage: React.FC = () => {
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '16:9' | '1:1'>('9:16');
  const [removePauses, setRemovePauses] = useState(true);
  const [addSubtitles, setAddSubtitles] = useState(true);
  const [bgMusicVolume, setBgMusicVolume] = useState(0.2);
  const [exportQuality, setExportQuality] = useState<'standard' | 'high' | 'ultra'>('high');
  const [isProcessing, setIsProcessing] = useState(false);
  const [exportResult, setExportResult] = useState<any>(null);

  const handleProcessVideo = async () => {
    try {
      setIsProcessing(true);
      const res = await ApiClient.processVideo({
        videoPath: 'input_composition.mp4',
        aspectRatio,
        removePauses,
        addSubtitles,
        bgMusicVolume,
        exportQuality
      });
      setExportResult(res.export);
    } catch (err: any) {
      alert(err.message || 'Video processing failed');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white">AI Video Editor (FFmpeg Engine)</h2>
        <p className="text-xs text-secondary-slate mt-1">
          Automated scene arrangement, algorithmic pause trimming, audio normalization, and multi-platform aspect ratio reframing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Video Preview & Format Selection */}
        <div className="lg:col-span-7 glass-card rounded-2xl p-6 border border-[#1F2E47] shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#1F2E47] pb-3">
            <span className="text-xs font-bold text-white tracking-wide">Video Canvas & Framing</span>

            {/* Ratio Selector */}
            <div className="flex items-center gap-1 bg-[#101827] border border-[#1F2E47] p-1 rounded-xl">
              <button
                onClick={() => setAspectRatio('9:16')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  aspectRatio === '9:16'
                    ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-sm'
                    : 'text-secondary-slate hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span className="text-[10px]">9:16 Reels</span>
              </button>
              <button
                onClick={() => setAspectRatio('16:9')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  aspectRatio === '16:9'
                    ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-sm'
                    : 'text-secondary-slate hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span className="text-[10px]">16:9 YouTube</span>
              </button>
              <button
                onClick={() => setAspectRatio('1:1')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  aspectRatio === '1:1'
                    ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-sm'
                    : 'text-secondary-slate hover:text-white'
                }`}
              >
                <Square className="w-3.5 h-3.5" />
                <span className="text-[10px]">1:1 Feed</span>
              </button>
            </div>
          </div>

          {/* Video Placeholder Simulation */}
          <div className="flex items-center justify-center p-6 bg-[#080D18]/70 rounded-2xl border border-[#1F2E47]">
            <div
              className={`relative bg-[#101827] border border-[#1F2E47] rounded-2xl overflow-hidden flex flex-col items-center justify-center p-4 transition-all shadow-xl ${
                aspectRatio === '16:9'
                  ? 'w-full max-w-[500px] aspect-video'
                  : aspectRatio === '1:1'
                  ? 'w-full max-w-[340px] aspect-square'
                  : 'w-full max-w-[240px] aspect-[9/16]'
              }`}
            >
              <div className="text-center space-y-2.5">
                <div className="w-12 h-12 rounded-xl bg-primary-blue/20 text-highlight-cyan flex items-center justify-center mx-auto border border-primary-blue/30 shadow-glow-blue">
                  <Scissors className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-white block">FFmpeg Target: {aspectRatio}</span>
                <span className="text-[10px] text-secondary-slate font-mono block">
                  {aspectRatio === '16:9' ? '1920 × 1080 (Landscape)' : aspectRatio === '1:1' ? '1080 × 1080 (Square)' : '1080 × 1920 (Vertical)'}
                </span>
                {addSubtitles && (
                  <span className="text-[10px] bg-highlight-cyan/15 text-highlight-cyan px-2.5 py-1 rounded-full border border-highlight-cyan/30 font-semibold inline-block">
                    Burn-in Subtitles Enabled
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Export Result Details if processed */}
          {exportResult && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-white space-y-2">
              <div className="flex items-center gap-2 font-semibold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>FFmpeg Export Completed Successfully</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-secondary-slate font-mono text-[11px]">
                <div>Resolution: {exportResult.resolution}</div>
                <div>Format: MP4 (H.264 / AAC)</div>
                <div>Aspect Ratio: {exportResult.aspectRatio}</div>
                <div>Duration: ~{exportResult.durationSeconds}s</div>
              </div>
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => alert('Video export ready for publishing.')}
                  className="btn-primary text-xs flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Processed MP4</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: AI Editing Controls */}
        <div className="lg:col-span-5 glass-card rounded-2xl p-6 border border-[#1F2E47] shadow-xl space-y-5">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-4 h-4 text-highlight-cyan" />
            <span>Automated AI Editing Rules</span>
          </h3>

          {/* Toggle 1: Pause Trimming */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#101827] border border-[#1F2E47] text-xs">
            <div>
              <span className="font-semibold text-white block">Auto-Trim Silence & Dead Air</span>
              <span className="text-[11px] text-secondary-slate">Removes gaps &gt; 0.35s to maximize retention.</span>
            </div>
            <input
              type="checkbox"
              checked={removePauses}
              onChange={(e) => setRemovePauses(e.target.checked)}
              className="w-4 h-4 rounded text-primary-blue accent-primary-blue bg-[#151F30] border-[#1F2E47] cursor-pointer"
            />
          </div>

          {/* Toggle 2: Subtitles */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#101827] border border-[#1F2E47] text-xs">
            <div>
              <span className="font-semibold text-white block">Burn-in Kinetic Subtitles</span>
              <span className="text-[11px] text-secondary-slate">High-contrast bold subtitles with active word highlights.</span>
            </div>
            <input
              type="checkbox"
              checked={addSubtitles}
              onChange={(e) => setAddSubtitles(e.target.checked)}
              className="w-4 h-4 rounded text-primary-blue accent-primary-blue bg-[#151F30] border-[#1F2E47] cursor-pointer"
            />
          </div>

          {/* Audio Normalizer Slider */}
          <div className="space-y-2 p-3.5 rounded-xl bg-[#101827] border border-[#1F2E47] text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-accent-purple" />
                Background Music Ducking Volume
              </span>
              <span className="font-mono text-highlight-cyan font-bold">{Math.round(bgMusicVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={bgMusicVolume}
              onChange={(e) => setBgMusicVolume(parseFloat(e.target.value))}
              className="w-full accent-primary-blue cursor-pointer"
            />
            <span className="text-[10px] text-secondary-slate block">Automatically ducks volume when speech is active.</span>
          </div>

          {/* Export Quality */}
          <div>
            <label className="block text-xs font-semibold text-white mb-1.5">Export Quality Preset</label>
            <div className="grid grid-cols-3 gap-2">
              {(['standard', 'high', 'ultra'] as const).map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setExportQuality(q)}
                  className={`p-2.5 rounded-xl text-xs border text-center capitalize transition-all ${
                    exportQuality === q
                      ? 'bg-gradient-to-r from-primary-blue/20 to-accent-purple/20 border-primary-blue text-white font-bold shadow-sm'
                      : 'border-[#1F2E47] bg-[#101827] text-secondary-slate hover:text-white'
                  }`}
                >
                  {q === 'ultra' ? '4K Ultra' : q === 'high' ? '1080p 60fps' : '720p Fast'}
                </button>
              ))}
            </div>
          </div>

          {/* Action Trigger */}
          <div className="pt-2 border-t border-[#1F2E47]">
            <button
              onClick={handleProcessVideo}
              disabled={isProcessing}
              className="w-full btn-primary text-xs py-3 flex items-center justify-center gap-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isProcessing ? 'animate-spin' : ''}`} />
              <span>{isProcessing ? 'Processing via FFmpeg Pipeline...' : 'Run Automated Video Edit & Export'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
