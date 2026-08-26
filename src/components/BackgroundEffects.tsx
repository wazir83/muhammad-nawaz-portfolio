import { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  z: number; // 3D depth layer: 0.2 (deep background) to 1.2 (foreground)
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  radius: number;
  baseRadius: number;
  color: string;
  glowColor: string;
  coreColor: string;
  pulsePhase: number;
  pulseSpeed: number;
  layer: 'foreground' | 'network' | 'background';
  maxConnections: number;
  activity: number; // 0 to 1 based on mouse proximity & energy
}

interface SynapsePulse {
  fromNode: number;
  toNode: number;
  progress: number;
  speed: number;
  length: number;
  color: string;
  glowColor: string;
}

export default function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId: number;
    let isTabVisible = true;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Mouse tracking & gravitational physics
    const mouse = {
      x: -2000,
      y: -2000,
      targetX: -2000,
      targetY: -2000,
      prevX: -2000,
      prevY: -2000,
      parallaxX: 0,
      parallaxY: 0,
      speed: 0,
      active: false,
      radius: 220,
    };

    // STRICT PALETTE: Cyber-Obsidian + Deep Violet + Crimson Red + Scarlet Highlights
    const nodePalette = [
      // 1. Signature Brand Crimson
      {
        fill: 'rgba(192, 0, 0, ',
        glow: 'rgba(229, 9, 20, 0.75)',
        core: '#ff6b6b',
      },
      // 2. High-Energy Vivid Crimson / Scarlet
      {
        fill: 'rgba(229, 9, 20, ',
        glow: 'rgba(255, 45, 45, 0.85)',
        core: '#ffffff',
      },
      // 3. Deep Crimson / Wine
      {
        fill: 'rgba(145, 0, 0, ',
        glow: 'rgba(192, 0, 0, 0.65)',
        core: '#ff8888',
      },
      // 4. Subtle Violet-Tinted Crimson
      {
        fill: 'rgba(168, 15, 60, ',
        glow: 'rgba(192, 0, 80, 0.6)',
        core: '#ffa8c5',
      },
    ];

    let nodes: Node[] = [];
    let pulses: SynapsePulse[] = [];

    const initNodes = () => {
      nodes = [];
      pulses = [];

      const area = width * height;
      // Calculated density for crisp neural cluster appearance across all screen sizes
      const baseCount = Math.floor(area / 14000);
      const totalNodes = Math.max(38, Math.min(baseCount, 85));

      for (let i = 0; i < totalNodes; i++) {
        const rand = Math.random();
        let layer: 'foreground' | 'network' | 'background';
        let baseRadius: number;
        let speedMult: number;
        let z: number;

        if (i < 6 || rand < 0.15) {
          // Foreground hero nodes (stronger glow, closer parallax)
          layer = 'foreground';
          baseRadius = Math.random() * 5 + 7; // 7px - 12px
          speedMult = prefersReducedMotion ? 0.05 : 0.22;
          z = 1.0 + Math.random() * 0.25;
        } else if (rand < 0.65) {
          // Mid-level network nodes
          layer = 'network';
          baseRadius = Math.random() * 2.5 + 3.0; // 3.0px - 5.5px
          speedMult = prefersReducedMotion ? 0.08 : 0.38;
          z = 0.65 + Math.random() * 0.3;
        } else {
          // Background ambient micro-nodes
          layer = 'background';
          baseRadius = Math.random() * 1.5 + 1.2; // 1.2px - 2.7px
          speedMult = prefersReducedMotion ? 0.1 : 0.48;
          z = 0.25 + Math.random() * 0.3;
        }

        const vx = (Math.random() - 0.5) * speedMult;
        const vy = (Math.random() - 0.5) * speedMult;
        const theme = nodePalette[Math.floor(Math.random() * nodePalette.length)];

        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          originX: Math.random() * width,
          originY: Math.random() * height,
          vx,
          vy,
          baseVx: vx,
          baseVy: vy,
          radius: baseRadius,
          baseRadius,
          color: theme.fill,
          glowColor: theme.glow,
          coreColor: theme.core,
          pulsePhase: Math.random() * Math.PI * 2,
          pulseSpeed: Math.random() * 0.02 + 0.008,
          layer,
          maxConnections: layer === 'foreground' ? 8 : layer === 'network' ? 5 : 3,
          activity: 0,
        });
      }
    };

    const handleResize = () => {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      initNodes();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;

      // Parallax offset calculation relative to viewport center
      const centerX = width / 2;
      const centerY = height / 2;
      mouse.parallaxX = (e.clientX - centerX) / centerX;
      mouse.parallaxY = (e.clientY - centerY) / centerY;

      if (mouse.prevX !== -2000) {
        const dx = e.clientX - mouse.prevX;
        const dy = e.clientY - mouse.prevY;
        mouse.speed = Math.min(Math.sqrt(dx * dx + dy * dy), 45);
      }
      mouse.prevX = e.clientX;
      mouse.prevY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = -2000;
      mouse.targetY = -2000;
      mouse.speed = 0;
      mouse.parallaxX = 0;
      mouse.parallaxY = 0;
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const maxConnectDistance = Math.min(width, height) > 768 ? 185 : 130;

    // Trigger occasional synapse pulses along valid connections
    const triggerRandomPulse = () => {
      if (nodes.length < 2 || pulses.length > 7) return;
      const fromIdx = Math.floor(Math.random() * nodes.length);
      const nodeA = nodes[fromIdx];

      for (let j = 0; j < nodes.length; j++) {
        if (fromIdx === j) continue;
        const nodeB = nodes[j];
        const dist = Math.hypot(nodeA.x - nodeB.x, nodeA.y - nodeB.y);
        if (dist < maxConnectDistance && dist > 35) {
          pulses.push({
            fromNode: fromIdx,
            toNode: j,
            progress: 0,
            speed: Math.random() * 0.018 + 0.012,
            length: Math.random() * 0.35 + 0.2,
            color: nodeA.color,
            glowColor: nodeA.glowColor,
          });
          break;
        }
      }
    };

    let lastPulseTime = 0;

    // Render loop
    const render = (timestamp: number) => {
      if (!isTabVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Periodically trigger subtle crimson pulses
      if (timestamp - lastPulseTime > 550) {
        triggerRandomPulse();
        lastPulseTime = timestamp;
      }

      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;
      mouse.speed *= 0.91; // decay speed

      // 1. Update Node Positions with 3D Depth & Mouse Gravitational Physics
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        // Smoothly restore base velocity
        node.vx += (node.baseVx - node.vx) * 0.035;
        node.vy += (node.baseVy - node.vy) * 0.035;

        // Apply 3D Parallax offset based on mouse position and layer depth z
        const parallaxOffsetX = mouse.parallaxX * (node.z * 18);
        const parallaxOffsetY = mouse.parallaxY * (node.z * 18);

        node.x += node.vx + parallaxOffsetX * 0.04;
        node.y += node.vy + parallaxOffsetY * 0.04;

        // Wrap around viewport edges smoothly with padding
        const pad = node.radius * 2 + 50;
        if (node.x < -pad) node.x = width + pad;
        if (node.x > width + pad) node.x = -pad;
        if (node.y < -pad) node.y = height + pad;
        if (node.y > height + pad) node.y = -pad;

        // Organic sine-wave breathing pulse
        node.pulsePhase += node.pulseSpeed;
        const pulse = Math.sin(node.pulsePhase);

        // Interactive Mouse Physics: Fluid displacement & gravitational deflection
        let targetActivity = 0;
        if (mouse.active) {
          const dx = node.x - mouse.x;
          const dy = node.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius && dist > 0) {
            const normalizedDist = 1 - dist / mouse.radius;
            targetActivity = normalizedDist;

            // Fluid force scaled by depth layer (foreground reacts more intensely)
            const force = normalizedDist * (node.layer === 'foreground' ? 1.6 : 1.1);
            const angle = Math.atan2(dy, dx);
            node.vx += Math.cos(angle) * force * 0.4;
            node.vy += Math.sin(angle) * force * 0.4;
          }
        }

        // Smooth activity state interpolation
        node.activity += (targetActivity - node.activity) * 0.12;

        // Dynamic radius scaling when active/highlighted near cursor
        const activityBonus = node.activity * (node.layer === 'foreground' ? 3.2 : 1.6);
        node.radius =
          node.baseRadius + pulse * (node.layer === 'foreground' ? 1.8 : 0.8) + activityBonus;
      }

      // 3. Draw Dynamic Crimson Neural Connection Lines
      for (let i = 0; i < nodes.length; i++) {
        const nodeA = nodes[i];
        let connectionCount = 0;

        for (let j = i + 1; j < nodes.length; j++) {
          const nodeB = nodes[j];
          const dx = nodeA.x - nodeB.x;
          const dy = nodeA.y - nodeB.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxConnectDistance) {
            connectionCount++;
            if (connectionCount > nodeA.maxConnections) break;

            const normalizedDist = 1 - dist / maxConnectDistance;
            // Base elegant low-opacity for reading clarity
            let alpha = Math.pow(normalizedDist, 1.35) * 0.3;

            // Extra luminescence for foreground/active connections
            if (nodeA.layer === 'foreground' || nodeB.layer === 'foreground') {
              alpha = Math.min(0.55, alpha * 1.45);
            }

            // Interactive mouse lighting on lines
            const combinedActivity = Math.max(nodeA.activity, nodeB.activity);
            if (combinedActivity > 0.05) {
              alpha = Math.min(0.8, alpha + combinedActivity * 0.4);
            }

            ctx.save();
            // Dark Crimson -> Bright Crimson Gradient along connection
            const grad = ctx.createLinearGradient(nodeA.x, nodeA.y, nodeB.x, nodeB.y);
            grad.addColorStop(0, `${nodeA.color}${alpha})`);
            grad.addColorStop(0.5, `rgba(229, 9, 20, ${alpha * 1.15})`);
            grad.addColorStop(1, `${nodeB.color}${alpha * 0.85})`);

            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(nodeB.x, nodeB.y);
            ctx.strokeStyle = grad;
            ctx.lineWidth =
              (nodeA.layer === 'foreground' || nodeB.layer === 'foreground' ? 1.4 : 0.85) +
              combinedActivity * 0.8;

            ctx.shadowColor = 'rgba(229, 9, 20, 0.55)';
            ctx.shadowBlur = 5 + combinedActivity * 8;
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // 4. Draw Traveling Crimson Synapse Pulses
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pulse = pulses[p];
        const nodeA = nodes[pulse.fromNode];
        const nodeB = nodes[pulse.toNode];

        if (!nodeA || !nodeB) {
          pulses.splice(p, 1);
          continue;
        }

        pulse.progress += pulse.speed;
        if (pulse.progress > 1) {
          pulses.splice(p, 1);
          continue;
        }

        const startP = Math.max(0, pulse.progress - pulse.length);
        const endP = pulse.progress;

        const x1 = nodeA.x + (nodeB.x - nodeA.x) * startP;
        const y1 = nodeA.y + (nodeB.y - nodeA.y) * startP;
        const x2 = nodeA.x + (nodeB.x - nodeA.x) * endP;
        const y2 = nodeA.y + (nodeB.y - nodeA.y) * endP;

        ctx.save();
        const pulseGrad = ctx.createLinearGradient(x1, y1, x2, y2);
        pulseGrad.addColorStop(0, 'rgba(192, 0, 0, 0)');
        pulseGrad.addColorStop(0.6, 'rgba(229, 9, 20, 0.75)');
        pulseGrad.addColorStop(1, 'rgba(255, 255, 255, 0.95)');

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = pulseGrad;
        ctx.lineWidth = 2.4;
        ctx.shadowColor = '#E50914';
        ctx.shadowBlur = 12;
        ctx.stroke();

        // Glowing spark head
        ctx.beginPath();
        ctx.arc(x2, y2, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#C00000';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();
      }

      // 5. Draw Glowing Crimson Neural Nodes with Multilayer Bloom
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const pulse = (Math.sin(node.pulsePhase) + 1) / 2;

        ctx.save();

        if (node.layer === 'foreground') {
          // Large prominent foreground node with rich scarlet bloom
          const baseAlpha = 0.42 + pulse * 0.18 + node.activity * 0.3;

          // Outer ambient halo
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `${node.color}${0.08 + node.activity * 0.1})`;
          ctx.fill();

          // Main translucent sphere body
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
          ctx.fillStyle = `${node.color}${baseAlpha})`;
          ctx.shadowColor = node.glowColor;
          ctx.shadowBlur = 22 + node.activity * 16;
          ctx.fill();

          // Hot inner nucleus
          ctx.beginPath();
          ctx.arc(node.x, node.y, Math.max(2.0, node.radius * 0.32), 0, Math.PI * 2);
          ctx.fillStyle = node.coreColor;
          ctx.shadowColor = '#ffffff';
          ctx.shadowBlur = 10;
          ctx.fill();
        } else if (node.layer === 'network') {
          // Mid-level neural node
          const baseAlpha = 0.48 + pulse * 0.18 + node.activity * 0.28;

          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
          ctx.fillStyle = `${node.color}${baseAlpha})`;
          ctx.shadowColor = node.glowColor;
          ctx.shadowBlur = 14 + node.activity * 12;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(node.x, node.y, Math.max(1.4, node.radius * 0.35), 0, Math.PI * 2);
          ctx.fillStyle = node.coreColor;
          ctx.fill();
        } else {
          // Ambient background node
          const baseAlpha = 0.25 + pulse * 0.12 + node.activity * 0.2;

          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
          ctx.fillStyle = `${node.color}${baseAlpha})`;
          ctx.shadowColor = node.glowColor;
          ctx.shadowBlur = 6;
          ctx.fill();
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* 1. Cyber-Obsidian Near-Black Base (with subtle deep violet undertones) */}
      <div className="absolute inset-0 bg-[#09050d]" />

      {/* 2. Deep Violet Atmospheric Ambient Gradients */}
      <div className="absolute inset-0 opacity-45 bg-[radial-gradient(circle_at_15%_20%,#280838_0%,transparent_50%),radial-gradient(circle_at_85%_25%,#1c0836_0%,transparent_50%),radial-gradient(circle_at_50%_85%,#200424_0%,transparent_60%)]" />

      {/* 3. Soft Deep Violet & Crimson Nebulas for 3D Atmospheric Depth */}
      <div 
        className="absolute -top-[15%] -left-[10%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-br from-[#3b0764]/20 via-[#4a044e]/12 to-transparent blur-[140px] pointer-events-none animate-pulse-glow"
      />
      <div 
        className="absolute top-[30%] -right-[15%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-bl from-[#4c0519]/20 via-[#2e0854]/15 to-transparent blur-[140px] pointer-events-none"
      />
      <div 
        className="absolute -bottom-[15%] left-[20%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-t from-[#311042]/25 via-[#4c0519]/10 to-transparent blur-[150px] pointer-events-none"
      />

      {/* 4. Subtle Futuristic Coordinate Matrix Grid (Violet-Crimson accent, low opacity) */}
      <div 
        className="absolute inset-0 opacity-[0.028] pointer-events-none bg-[linear-gradient(to_right,#a855f7_1px,transparent_1px),linear-gradient(to_bottom,#a855f7_1px,transparent_1px)] bg-[size:72px_72px]"
      />

      {/* 5. Real-Time HTML5 Canvas Neural Network (Full Viewport, 60 FPS) */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-90" />

      {/* 6. Editorial High-End Film Grain Texture Overlay */}
      <div className="absolute inset-0 bg-grain opacity-[0.025] pointer-events-none" />

      {/* 7. Subtle Top/Bottom Vignette to ensure pristine content readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#09050d]/40 via-transparent to-[#09050d]/60 pointer-events-none" />
    </div>
  );
}
