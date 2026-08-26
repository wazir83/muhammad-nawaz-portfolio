import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Flame, Sparkles, Gauge, Layers, RefreshCw, Eye } from 'lucide-react';
import { Project } from '../types';

export interface MercedesAutomotivePlayerCardProps {
  key?: string;
  onSelectProject?: (project: Project) => void;
}

export const MERCEDES_AUTOMOTIVE_PROJECT: Project = {
  id: "sting-mercedes-amg-f1",
  number: "01",
  title: "STING® × MERCEDES-AMG PETRONAS F1",
  category: "Commercials",
  dateRange: "03/12/2026 – 11/12/2026",
  shortDescription: "Created 2D animations, motion graphics, video edits, and projection mapping content for the launch campaign, delivering engaging visual experiences for digital marketing and event activations.",
  fullDescription: "A high-impact launch campaign for the STING® × Mercedes-AMG PETRONAS F1 partnership. Spearheaded the creation of dynamic 2D animations, speed-ramped video edits, kinetic typography, and large-scale projection mapping visuals engineered for high-visibility event activations and global digital marketing rollout.",
  challenge: "Synchronize high-octane Formula 1 energy with STING®'s bold brand identity across diverse surfaces ranging from ultra-wide arena projection screens to fast-paced mobile video feeds.",
  solution: "Designed custom vector motion assets in Illustrator, combined speed-ramped camera tracking with particle energy bursts in After Effects, and engineered high-resolution projection mapping grids.",
  impact: "Delivered an electrifying visual identity package for global launch, driving immense digital marketing engagement and packed on-site event activations.",
  tools: ["After Effects", "Premiere Pro", "Projection Mapping", "2D Animation", "DaVinci Resolve"],
  duration: "Launch Campaign",
  client: "STING® × Mercedes-AMG PETRONAS F1",
  year: "2026",
  role: "Lead Motion Designer & Video Editor",
  thumbnail: "/images/sting-mercedes-amg-f1-thumb.jpg",
  frames: [
    "/images/sting-mercedes-amg-f1-frame-1.jpg"
  ],
  videoUrl: "/videos/sting-mercedes-amg-f1-video.mp4",
  aspectRatio: "16:9",
  featured: true,
};

