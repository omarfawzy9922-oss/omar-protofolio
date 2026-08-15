import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../hooks/useEnvironment";

/**
 * Interactive particle field — drifting points displaced by the cursor,
 * with a soft accent glow that trails the mouse. GPU-friendly, DPR-capped,
 * paused when the tab is hidden, static under reduced motion.
 */
export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const isSmall = window.innerWidth < 768;

    interface P {
      x: number;
      y: number;
      ox: number;
      oy: number;
      seed: number;
      accent: boolean;
    }
    let points: P[] = [];
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const GAP = isSmall ? 64 : 46;
    const REPEL_R = isSmall ? 90 : 170;

    const build = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      points = [];
      for (let x = GAP / 2; x < width; x += GAP) {
        for (let y = GAP / 2; y < height; y += GAP) {
          points.push({
            x,
            y,
            ox: x,
            oy: y,
            seed: Math.random() * Math.PI * 2,
            accent: Math.random() < 0.045,
          });
        }
      }
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Mouse glow
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      if (mouse.tx > -999) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 420);
        grad.addColorStop(0, "rgba(255, 77, 31, 0.075)");
        grad.addColorStop(1, "rgba(255, 77, 31, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      for (const p of points) {
        // Ambient drift
        const dx = Math.sin(t * 0.00045 + p.seed) * 9;
        const dy = Math.cos(t * 0.00038 + p.seed * 1.7) * 9;

        // Cursor repulsion
        let rx = 0;
        let ry = 0;
        const mdx = p.ox + dx - mouse.x;
        const mdy = p.oy + dy - mouse.y;
        const dist = Math.hypot(mdx, mdy);
        if (dist < REPEL_R && dist > 0.01) {
          const force = (1 - dist / REPEL_R) ** 2 * 46;
          rx = (mdx / dist) * force;
          ry = (mdy / dist) * force;
        }

        const x = p.ox + dx + rx;
        const y = p.oy + dy + ry;

        ctx.beginPath();
        ctx.fillStyle = p.accent
          ? "rgba(255, 77, 31, 0.85)"
          : "rgba(236, 232, 225, 0.22)";
        ctx.arc(x, y, p.accent ? 1.6 : 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (t: number) => {
      if (!running) return;
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - rect.left;
      mouse.ty = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.tx = -9999;
      mouse.ty = -9999;
    };
    const onVisibility = () => {
      running = !document.hidden && !reduced;
      if (running) raf = requestAnimationFrame(loop);
    };

    build();
    const onResize = () => build();

    if (reduced) {
      // Static single frame
      draw(0);
    } else {
      window.addEventListener("mousemove", onMove, { passive: true });
      document.addEventListener("mouseleave", onLeave);
      document.addEventListener("visibilitychange", onVisibility);
      window.addEventListener("resize", onResize);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
