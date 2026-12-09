import React, { useEffect, useRef } from 'react';

export interface TopologyNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: 'cyan' | 'emerald';
}

export interface DataPacket {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  color: string;
}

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

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999, active: false };
    const nodes: TopologyNode[] = [];
    const packets: DataPacket[] = [];

    const setupCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(58, Math.max(24, Math.floor((width * height) / 28000)));
      nodes.length = 0;
      for (let i = 0; i < targetCount; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          radius: Math.random() * 1.6 + 1.4,
          hue: i % 5 === 0 ? 'emerald' : 'cyan',
        });
      }
      packets.length = 0;
    };

    setupCanvas();

    const handleResize = () => setupCanvas();
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    const maxDist = 155;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Update nodes with gentle drift and subtle pointer interaction
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 18 && dist < 170) {
            // Subtle magnetic pull on mid-range, gentle repulsion very close
            const force = dist < 65 ? -0.028 : 0.008;
            n.x += (dx / dist) * force * 14;
            n.y += (dy / dist) * force * 14;
          }
        }
      }

      // Draw dynamic links & occasionally spawn traveling telemetry packets
      const lightMode = isLightRef.current;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (lightMode ? 0.24 : 0.22);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = lightMode
              ? `rgba(2, 132, 199, ${alpha.toFixed(3)})`
              : `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();

            if (packets.length < 18 && Math.random() < 0.0014) {
              packets.push({
                fromIdx: i,
                toIdx: j,
                progress: 0,
                speed: 0.014 + Math.random() * 0.015,
                color:
                  Math.random() > 0.35
                    ? lightMode
                      ? '#0284C7'
                      : '#38BDF8'
                    : lightMode
                    ? '#059669'
                    : '#10B981',
              });
            }
          }
        }
      }

      // Render pointer link hints
      if (mouse.active) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const dist = Math.hypot(mouse.x - n.x, mouse.y - n.y);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.32;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = lightMode
              ? `rgba(2, 132, 199, ${alpha.toFixed(3)})`
              : `rgba(14, 165, 233, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Render nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle =
          n.hue === 'emerald'
            ? lightMode
              ? 'rgba(5, 150, 105, 0.70)'
              : 'rgba(16, 185, 129, 0.72)'
            : lightMode
            ? 'rgba(2, 132, 199, 0.68)'
            : 'rgba(56, 189, 248, 0.72)';
        ctx.fill();
      }

      // Render traveling data packets along links
      for (let k = packets.length - 1; k >= 0; k--) {
        const p = packets[k];
        const from = nodes[p.fromIdx];
        const to = nodes[p.toIdx];
        if (!from || !to) {
          packets.splice(k, 1);
          continue;
        }
        p.progress += p.speed;
        if (p.progress >= 1 || Math.hypot(from.x - to.x, from.y - to.y) > maxDist + 45) {
          packets.splice(k, 1);
          continue;
        }
        const px = from.x + (to.x - from.x) * p.progress;
        const py = from.y + (to.y - from.y) * p.progress;

        ctx.beginPath();
        ctx.arc(px, py, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
};
