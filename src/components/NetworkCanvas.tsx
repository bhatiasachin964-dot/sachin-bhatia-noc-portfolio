import React, { useEffect, useRef } from 'react';

export const NetworkCanvas: React.FC<{ isLight: boolean }> = ({ isLight }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isLightRef = useRef<boolean>(isLight);

  useEffect(() => {
    isLightRef.current = isLight;
  }, [isLight]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    interface NetNode {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      isHub: boolean;
    }

    interface Packet {
      fromIdx: number;
      toIdx: number;
      t: number;
      speed: number;
      emerald: boolean;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: NetNode[] = [];
    let packets: Packet[] = [];
    let rafId = 0;

    const mouse = { x: -9999, y: -9999, active: false };

    const initTopology = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(54, Math.max(24, Math.floor((width * height) / 26000)));
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        radius: idx % 7 === 0 ? 3.1 : 1.9,
        isHub: idx % 7 === 0,
      }));
      packets = [];
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    initTopology();
    window.addEventListener('resize', initTopology);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    const maxDist = 165;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const light = isLightRef.current;

      // Update drifting nodes & subtle cursor attraction/repulsion
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;

          if (mouse.active) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 26000 && distSq > 400) {
              const dist = Math.sqrt(distSq);
              const force = dist < 85 ? -0.024 : 0.012;
              n.x += (dx / dist) * force * 8;
              n.y += (dy / dist) * force * 8;
            }
          }
        }
      }

      // Draw dynamic connection edges and spawn telemetry packets
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (light ? 0.24 : 0.22);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = light
              ? `rgba(2, 132, 199, ${alpha.toFixed(3)})`
              : `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = a.isHub || b.isHub ? 1.15 : 0.75;
            ctx.stroke();

            if (!prefersReduced && packets.length < 18 && Math.random() < 0.0022) {
              packets.push({
                fromIdx: i,
                toIdx: j,
                t: 0,
                speed: 0.014 + Math.random() * 0.018,
                emerald: Math.random() > 0.55,
              });
            }
          }
        }
      }

      // Draw traveling cyan/emerald data packets along edges
      for (let k = packets.length - 1; k >= 0; k--) {
        const p = packets[k];
        p.t += p.speed;
        const a = nodes[p.fromIdx];
        const b = nodes[p.toIdx];
        if (!a || !b || p.t >= 1) {
          packets.splice(k, 1);
          continue;
        }
        const px = a.x + (b.x - a.x) * p.t;
        const py = a.y + (b.y - a.y) * p.t;
        const color = p.emerald
          ? light
            ? 'rgba(5, 150, 105, 0.85)'
            : 'rgba(16, 185, 129, 0.95)'
          : light
          ? 'rgba(2, 132, 199, 0.85)'
          : 'rgba(56, 189, 248, 0.95)';

        ctx.beginPath();
        ctx.arc(px, py, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isHub
          ? light
            ? 'rgba(5, 150, 105, 0.55)'
            : 'rgba(16, 185, 129, 0.75)'
          : light
          ? 'rgba(2, 132, 199, 0.45)'
          : 'rgba(56, 189, 248, 0.65)';
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', initTopology);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-75"
    />
  );
};
