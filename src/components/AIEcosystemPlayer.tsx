import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, Shield, Activity, Cpu, Wifi, Database, Radio, Sparkles, RefreshCw } from 'lucide-react';

interface AIEcosystemPlayerProps {
  onOpenShowreel?: () => void;
}

export default function AIEcosystemPlayer({ onOpenShowreel }: AIEcosystemPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'nodes' | 'telemetry'>('overview');
  const [activeStation, setActiveStation] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const duration = 20; // 20-second simulated loop

  // Playback timer loop
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) return 0;
          return Number((prev + 0.1).toFixed(1));
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Real-time Canvas Renderer reproducing the Futuristic Holographic AI Ecosystem
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 450);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // 6 Connected ecosystem stations around central hub
    const stations = [
      { angle: 0, title: 'AI SECURITY CORE', icon: 'shield', color: '#00e5ff', value: 'ACTIVE [99.9%]' },
      { angle: Math.PI / 3, title: 'DATA METRICS', icon: 'analytics', color: '#00b0ff', value: '4.8 TB/s' },
      { angle: (2 * Math.PI) / 3, title: 'SMART INFRASTRUCTURE', icon: 'infra', color: '#2979ff', value: '1,240 NODES' },
      { angle: Math.PI, title: 'NEURAL CLOUD DB', icon: 'db', color: '#00e5ff', value: 'SYNCHRONIZED' },
      { angle: (4 * Math.PI) / 3, title: 'WIRELESS MESH', icon: 'wifi', color: '#00b0ff', value: 'LOW LATENCY' },
      { angle: (5 * Math.PI) / 3, title: 'PREDICTIVE ANALYTICS', icon: 'analytics', color: '#3d5afe', value: 'ACCURACY: 98.4%' },
    ];

    let t = 0;

    const render = () => {
      if (isPlaying) {
        t += 0.016;
      }
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2 + 10;
      const baseRadius = Math.min(width, height) * 0.36;

      // 1. Isometric Dark Stage Base with Grid
      const perspectiveScaleY = 0.52; // isometric tilt

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, perspectiveScaleY);

      // Floor Radial Lighting
      const floorGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, baseRadius * 1.5);
      floorGrad.addColorStop(0, 'rgba(0, 229, 255, 0.25)');
      floorGrad.addColorStop(0.4, 'rgba(0, 100, 200, 0.08)');
      floorGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 1.45, 0, Math.PI * 2);
      ctx.fillStyle = floorGrad;
      ctx.fill();

      // Floor Concentric Circuit Rings
      for (let r = 1; r <= 4; r++) {
        ctx.beginPath();
        ctx.arc(0, 0, baseRadius * (r * 0.25), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 229, 255, ${0.15 + (r === 2 ? 0.2 : 0)})`;
        ctx.lineWidth = r === 2 ? 2 : 1;
        ctx.stroke();
      }

      // Radiating Circuit Bus Lines to Stations
      for (let i = 0; i < stations.length; i++) {
        const st = stations[i];
        const sx = Math.cos(st.angle) * baseRadius;
        const sy = Math.sin(st.angle) * baseRadius;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.4)';
        ctx.lineWidth = 2;
        ctx.shadowColor = '#00e5ff';
        ctx.shadowBlur = 8;
        ctx.stroke();

        // Traveling energy packet along circuit bus
        const packetProgress = (t * 0.6 + i * 0.25) % 1;
        const px = sx * packetProgress;
        const py = sy * packetProgress;

        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#00e5ff';
        ctx.shadowBlur = 12;
        ctx.fill();

        // Station Platform Ring on floor
        ctx.beginPath();
        ctx.arc(sx, sy, 22, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 229, 255, 0.15)';
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.8)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fill();
      }

      ctx.restore(); // back to normal flat 2D coordinate space

      // 2. Render Holographic Displays & Stations above floor
      for (let i = 0; i < stations.length; i++) {
        const st = stations[i];
        const sx = cx + Math.cos(st.angle) * baseRadius;
        const sy = cy + Math.sin(st.angle) * baseRadius * perspectiveScaleY - 45; // float 45px up

        // Vertical holographic light beam from floor to station
        const floorY = cy + Math.sin(st.angle) * baseRadius * perspectiveScaleY;
        ctx.beginPath();
        ctx.moveTo(sx, floorY);
        ctx.lineTo(sx, sy + 25);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Station Screen Card Box
        const cardW = 68;
        const cardH = 46;
        const cardX = sx - cardW / 2;
        const cardY = sy - cardH / 2;

        ctx.save();
        ctx.fillStyle = 'rgba(6, 18, 38, 0.85)';
        ctx.strokeStyle = activeStation === i ? '#ffffff' : 'rgba(0, 229, 255, 0.7)';
        ctx.lineWidth = activeStation === i ? 2 : 1.2;
        ctx.shadowColor = '#00e5ff';
        ctx.shadowBlur = 12;

        // Card frame
        ctx.fillRect(cardX, cardY, cardW, cardH);
        ctx.strokeRect(cardX, cardY, cardW, cardH);

        // Holographic simulated UI graphics inside card
        if (i === 0) {
          // Shield symbol
          ctx.beginPath();
          ctx.moveTo(sx, cardY + 10);
          ctx.lineTo(sx + 10, cardY + 16);
          ctx.lineTo(sx + 7, cardY + 30);
          ctx.lineTo(sx, cardY + 36);
          ctx.lineTo(sx - 7, cardY + 30);
          ctx.lineTo(sx - 10, cardY + 16);
          ctx.closePath();
          ctx.strokeStyle = '#00e5ff';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.fillStyle = 'rgba(0, 229, 255, 0.3)';
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 9px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('AI', sx, cardY + 26);
        } else if (i === 1 || i === 5) {
          // Bar Chart Simulation
          const barW = 6;
          for (let b = 0; b < 4; b++) {
            const barH = 8 + Math.sin(t * 2 + b + i) * 6 + 6;
            ctx.fillStyle = b === 3 ? '#00e5ff' : 'rgba(0, 229, 255, 0.6)';
            ctx.fillRect(cardX + 12 + b * 11, cardY + cardH - 10 - barH, barW, barH);
          }
        } else if (i === 4) {
          // Wi-Fi Waves
          for (let w = 1; w <= 3; w++) {
            ctx.beginPath();
            ctx.arc(sx, cardY + 34, w * 7, Math.PI * 1.25, Math.PI * 1.75);
            ctx.strokeStyle = '#00e5ff';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(sx, cardY + 34, 2, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        } else {
          // Neural Matrix / Server Nodes
          for (let row = 0; row < 3; row++) {
            ctx.fillStyle = 'rgba(0, 229, 255, 0.25)';
            ctx.fillRect(cardX + 10, cardY + 10 + row * 9, cardW - 20, 6);
            ctx.fillStyle = '#00e5ff';
            ctx.fillRect(cardX + 12 + ((t * 20 + row * 8) % (cardW - 30)), cardY + 11 + row * 9, 5, 4);
          }
        }

        ctx.restore();

        // Small station label under card
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = 'bold 8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(st.title, sx, cardY + cardH + 12);
      }

      // 3. Central AI Core Sphere with Holographic Orbital Rings
      const coreY = cy - 25;
      const coreRadius = 28 + Math.sin(t * 3) * 2;

      // Outer radial bloom
      const hubGlow = ctx.createRadialGradient(cx, coreY, 5, cx, coreY, coreRadius * 2.8);
      hubGlow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      hubGlow.addColorStop(0.2, 'rgba(0, 229, 255, 0.85)');
      hubGlow.addColorStop(0.6, 'rgba(0, 100, 255, 0.35)');
      hubGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.beginPath();
      ctx.arc(cx, coreY, coreRadius * 2.8, 0, Math.PI * 2);
      ctx.fillStyle = hubGlow;
      ctx.fill();

      // Rotating Holographic Core Orbital Rings
      for (let r = 0; r < 3; r++) {
        const ringAngle = t * (r % 2 === 0 ? 1.2 : -1.5) + (r * Math.PI) / 3;
        ctx.save();
        ctx.translate(cx, coreY);
        ctx.rotate(ringAngle);

        ctx.beginPath();
        ctx.ellipse(0, 0, coreRadius * 1.5, coreRadius * 0.6, 0, 0, Math.PI * 2);
        ctx.strokeStyle = r === 0 ? '#ffffff' : 'rgba(0, 229, 255, 0.8)';
        ctx.lineWidth = 1.5;
        ctx.shadowColor = '#00e5ff';
        ctx.shadowBlur = 10;
        ctx.stroke();

        // Orbiting electron node
        const orbX = Math.cos(t * 2 + r) * (coreRadius * 1.5);
        const orbY = Math.sin(t * 2 + r) * (coreRadius * 0.6);
        ctx.beginPath();
        ctx.arc(orbX, orbY, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        ctx.restore();
      }

      // Solid Core Sphere
      ctx.beginPath();
      ctx.arc(cx, coreY, coreRadius * 0.7, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#00e5ff';
      ctx.shadowBlur = 20;
      ctx.fill();

      // Live HUD Telemetry Overlay on Canvas
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.font = '10px monospace';
      ctx.textAlign = 'left';
      ctx.fillText('AI_CORE_HUB // ONLINE', 16, 24);
      ctx.fillText('NODES_SYNCED: 6/6', 16, 38);

      ctx.textAlign = 'right';
      ctx.fillText(`TIME: 00:${Math.floor(currentTime).toString().padStart(2, '0')} / 00:20`, width - 16, 24);
      ctx.fillText('FPS: 60 • 4K DCI', width - 16, 38);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [isPlaying, currentTime, activeStation]);

  return (
    <div className="w-full max-w-4xl bg-[#120f14] border border-white/15 overflow-hidden transition-all duration-300 hover:border-[#C00000]/60 shadow-[0_0_50px_rgba(0,0,0,0.8)] my-8">
      
      {/* 1. Header Control Bar */}
      <div className="flex flex-wrap items-center justify-between px-4 sm:px-6 py-3.5 bg-[#18141a] border-b border-white/10 text-left">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[#00e5ff] shadow-[0_0_10px_#00e5ff] animate-pulse" />
          <div>
            <span className="font-mono-code text-[11px] font-bold tracking-[0.2em] uppercase text-white block">
              // FUTURISTIC AI ECOSYSTEM VISUALIZATION
            </span>
            <span className="text-[10px] text-white/50 font-mono-code block">
              Interconnected Digital Systems • Central AI Hub • Smart Transformation
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-2 sm:mt-0">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-2.5 py-1 text-[10px] font-mono-code font-bold uppercase transition-all ${
              activeTab === 'overview'
                ? 'bg-[#C00000] text-white'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('nodes')}
            className={`px-2.5 py-1 text-[10px] font-mono-code font-bold uppercase transition-all ${
              activeTab === 'nodes'
                ? 'bg-[#C00000] text-white'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            System Nodes
          </button>
          <button
            onClick={() => setActiveTab('telemetry')}
            className={`px-2.5 py-1 text-[10px] font-mono-code font-bold uppercase transition-all ${
              activeTab === 'telemetry'
                ? 'bg-[#C00000] text-white'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            Telemetry
          </button>
        </div>
      </div>

      {/* 2. Interactive Video Canvas Player Stage */}
      <div className="relative aspect-[16/9] sm:aspect-[21/9] bg-[#07050a] overflow-hidden border-b border-white/10 group">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Scanlines & Hologram Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,229,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120f14]/90 via-transparent to-transparent pointer-events-none" />

        {/* Video Player Overlay Controls */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {!isPlaying && (
            <button
              onClick={() => setIsPlaying(true)}
              className="pointer-events-auto w-16 h-16 rounded-full bg-[#C00000] hover:bg-red-500 text-white flex items-center justify-center shadow-[0_0_35px_rgba(192,0,0,0.9)] hover:scale-110 transition-all duration-300"
              aria-label="Play AI Ecosystem Video"
            >
              <Play className="w-7 h-7 fill-white translate-x-0.5" />
            </button>
          )}
        </div>

        {/* Bottom Interactive Playback Strip */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-4 font-mono-code text-[11px] text-white/80 bg-black/75 backdrop-blur-md px-3.5 py-2 border border-white/15">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1 hover:text-[#00e5ff] transition-colors"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-1 hover:text-[#00e5ff] transition-colors"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-white/50" /> : <Volume2 className="w-4 h-4 text-[#00e5ff]" />}
            </button>

            <span className="text-[10px] text-white/60 tracking-wider">
              00:{Math.floor(currentTime).toString().padStart(2, '0')} / 00:20
            </span>
          </div>

          {/* Scrubbable Progress Line */}
          <div className="flex-1 mx-4 h-1.5 bg-white/10 rounded-full overflow-hidden relative cursor-pointer">
            <div
              className="h-full bg-gradient-to-r from-[#C00000] via-[#00e5ff] to-[#ffffff] transition-all duration-100"
              style={{ width: `${(currentTime / duration) * 100}%` }}
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-[9px] text-[#00e5ff] font-bold tracking-widest uppercase bg-[#00e5ff]/10 px-2 py-0.5 border border-[#00e5ff]/30">
              HD LIVE STREAM
            </span>
            {onOpenShowreel && (
              <button
                onClick={onOpenShowreel}
                className="p-1 hover:text-[#C00000] transition-colors"
                title="Launch Master Reel"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3. Comprehensive Explanation & Ecosystem Context Block */}
      <div className="p-5 sm:p-6 text-left">
        {activeTab === 'overview' && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-[#00e5ff]" />
              <h3 className="font-display font-black text-sm uppercase tracking-wider text-white">
                EXECUTIVE SUMMARY & SYSTEM ARCHITECTURE
              </h3>
            </div>

            {/* Exact requested text highlighted clearly */}
            <p className="text-white/85 text-sm sm:text-base leading-relaxed font-sans border-l-2 border-[#00e5ff] pl-3.5 py-1 mb-5 bg-[#00e5ff]/5">
              A futuristic AI ecosystem visual showcasing interconnected technology, data, and digital systems. Glowing network lines, intelligent interfaces, and a central AI hub create a premium visualization of digital transformation and smart connectivity.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/10">
              <div className="p-3 bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 text-[#00e5ff] text-xs font-bold font-mono-code mb-1">
                  <Cpu className="w-3.5 h-3.5" /> CENTRAL AI HUB
                </div>
                <p className="text-[11px] text-white/60 font-sans">
                  Unified neural orchestration processing high-frequency data streams in real time.
                </p>
              </div>

              <div className="p-3 bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 text-[#00e5ff] text-xs font-bold font-mono-code mb-1">
                  <Radio className="w-3.5 h-3.5" /> SMART CONNECTIVITY
                </div>
                <p className="text-[11px] text-white/60 font-sans">
                  Low-latency optical network connecting enterprise databases, cloud endpoints, and dashboards.
                </p>
              </div>

              <div className="p-3 bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 text-[#00e5ff] text-xs font-bold font-mono-code mb-1">
                  <Shield className="w-3.5 h-3.5" /> DIGITAL TRANSFORMATION
                </div>
                <p className="text-[11px] text-white/60 font-sans">
                  Zero-trust security models with autonomous anomaly detection across all interface nodes.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'nodes' && (
          <div className="space-y-3">
            <h3 className="font-display font-black text-sm uppercase tracking-wider text-white mb-2">
              INTERCONNECTED ECOSYSTEM STATIONS
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { title: 'AI Security Shield', desc: 'Autonomous threat neutralizer & access firewall', tag: 'SHIELD_01', icon: Shield },
                { title: 'Telemetry & Analytics', desc: 'Real-time throughput & performance visualizers', tag: 'METRICS_02', icon: Activity },
                { title: 'Smart Infrastructure', desc: 'IoT grid controller & predictive hardware sync', tag: 'INFRA_03', icon: Cpu },
                { title: 'Neural Cloud DB', desc: 'Distributed low-latency clustered storage', tag: 'STORAGE_04', icon: Database },
                { title: 'Wireless Mesh Hub', desc: 'Multi-band millimeter wave communication', tag: 'MESH_05', icon: Wifi },
                { title: 'Executive Interface', desc: 'Holoscreen dashboards for decision makers', tag: 'HUD_06', icon: Radio },
              ].map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveStation(idx)}
                  className={`p-3 border transition-all cursor-pointer ${
                    activeStation === idx
                      ? 'border-[#00e5ff] bg-[#00e5ff]/10 shadow-[0_0_15px_rgba(0,229,255,0.2)]'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <item.icon className="w-4 h-4 text-[#00e5ff]" />
                    <span className="font-mono-code text-[9px] text-[#00e5ff]">{item.tag}</span>
                  </div>
                  <h4 className="text-xs font-bold text-white uppercase mb-0.5">{item.title}</h4>
                  <p className="text-[10px] text-white/50">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'telemetry' && (
          <div className="font-mono-code text-[11px] space-y-2 bg-black/40 p-4 border border-white/10">
            <div className="flex justify-between border-b border-white/10 pb-1.5 text-white/60">
              <span>SYSTEM DIAGNOSTIC</span>
              <span className="text-[#00e5ff]">AI_ENGINE_v4.2 // NOMINAL</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2 text-left">
              <div>
                <span className="text-[9px] text-white/40 block">BANDWIDTH</span>
                <span className="text-white font-bold">4.82 TB/SEC</span>
              </div>
              <div>
                <span className="text-[9px] text-white/40 block">LATENCY</span>
                <span className="text-[#00e5ff] font-bold">0.42 MS</span>
              </div>
              <div>
                <span className="text-[9px] text-white/40 block">DATA INTEGRITY</span>
                <span className="text-white font-bold">99.998%</span>
              </div>
              <div>
                <span className="text-[9px] text-white/40 block">ACTIVE CORES</span>
                <span className="text-[#C00000] font-bold">128 // 128</span>
              </div>
            </div>
            <div className="text-[10px] text-white/40 pt-2 border-t border-white/10 flex items-center gap-2">
              <RefreshCw className="w-3 h-3 text-[#00e5ff] animate-spin" />
              <span>Real-time neural pipeline active across distributed edge compute clusters.</span>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
