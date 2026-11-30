import React, { useRef, useEffect, useState } from 'react';
import { Download } from 'lucide-react';

interface ThumbnailCanvasProps {
  initialTitle?: string;
  initialSubtitle?: string;
  brandColor?: string;
  onSave?: (dataUrl: string) => void;
}

export const ThumbnailCanvas: React.FC<ThumbnailCanvasProps> = ({
  initialTitle = 'AUTONOMOUS AI SWARMS',
  initialSubtitle = 'How 1 Prompt Runs 5 Agents',
  brandColor = '#477BFF',
  onSave
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [title, setTitle] = useState(initialTitle);
  const [subtitle, setSubtitle] = useState(initialSubtitle);
  const [color, setColor] = useState(brandColor);
  const [layout, setLayout] = useState<'bold_centered' | 'badge_card' | 'split'>('bold_centered');
  const [badge, setBadge] = useState('60 FPS • CASE STUDY');

  const drawThumbnail = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // 1. Draw Deep Background
    ctx.fillStyle = '#080D18';
    ctx.fillRect(0, 0, width, height);

    // 2. Draw Subtle Radial Gradient Glow in corner
    const gradient = ctx.createRadialGradient(width * 0.8, height * 0.2, 50, width * 0.8, height * 0.2, width * 0.7);
    gradient.addColorStop(0, `${color}40`);
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 3. Grid lines
    ctx.strokeStyle = '#1F2E47';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 60) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // 4. Draw Layout Graphics
    if (layout === 'bold_centered') {
      // Badge
      ctx.fillStyle = `${color}25`;
      ctx.strokeStyle = `${color}80`;
      ctx.lineWidth = 2;
      const badgeW = 280;
      const badgeH = 40;
      const badgeX = (width - badgeW) / 2;
      const badgeY = height * 0.22;
      ctx.beginPath();
      ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.font = 'bold 18px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(badge, width / 2, badgeY + 26);

      // Main Title
      ctx.fillStyle = '#F5F7FF';
      ctx.font = '900 52px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 15;

      const words = title.split(' ');
      if (words.length > 3) {
        const line1 = words.slice(0, 2).join(' ');
        const line2 = words.slice(2).join(' ');
        ctx.fillText(line1, width / 2, height * 0.45);
        ctx.fillStyle = color;
        ctx.fillText(line2, width / 2, height * 0.58);
      } else {
        ctx.fillText(title, width / 2, height * 0.50);
      }

      ctx.shadowBlur = 0;

      // Subtitle
      ctx.fillStyle = '#94A3B8';
      ctx.font = '500 24px "Inter", sans-serif';
      ctx.fillText(subtitle, width / 2, height * 0.72);

      // Bottom Bar
      ctx.fillStyle = color;
      ctx.fillRect(width * 0.35, height * 0.82, width * 0.3, 4);

    } else if (layout === 'badge_card') {
      // High Impact Card on left
      ctx.fillStyle = '#101827';
      ctx.strokeStyle = '#1F2E47';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(60, 60, width - 120, height - 120, 16);
      ctx.fill();
      ctx.stroke();

      // Top Tag
      ctx.fillStyle = color;
      ctx.font = 'bold 18px "Inter", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`●  ${badge}`, 100, 130);

      // Title
      ctx.fillStyle = '#F5F7FF';
      ctx.font = '800 48px "Inter", sans-serif';
      ctx.fillText(title, 100, 230);

      // Subtitle
      ctx.fillStyle = '#94A3B8';
      ctx.font = '500 24px "Inter", sans-serif';
      ctx.fillText(subtitle, 100, 310);

      // Logo brand pill
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(100, height - 150, 180, 42, 8);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 16px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SocialFlow AI', 190, height - 123);
    }
  };

  useEffect(() => {
    drawThumbnail();
  }, [title, subtitle, color, layout, badge]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `socialflow-thumbnail-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    if (onSave) onSave(link.href);
  };

  return (
    <div className="glass-card rounded-2xl p-6 border border-[#1F2E47] shadow-xl">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Canvas Display */}
        <div className="flex-1 flex flex-col items-center">
          <div className="w-full max-w-[640px] aspect-video bg-[#080D18] rounded-2xl overflow-hidden border border-[#1F2E47] shadow-2xl relative">
            <canvas
              ref={canvasRef}
              width={1280}
              height={720}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="mt-3.5 flex items-center justify-between w-full max-w-[640px]">
            <span className="text-xs text-secondary-slate font-mono">1280 × 720 (16:9 YouTube / Web)</span>
            <button
              onClick={handleDownload}
              className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download High-Res PNG</span>
            </button>
          </div>
        </div>

        {/* Thumbnail Customization Controls */}
        <div className="w-full lg:w-80 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-white mb-1.5">Headline Text</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input-field text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-white mb-1.5">Subtitle / Context Hook</label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="input-field text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-white mb-1.5">Badge Text</label>
            <input
              type="text"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className="input-field text-xs font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-white mb-1.5">Layout Preset</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setLayout('bold_centered')}
                className={`px-3 py-2 rounded-xl text-xs font-medium border text-center transition-all ${
                  layout === 'bold_centered'
                    ? 'bg-gradient-to-r from-primary-blue/20 to-accent-purple/20 border-primary-blue text-white font-bold shadow-sm'
                    : 'border-[#1F2E47] bg-[#101827] text-secondary-slate hover:text-white'
                }`}
              >
                Centered Bold
              </button>
              <button
                type="button"
                onClick={() => setLayout('badge_card')}
                className={`px-3 py-2 rounded-xl text-xs font-medium border text-center transition-all ${
                  layout === 'badge_card'
                    ? 'bg-gradient-to-r from-primary-blue/20 to-accent-purple/20 border-primary-blue text-white font-bold shadow-sm'
                    : 'border-[#1F2E47] bg-[#101827] text-secondary-slate hover:text-white'
                }`}
              >
                Structured Card
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-white mb-1.5">Brand Accent Color</label>
            <div className="flex items-center gap-2.5">
              {['#477BFF', '#9B6DFF', '#26D9E8', '#F59E0B', '#EC4899'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-7 h-7 rounded-full border-2 transition-all ${
                    color === c ? 'border-white scale-110 shadow-glow-blue' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
