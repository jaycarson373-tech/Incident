// Real-time fire on a canvas: soft flame blobs rising from the bottom edge, plus bright sparks.
// Sprites are pre-rendered once per colour, so each frame is only drawImage calls.
import { useEffect, useRef } from "react";

type Mode = "flames" | "embers";
type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number; spark: boolean };

const STAGES: [number, number, number][] = [[255, 248, 214], [255, 200, 70], [255, 120, 30], [214, 44, 18], [110, 16, 10]];

function sprite(rgb: [number, number, number]) {
  const s = document.createElement("canvas");
  s.width = s.height = 64;
  const g = s.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, `rgba(${rgb.join(",")},1)`);
  grd.addColorStop(0.35, `rgba(${rgb.join(",")},0.55)`);
  grd.addColorStop(1, `rgba(${rgb.join(",")},0)`);
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return s;
}

export function Fire({ mode = "flames", density = 1, className = "" }: { mode?: Mode; density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sprites = STAGES.map(sprite);
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    let w = 0, h = 0, raf = 0, visible = true, tick = 0;
    const ps: P[] = [];
    const resize = () => {
      const r = c.getBoundingClientRect();
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    const target = () => Math.round((w < 700 ? 150 : 340) * density * (mode === "embers" ? 0.35 : 1));
    const spawn = (seed = false): P => {
      const spark = mode === "embers" || Math.random() < 0.14;
      const y = seed ? Math.random() * h : h + Math.random() * 30;
      return spark
        ? { x: Math.random() * w, y, vx: (Math.random() - 0.5) * 0.8, vy: -(0.6 + Math.random() * 1.8), life: 0, max: 140 + Math.random() * 220, r: 1.2 + Math.random() * 2.4, spark }
        : { x: Math.random() * w, y: h + Math.random() * 40, vx: (Math.random() - 0.5) * 0.7, vy: -(1.4 + Math.random() * 2.6), life: 0, max: 45 + Math.random() * 70, r: 26 + Math.random() * 46 * Math.min(1.4, w / 900 + 0.5), spark };
    };
    for (let i = 0; i < target(); i++) { const p = spawn(true); p.life = Math.random() * p.max; ps.push(p); }

    const draw = () => {
      tick++;
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const n = target();
      while (ps.length < n) ps.push(spawn());
      if (ps.length > n) ps.length = n;
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        p.life++;
        p.vx += Math.sin((p.y + tick * 2) * 0.012 + i) * (p.spark ? 0.05 : 0.025);
        p.x += p.vx; p.y += p.vy;
        const t = p.life / p.max;
        if (t >= 1 || p.y < -60) { ps[i] = spawn(); continue; }
        const stage = Math.min(STAGES.length - 1, Math.floor((p.spark ? t * 0.6 : t) * STAGES.length));
        const rad = p.spark ? p.r * (1.2 - t * 0.5) : p.r * (1 - t * 0.65);
        ctx.globalAlpha = p.spark ? Math.min(1, (1 - t) * 1.3) : (1 - t) * 0.28;
        ctx.drawImage(sprites[stage], p.x - rad, p.y - rad, rad * 2, rad * 2);
      }
      ctx.globalAlpha = 1;
    };
    const loop = () => { if (visible && !document.hidden) draw(); raf = requestAnimationFrame(loop); };
    if (reduce) { for (let i = 0; i < 90; i++) draw(); }
    else raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(c);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [mode, density]);
  return <canvas ref={ref} className={`fire ${className}`} aria-hidden="true" />;
}
