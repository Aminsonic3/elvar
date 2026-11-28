"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type AmbientFieldProps = {
  className?: string;
  density?: number;
  links?: boolean;
  opacity?: number;
};

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
};

/**
 * A low-cost Canvas 2D field adapted from the Constellation Field —
 * Interface Lines and Particle Wordmark references. It draws a small number
 * of gold nodes, optionally joined by hairlines, and pauses whenever it is
 * offscreen. Reduced-motion visitors receive a single still frame.
 */
export function AmbientField({
  className,
  density = 34,
  links = true,
  opacity = 0.5,
}: AmbientFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let reduced = motionQuery.matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let frame = 0;
    let visible = true;

    const seed = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(
        12,
        Math.round((density * Math.min(width, 1600)) / 1600),
      );

      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        r: Math.random() * 1.2 + 0.4,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (links) {
        for (let i = 0; i < nodes.length; i += 1) {
          for (let j = i + 1; j < nodes.length; j += 1) {
            const a = nodes[i];
            const b = nodes[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distance = Math.hypot(dx, dy);
            if (distance > 170) continue;

            const alpha = (1 - distance / 170) * 0.16;
            ctx.strokeStyle = `rgba(197, 164, 109, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const node of nodes) {
        ctx.fillStyle = "rgba(197, 164, 109, 0.42)";
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!visible) return;
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < -10) node.x = width + 10;
        if (node.x > width + 10) node.x = -10;
        if (node.y < -10) node.y = height + 10;
        if (node.y > height + 10) node.y = -10;
      }
      draw();
      frame = window.requestAnimationFrame(tick);
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      reduced = event.matches;
      window.cancelAnimationFrame(frame);

      if (reduced) {
        draw();
      } else if (visible) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    motionQuery.addEventListener("change", onMotionChange);

    seed();
    draw();

    if (!reduced) {
      frame = window.requestAnimationFrame(tick);
    }

    const onResize = () => {
      seed();
      draw();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        visible = Boolean(entry?.isIntersecting);
        if (visible && !reduced) {
          window.cancelAnimationFrame(frame);
          frame = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(canvas);
    window.addEventListener("resize", onResize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", onMotionChange);
      observer.disconnect();
    };
  }, [density, links]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
      style={{ opacity }}
    />
  );
}
