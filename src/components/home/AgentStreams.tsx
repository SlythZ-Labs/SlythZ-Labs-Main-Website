import { useEffect, useRef } from "react";

/**
 * Many thin crimson data streams that curve in from the edges and merge into
 * one bright trunk on the right of the headline. Pure canvas, no dependencies.
 * Renders one still frame when the visitor prefers reduced motion.
 */
type Stream = { x0: number; y0: number; cx: number; cy: number; speed: number; offset: number };

const CRIMSON = "343, 85%, 55%";

const AgentStreams = ({ className }: { className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let streams: Stream[] = [];
    let raf = 0;
    let visible = true;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 768 ? 14 : 28;
      streams = Array.from({ length: count }, (_, i) => {
        const fromTop = i % 3 === 0;
        return {
          x0: fromTop ? Math.random() * w : -20,
          y0: fromTop ? -20 : Math.random() * h,
          cx: w * (0.3 + Math.random() * 0.25),
          cy: h * (0.2 + Math.random() * 0.6),
          speed: 0.05 + Math.random() * 0.07,
          offset: Math.random(),
        };
      });
    };

    const point = (s: Stream, t: number) => {
      const ex = w * 0.78;
      const ey = h * 0.5;
      const u = 1 - t;
      return [u * u * s.x0 + 2 * u * t * s.cx + t * t * ex, u * u * s.y0 + 2 * u * t * s.cy + t * t * ey];
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of streams) {
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const [x, y] = point(s, i / 40);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `hsla(${CRIMSON}, 0.10)`;
        ctx.lineWidth = 1;
        ctx.stroke();

        const t = (s.offset + (time / 1000) * s.speed) % 1;
        const [px, py] = point(s, t);
        const glow = ctx.createRadialGradient(px, py, 0, px, py, 14);
        glow.addColorStop(0, `hsla(${CRIMSON}, 0.9)`);
        glow.addColorStop(1, `hsla(${CRIMSON}, 0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(px - 14, py - 14, 28, 28);
      }
      // the merged trunk's glow
      const trunk = ctx.createRadialGradient(w * 0.78, h * 0.5, 0, w * 0.78, h * 0.5, Math.min(w, h) * 0.35);
      trunk.addColorStop(0, `hsla(${CRIMSON}, 0.22)`);
      trunk.addColorStop(1, `hsla(${CRIMSON}, 0)`);
      ctx.fillStyle = trunk;
      ctx.fillRect(0, 0, w, h);
    };

    const loop = (time: number) => {
      if (visible) draw(time);
      raf = requestAnimationFrame(loop);
    };

    build();
    if (reduce) draw(4000);
    else raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    const onResize = () => {
      build();
      if (reduce) draw(4000);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
};

export default AgentStreams;
