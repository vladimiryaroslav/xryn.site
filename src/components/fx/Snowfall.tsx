import { useEffect, useRef } from "react";

type Flake = {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
  drift: number;
  wobble: number;
};

const MAX_FLAKES = 170;

/**
 * Canvas snowfall. One rAF loop, DPR-capped, paused when the tab is hidden,
 * and reduced to a still frame when prefers-reduced-motion is set.
 */
export function Snowfall({ paused = false }: { paused?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const apiRef = useRef<{ start: () => void; stop: () => void; render: () => void } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let flakes: Flake[] = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = performance.now();
    let running = true;

    const makeFlake = (initial: boolean): Flake => {
      const depth = Math.random();
      const r = 0.55 + depth * 2.15;
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -12 - Math.random() * 60,
        r,
        vy: 12 + depth * 34,
        vx: 4 + depth * 12,
        alpha: 0.22 + depth * 0.55,
        phase: Math.random() * Math.PI * 2,
        drift: 0.35 + depth * 0.9,
        wobble: 0.4 + Math.random() * 1.1,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.max(36, Math.min(MAX_FLAKES, Math.round((w * h) / 15000)));
      if (flakes.length > target) flakes = flakes.slice(0, target);
      while (flakes.length < target) flakes.push(makeFlake(true));
    };

    const draw = (dt: number, t: number) => {
      ctx.clearRect(0, 0, w, h);

      for (const f of flakes) {
        if (!reduce.matches) {
          f.y += f.vy * dt;
          f.x += (f.vx + Math.sin(t * 0.00035 + f.phase) * f.wobble * 10) * dt;
          if (f.y - f.r > h + 8) {
            f.y = -12;
            f.x = Math.random() * w;
          }
          if (f.x > w + 20) f.x = -20;
          if (f.x < -20) f.x = w + 20;
        }

        const near = f.r > 1.9;
        const twinkle = near ? 1 : 0.82 + Math.sin(t * 0.0011 + f.phase) * 0.18;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = near
          ? `rgba(233, 246, 255, ${f.alpha * 0.95 * twinkle})`
          : `rgba(196, 226, 255, ${f.alpha * twinkle})`;
        ctx.fill();

        if (f.r > 2.15) {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(169, 226, 255, ${f.alpha * 0.055})`;
          ctx.fill();
        }
      }
    };

    const loop = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(dt, now);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const onResize = () => {
      resize();
      if (reduce.matches) draw(0, performance.now());
    };

    resize();
    if (reduce.matches) {
      draw(0, performance.now());
    } else if (!paused) {
      running = false;
      start();
    }

    apiRef.current = {
      start,
      stop,
      render: () => draw(0, performance.now()),
    };

    const onReduceChange = () => {
      if (reduce.matches) {
        stop();
        draw(0, performance.now());
      } else if (!paused) {
        start();
      }
    };

    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reduce.addEventListener?.("change", onReduceChange);

    return () => {
      stop();
      apiRef.current = null;
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      reduce.removeEventListener?.("change", onReduceChange);
    };
    // `paused` is handled by the effect below; mounting is one-time.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Freeze the field while an overlay (the entry gate) owns the screen. */
  useEffect(() => {
    const api = apiRef.current;
    if (!api) return;
    if (paused) {
      api.stop();
      api.render();
    } else {
      api.start();
    }
  }, [paused]);

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />;
}

export function Atmosphere() {
  return (
    <div className="atmosphere" aria-hidden="true">
      <div className="atmosphere__grid" />
      <div className="atmosphere__aurora atmosphere__aurora--ice" />
      <div className="atmosphere__aurora atmosphere__aurora--red" />
      <div className="atmosphere__aurora atmosphere__aurora--gold" />
      <div className="atmosphere__grain" />
      <div className="atmosphere__vignette" />
    </div>
  );
}