export default function MercedesAutomotivePlayerCard({ onSelectProject }: MercedesAutomotivePlayerCardProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [currentSec, setCurrentSec] = useState(0);
  const [activeShot, setActiveShot] = useState<number>(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const duration = 12; // 12s simulated cinematic loop

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentSec((prev) => {
          if (prev >= duration) return 0;
          return Number((prev + 0.1).toFixed(1));
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Real-time Canvas Animation reproducing the Mercedes-Benz Cinematic Edit with fire effects, burnout smoke & camera dynamics
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 380);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle pool for exhaust flame bursts & drift smoke
    interface FlameParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      size: number;
      color: string;
      type: 'fire' | 'smoke' | 'spark';
    }

    const particles: FlameParticle[] = [];

    const shots = [
      { name: "REAR BURNOUT & TIRE SMOKE", duration: 3.5 },
      { name: "EXHAUST NITRO FLAME BURST", duration: 3.0 },
      { name: "FRONT GRILLE & AMBER HEADLIGHTS", duration: 3.0 },
      { name: "DYNAMIC INTERIOR & COCKPIT", duration: 2.5 }
    ];

    let t = 0;

    const render = () => {
      if (isPlaying) {
        t += 0.02;
      }
      ctx.clearRect(0, 0, width, height);

      // Determine current shot phase based on time
      const cycle = t % 12;
      let shotIndex = 0;
      if (cycle < 3.5) shotIndex = 0;
      else if (cycle < 6.5) shotIndex = 1;
      else if (cycle < 9.5) shotIndex = 2;
      else shotIndex = 3;
      setActiveShot(shotIndex);

      const cx = width / 2;
      const cy = height / 2;

      // 1. Cinematic Warm Golden-Hour Sunset Backdrop
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, '#1c0c08');
      bgGrad.addColorStop(0.4, '#381608');
      bgGrad.addColorStop(0.7, '#1f0d06');
      bgGrad.addColorStop(1, '#0d0705');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Warm Autumn Trees & Architectural reflection in glass background
      ctx.fillStyle = 'rgba(217, 119, 6, 0.15)';
      for (let i = 0; i < 8; i++) {
        const treeX = (i * width) / 7 + Math.sin(t + i) * 4;
        ctx.beginPath();
        ctx.arc(treeX, height * 0.25, 45, 0, Math.PI * 2);
        ctx.fill();
      }

      // Asphalt Road Ground
      const roadY = height * 0.68;
      const roadGrad = ctx.createLinearGradient(0, roadY, 0, height);
      roadGrad.addColorStop(0, '#151515');
      roadGrad.addColorStop(1, '#080808');
      ctx.fillStyle = roadGrad;
      ctx.fillRect(0, roadY, width, height - roadY);

      // Road texture grain lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let r = 0; r < 5; r++) {
        ctx.beginPath();
        ctx.moveTo(0, roadY + r * 15);
        ctx.lineTo(width, roadY + r * 15);
        ctx.stroke();
      }

      // 2. Shot Specific Visualizations
      ctx.save();

      // Camera dynamic speed ramp rumble
      const shakeX = isPlaying ? Math.sin(t * 18) * 1.5 : 0;
      const shakeY = isPlaying ? Math.cos(t * 22) * 1.0 : 0;
      ctx.translate(shakeX, shakeY);

      if (shotIndex === 0 || shotIndex === 1) {
        // --- SHOT 1 & 2: MERCEDES C200 REAR WITH EXHAUST FLAME BURST & TIRE SMOKE ---
        const carX = cx - 20;
        const carY = roadY - 75;

        // Shadow under car
        ctx.beginPath();
        ctx.ellipse(carX, roadY - 2, 120, 16, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
        ctx.fill();

        // White Pearl Mercedes Body Silhouette (Rear Angle)
        ctx.fillStyle = '#f3f4f6';
        ctx.beginPath();
        ctx.moveTo(carX - 100, carY + 45); // Left bumper
        ctx.lineTo(carX - 85, carY - 5);  // Rear quarter
        ctx.lineTo(carX - 45, carY - 42); // Roof slope
        ctx.lineTo(carX + 45, carY - 42); // Roof top
        ctx.lineTo(carX + 85, carY - 5);  // Right shoulder
        ctx.lineTo(carX + 100, carY + 45); // Right bumper
        ctx.lineTo(carX - 100, carY + 45);
        ctx.closePath();
        ctx.fill();

        // Rear Windshield Tint
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.moveTo(carX - 65, carY - 5);
        ctx.lineTo(carX - 40, carY - 38);
        ctx.lineTo(carX + 40, carY - 38);
        ctx.lineTo(carX + 65, carY - 5);
        ctx.closePath();
        ctx.fill();

        // Rear Tail Lights (Luminescent Crimson)
        const lightGlow = Math.sin(t * 8) * 0.2 + 0.8;
        ctx.fillStyle = `rgba(229, 9, 20, ${lightGlow})`;
        ctx.shadowColor = '#ff0000';
        ctx.shadowBlur = 18;

        // Left Taillight
        ctx.fillRect(carX - 88, carY + 12, 28, 16);
        // Right Taillight
        ctx.fillRect(carX + 60, carY + 12, 28, 16);
        ctx.shadowBlur = 0;

        // Mercedes Chrome Star Badge (Rear Center)
        ctx.beginPath();
        ctx.arc(carX, carY + 18, 9, 0, Math.PI * 2);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Three-pointed star icon
        for (let a = 0; a < 3; a++) {
          const angle = (a * 2 * Math.PI) / 3 - Math.PI / 2;
          ctx.beginPath();
          ctx.moveTo(carX, carY + 18);
          ctx.lineTo(carX + Math.cos(angle) * 8, carY + 18 + Math.sin(angle) * 8);
          ctx.stroke();
        }

        // License Plate: "199 ADT 18" with KZ Flag
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(carX - 32, carY + 28, 64, 15);
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1;
        ctx.strokeRect(carX - 32, carY + 28, 64, 15);

        ctx.fillStyle = '#0284c7'; // KZ blue strip
        ctx.fillRect(carX - 32, carY + 28, 10, 15);

        ctx.fillStyle = '#000000';
        ctx.font = 'bold 8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('199 ADT 18', carX + 6, carY + 39);

        // "KOMPRESSOR / C200" Badging
        ctx.fillStyle = '#94a3b8';
        ctx.font = '6px monospace';
        ctx.fillText('C200 KOMPRESSOR', carX, carY + 8);

        // Exhaust Tailpipe position (Bottom Right)
        const exhaustX = carX + 75;
        const exhaustY = carY + 48;

        ctx.fillStyle = '#334155';
        ctx.fillRect(exhaustX - 8, exhaustY - 3, 16, 8);

        // Spawn real-time fire and smoke particles from exhaust & tire
        if (isPlaying) {
          // Exhaust Nitro Fire Burst
          for (let f = 0; f < 3; f++) {
            particles.push({
              x: exhaustX + (Math.random() - 0.5) * 4,
              y: exhaustY + (Math.random() - 0.5) * 4,
              vx: (Math.random() * 5 + 3), // shoot to the right
              vy: (Math.random() - 0.5) * 2.5,
              life: 1,
              maxLife: Math.random() * 20 + 15,
              size: Math.random() * 10 + 6,
              color: Math.random() > 0.4 ? '#00e5ff' : (Math.random() > 0.3 ? '#f97316' : '#ef4444'),
              type: 'fire'
            });
          }

          // Tire Burnout Smoke
          const wheelX = carX - 70;
          const wheelY = roadY - 5;
          for (let s = 0; s < 2; s++) {
            particles.push({
              x: wheelX + (Math.random() - 0.5) * 15,
              y: wheelY + (Math.random() - 0.5) * 6,
              vx: -(Math.random() * 2 + 1),
              vy: -(Math.random() * 1.5 + 0.5),
              life: 1,
              maxLife: Math.random() * 35 + 25,
              size: Math.random() * 14 + 10,
              color: 'rgba(220, 220, 220, ',
              type: 'smoke'
            });
          }
        }
      } else {
        // --- SHOT 3 & 4: MERCEDES FRONT GRILLE & AMBER HEADLIGHT FLARE ---
        const carX = cx;
        const carY = roadY - 70;

        // Front Grille Chrome Slats
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(carX - 50, carY - 10, 100, 48);

        for (let s = 0; s < 4; s++) {
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(carX - 46, carY - 6 + s * 11, 92, 2.5);
        }

        // Center Mercedes Large Chrome Star
        ctx.beginPath();
        ctx.arc(carX, carY + 12, 18, 0, Math.PI * 2);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.shadowColor = '#ffffff';
        ctx.shadowBlur = 10;
        ctx.stroke();

        for (let a = 0; a < 3; a++) {
          const angle = (a * 2 * Math.PI) / 3 - Math.PI / 2;
          ctx.beginPath();
          ctx.moveTo(carX, carY + 12);
          ctx.lineTo(carX + Math.cos(angle) * 16, carY + 12 + Math.sin(angle) * 16);
          ctx.stroke();
        }
        ctx.shadowBlur = 0;

        // Front Headlights with Amber Sequential Blinkers
        // Left Headlight
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 25;
        ctx.beginPath();
        ctx.ellipse(carX - 85, carY + 5, 22, 14, -0.2, 0, Math.PI * 2);
        ctx.fill();

        // Amber Eye Turn Signal
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.ellipse(carX - 96, carY + 2, 8, 10, -0.3, 0, Math.PI * 2);
        ctx.fill();

        // Right Headlight
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(carX + 85, carY + 5, 22, 14, 0.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.ellipse(carX + 96, carY + 2, 8, 10, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Front License Plate
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(carX - 30, carY + 44, 60, 14);
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(carX - 30, carY + 44, 9, 14);
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('199 ADT 18', carX + 5, carY + 54);
      }

      // 3. Render Simulated Fire, Sparks & Smoke Particles
      for (let p = particles.length - 1; p >= 0; p--) {
        const pt = particles[p];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life -= 1 / pt.maxLife;

        if (pt.life <= 0) {
          particles.splice(p, 1);
          continue;
        }

        if (pt.type === 'fire') {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size * pt.life, 0, Math.PI * 2);
          ctx.fillStyle = pt.color;
          ctx.shadowColor = pt.color;
          ctx.shadowBlur = 15;
          ctx.fill();
          ctx.shadowBlur = 0;
        } else if (pt.type === 'smoke') {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size * (2 - pt.life), 0, Math.PI * 2);
          ctx.fillStyle = `${pt.color}${pt.life * 0.35})`;
          ctx.fill();
        }
      }

      ctx.restore();

      // 4. Cinematic Letterbox Bars (2.39:1 Anamorphic Film Ratio)
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, 18);
      ctx.fillRect(0, height - 18, width, 18);

      // HUD Camera Information Overlay
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'left';
      ctx.fillText('REC [4K DCI • 60 FPS • S-LOG3]', 16, 32);
      ctx.fillText(`SCENE: ${shots[shotIndex].name}`, 16, 45);

      ctx.textAlign = 'right';
      ctx.fillText(`00:${Math.floor(currentSec).toString().padStart(2, '0')} / 00:12`, width - 16, 32);
      ctx.fillText('MERCEDES-BENZ C200 // V4.8', width - 16, 45);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [isPlaying, currentSec]);

  return (
    <div
      onClick={() => onSelectProject && onSelectProject(MERCEDES_AUTOMOTIVE_PROJECT)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelectProject && onSelectProject(MERCEDES_AUTOMOTIVE_PROJECT)}
      className="group relative bg-[#161413] border border-white/10 hover:border-[#C00000]/60 overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between"
    >
      {/* Media Video Stage Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-black border-b border-white/10">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Cinematic Film Grain & Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0A] via-transparent to-black/30 pointer-events-none" />

        {/* Top Floating Badge Bar */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
          <span className="font-impact text-2xl sm:text-3xl text-white italic drop-shadow-md">
            04
          </span>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-[#C00000] font-mono-code text-[9px] uppercase tracking-widest text-white font-bold flex items-center gap-1.5 shadow-[0_0_12px_rgba(192,0,0,0.6)]">
              <Flame className="w-3 h-3 fill-white" />
              VFX FIRE & EDIT
            </span>
            <span className="px-3 py-1 bg-black/75 backdrop-blur-md border border-white/15 font-mono-code text-[10px] uppercase tracking-widest text-white font-bold">
              Video Editing
            </span>
          </div>
        </div>

        {/* Video Player Quick Overlay Controls */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono-code text-[10px] text-white/80 bg-black/75 backdrop-blur-md px-3 py-1.5 border border-white/15">
          <div className="flex items-center gap-2.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsPlaying(!isPlaying);
              }}
              className="p-0.5 hover:text-[#C00000] transition-colors"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsMuted(!isMuted);
              }}
              className="p-0.5 hover:text-[#C00000] transition-colors"
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5 text-white/50" /> : <Volume2 className="w-3.5 h-3.5 text-[#C00000]" />}
            </button>
            <span className="text-[9px] text-white/60">
              00:{Math.floor(currentSec).toString().padStart(2, '0')} / 00:12
            </span>
          </div>

          <div className="flex items-center gap-2 text-[#C00000] font-bold text-[9px] uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C00000] animate-ping" />
            CLICK TO VIEW PROJECT →
          </div>
        </div>
      </div>

      {/* Card Meta Content */}
      <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 text-left">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono-code text-[#C00000] uppercase tracking-widest font-bold flex items-center gap-1.5">
              <Gauge className="w-3 h-3 text-[#C00000]" />
              03/12/2026 – 11/12/2026 &bull; {MERCEDES_AUTOMOTIVE_PROJECT.role}
            </span>
            <span className="text-[10px] font-mono-code text-white/40 uppercase">
              LAUNCH CAMPAIGN
            </span>
          </div>

          <h3 className="font-display font-black text-2xl sm:text-3xl text-white group-hover:text-[#C00000] transition-colors uppercase tracking-tight mb-3">
            {MERCEDES_AUTOMOTIVE_PROJECT.title}
          </h3>

          {/* Requested description */}
          <p className="text-white/80 text-xs sm:text-sm leading-relaxed mb-6 font-normal border-l-2 border-[#C00000] pl-3 py-0.5 bg-[#C00000]/5">
            {MERCEDES_AUTOMOTIVE_PROJECT.shortDescription}
          </p>
        </div>

        {/* Tools & CTA Footer */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {MERCEDES_AUTOMOTIVE_PROJECT.tools.map((t, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 bg-white/5 border border-white/10 text-white/70 text-[10px] font-mono-code uppercase"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-mono-code text-white/70 group-hover:text-[#C00000] transition-colors self-end sm:self-center font-bold">
            <span className="uppercase tracking-wider">VIEW DETAILS</span>
            <Eye className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
}
