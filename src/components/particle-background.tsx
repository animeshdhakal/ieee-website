"use client";

import React, { useEffect, useRef } from "react";

const PALETTE = ["#2563eb", "#22d3ee", "#38bdf8", "#818cf8", "#a855f7"];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  phase: number;
}

function pseudoRandom(seed: number) {
  const x = Math.sin(seed * 9999.123) * 10000;
  return x - Math.floor(x);
}

const ParticleBackground: React.FC<{ className?: string }> = ({ className = "" }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = 180;
    const particles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: pseudoRandom(i * 3 + 1),
        y: pseudoRandom(i * 3 + 2),
        vx: (pseudoRandom(i * 5 + 1) - 0.5) * 0.00018,
        vy: (pseudoRandom(i * 5 + 2) - 0.5) * 0.00018,
        radius: 1 + pseudoRandom(i * 3 + 3) * 1.8,
        color: PALETTE[Math.floor(pseudoRandom(i + 42) * PALETTE.length)],
        alpha: 0.45 + pseudoRandom(i + 7) * 0.5,
        phase: pseudoRandom(i + 13) * Math.PI * 2,
      });
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointerX = -9999;
    let pointerY = -9999;
    let isVisible = true;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (now: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      const t = now * 0.0005;
      for (let i = 0; i < count; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x = (p.x + p.vx + 1) % 1;
          p.y = (p.y + p.vy + 1) % 1;
        }

        let px = p.x * width + Math.sin(t + p.phase) * 14;
        let py = p.y * height + Math.cos(t + p.phase) * 14;

        const dx = px - pointerX;
        const dy = py - pointerY;
        const distSq = dx * dx + dy * dy;
        const repulseRadius = 130;
        if (distSq < repulseRadius * repulseRadius && distSq > 0.01) {
          const dist = Math.sqrt(distSq);
          const push = ((repulseRadius - dist) / repulseRadius) * 28;
          px += (dx / dist) * push;
          py += (dy / dist) * push;
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (!isVisible || document.hidden || reducedMotion) {
        rafId = 0;
        return;
      }
      drawFrame(now);
      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (reducedMotion) {
        drawFrame(0);
        return;
      }
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reducedMotion) drawFrame(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    resize();
    startLoop();

    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stopLoop();
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 z-0 h-full w-full pointer-events-auto ${className}`}
    />
  );
};

export default ParticleBackground;
