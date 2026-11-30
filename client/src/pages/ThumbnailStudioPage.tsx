import React, { useState, useEffect } from 'react';
import { Sparkles, Layers } from 'lucide-react';
import { ThumbnailCanvas } from '../components/ThumbnailCanvas';
import { ApiClient } from '../api/client';
import { ThumbnailProject } from '../types';

export const ThumbnailStudioPage: React.FC = () => {
  const [, setThumbnails] = useState<ThumbnailProject[]>([]);
  const [activeTitle] = useState('AUTONOMOUS AI SWARMS');
  const [activeSubtitle] = useState('How 1 Prompt Runs 5 Specialized Agents');
  const [brandColor] = useState('#477BFF');

  useEffect(() => {
    loadThumbnails();
  }, []);

  const loadThumbnails = async () => {
    try {
      const data = await ApiClient.getThumbnails();
      setThumbnails(data.thumbnails || []);
    } catch (err) {
      console.error('Failed to load thumbnails:', err);
    }
  };

  const handleGenerateVariations = async () => {
    try {
      const res = await ApiClient.generateThumbnail({
        title: activeTitle,
        subtitle: activeSubtitle,
        brandColor,
        layout: 'bold_centered'
      });
      setThumbnails((prev) => [res, ...prev]);
    } catch (err: any) {
      alert(err.message || 'Generation failed');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">AI Thumbnail Studio</h2>
          <p className="text-xs text-secondary-slate mt-1">
            Design high-CTR, branded YouTube and social media thumbnails with custom typography, badges, and instant PNG export.
          </p>
        </div>

        <button
          onClick={handleGenerateVariations}
          className="btn-primary text-xs flex items-center gap-2 self-start"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Save Thumbnail Preset</span>
        </button>
      </div>

      {/* Interactive Canvas Editor Component */}
      <ThumbnailCanvas
        initialTitle={activeTitle}
        initialSubtitle={activeSubtitle}
        brandColor={brandColor}
      />

      {/* Preset Variations Gallery */}
      <div className="glass-card rounded-2xl p-6 border border-[#1F2E47] space-y-4">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Layers className="w-4 h-4 text-highlight-cyan" />
          <span>AI Generated Variations & Brand Palettes</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[
            {
              title: 'AUTONOMOUS AI SWARMS',
              subtitle: 'How 1 Prompt Runs 5 Agents',
              img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
              badge: 'CYBER MINIMAL'
            },
            {
              title: 'CRISP 60 FPS MOTION',
              subtitle: 'Why Code Video Beats Diffusion',
              img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80',
              badge: 'TECH BLUEPRINT'
            },
            {
              title: 'THE 1.2s HOOK SECRET',
              subtitle: 'Stop Losing 80% of Viewers',
              img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
              badge: 'HIGH CONTRAST'
            }
          ].map((preset, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl overflow-hidden border border-[#1F2E47] bg-[#101827] hover:border-primary-blue/50 hover:shadow-glow-blue transition-all"
            >
              <img
                src={preset.img}
                alt={preset.title}
                className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080D18]/95 via-[#080D18]/50 to-transparent p-4 flex flex-col justify-between">
                <span className="text-[9px] font-mono font-bold bg-primary-blue text-white px-2 py-0.5 rounded-md self-start">
                  {preset.badge}
                </span>
                <div>
                  <h4 className="text-xs font-bold text-white leading-tight">{preset.title}</h4>
                  <p className="text-[10px] text-secondary-slate mt-0.5">{preset.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
