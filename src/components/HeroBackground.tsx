"use client";

import { useEffect, useRef } from "react";

/*
 * Realistic 3D hero background (canvas 2D, no libraries):
 *  - perspective starfield drifting toward the viewer, with twinkle + depth
 *  - lit, rotating dotted globe with lat/long grid and atmosphere glow
 *  - glowing data arcs travelling between points on the globe, with landing ripples
 *  - soft bokeh light spots for depth of field
 *  - gentle mouse parallax
 * Pauses when off-screen; renders a still frame for reduced-motion users.
 */

type V3 = [number, number, number];

const BLUE = [14, 127, 198];
const LAV = [140, 120, 240];
const NAVY = [10, 10, 69];

const rgba = (c: number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const norm = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

/* Evenly spread points on a unit sphere */
function fibonacciSphere(n: number): V3[] {
  const pts: V3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
  }
  return pts;
}

/* Spherical interpolation between two unit vectors */
function slerp(a: V3, b: V3, t: number): V3 {
  const d = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const om = Math.acos(d);
  if (om < 1e-4) return a;
  const s = Math.sin(om);
  const k1 = Math.sin((1 - t) * om) / s;
  const k2 = Math.sin(t * om) / s;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
}

type Star = { x: number; y: number; z: number; tw: number; ts: number; c: number[] };
type Bokeh = { x: number; y: number; r: number; vx: number; vy: number; c: number[]; a: number };
type Arc = { a: V3; b: V3; h: number; t: number; speed: number; ripple: number };

export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const globePts = fibonacciSphere(1500);
    const LIGHT = norm([-0.55, 0.55, 0.65]);

    let w = 0, h = 0, raf = 0, visible = true, last = performance.now();
    let stars: Star[] = [];
    let bokeh: Bokeh[] = [];
    const arcs: Arc[] = [];

    // mouse parallax (eased)
    let mx = 0, my = 0, tmx = 0, tmy = 0;

    const randomPoint = () => globePts[Math.floor(Math.random() * globePts.length)];
    function newArc(): Arc {
      const a = randomPoint();
      let b = randomPoint();
      // keep arcs medium length
      for (let i = 0; i < 8 && a[0] * b[0] + a[1] * b[1] + a[2] * b[2] > 0.6; i++) b = randomPoint();
      const dist = Math.acos(Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
      return { a, b, h: 0.08 + dist * 0.18, t: -Math.random() * 1.2, speed: 0.22 + Math.random() * 0.18, ripple: -1 };
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.round(Math.min(260, (w * h) / 6000));
      const palette = [BLUE, LAV, NAVY, BLUE];
      stars = Array.from({ length: starCount }, () => ({
        x: (Math.random() * 2 - 1) * 1.4,
        y: (Math.random() * 2 - 1) * 1.0,
        z: Math.random() * 0.95 + 0.05,
        tw: Math.random() * Math.PI * 2,
        ts: 0.8 + Math.random() * 2.2,
        c: palette[Math.floor(Math.random() * palette.length)],
      }));

      bokeh = Array.from({ length: 9 }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.8,
        r: 40 + Math.random() * 110,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 4,
        c: i % 2 ? BLUE : LAV,
        a: 0.05 + Math.random() * 0.07,
      }));

      arcs.length = 0;
      for (let i = 0; i < 7; i++) arcs.push(newArc());
    }

    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;

      mx += (tmx - mx) * 0.04;
      my += (tmy - my) * 0.04;

      ctx!.clearRect(0, 0, w, h);

      /* ---------- Bokeh (far background, out of focus) ---------- */
      for (const b of bokeh) {
        if (!reduceMotion) {
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          if (b.x < -b.r) b.x = w + b.r;
          if (b.x > w + b.r) b.x = -b.r;
          if (b.y < -b.r) b.y = h + b.r;
          if (b.y > h + b.r) b.y = -b.r;
        }
        const bx = b.x - mx * 10, by = b.y - my * 8;
        const g = ctx!.createRadialGradient(bx, by, 0, bx, by, b.r);
        g.addColorStop(0, rgba(b.c, b.a));
        g.addColorStop(0.6, rgba(b.c, b.a * 0.4));
        g.addColorStop(1, rgba(b.c, 0));
        ctx!.fillStyle = g;
        ctx!.beginPath();
        ctx!.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx!.fill();
      }

      /* ---------- 3D starfield ---------- */
      const fov = Math.min(w, h) * 0.55;
      for (const s of stars) {
        if (!reduceMotion) {
          s.z -= dt * 0.018; // slow drift toward viewer
          if (s.z < 0.05) {
            s.z = 1;
            s.x = (Math.random() * 2 - 1) * 1.4;
            s.y = (Math.random() * 2 - 1) * 1.0;
          }
        }
        const near = 1 - s.z; // 0 far .. 1 near
        const sx = w / 2 + (s.x / s.z) * fov * 0.35 + mx * near * 28;
        const sy = h / 2 + (s.y / s.z) * fov * 0.35 + my * near * 20;
        if (sx < -10 || sx > w + 10 || sy < -10 || sy > h + 10) continue;
        const twinkle = reduceMotion ? 0.6 : (Math.sin(t * s.ts + s.tw) + 1) / 2;
        const size = 0.4 + near * 2.2;
        const alpha = Math.min(1, (0.12 + near * 0.6) * (0.45 + twinkle * 0.55));
        ctx!.fillStyle = rgba(s.c, alpha);
        ctx!.beginPath();
        ctx!.arc(sx, sy, size, 0, Math.PI * 2);
        ctx!.fill();
        // bright near stars get a glow + cross flare
        if (near > 0.78) {
          const glow = ctx!.createRadialGradient(sx, sy, 0, sx, sy, size * 6);
          glow.addColorStop(0, rgba(s.c, alpha * 0.35));
          glow.addColorStop(1, rgba(s.c, 0));
          ctx!.fillStyle = glow;
          ctx!.beginPath();
          ctx!.arc(sx, sy, size * 6, 0, Math.PI * 2);
          ctx!.fill();
          ctx!.strokeStyle = rgba(s.c, alpha * 0.5 * twinkle);
          ctx!.lineWidth = 0.8;
          const f = size * (3 + twinkle * 3);
          ctx!.beginPath();
          ctx!.moveTo(sx - f, sy); ctx!.lineTo(sx + f, sy);
          ctx!.moveTo(sx, sy - f); ctx!.lineTo(sx, sy + f);
          ctx!.stroke();
        }
      }

      /* ---------- Globe ---------- */
      const R = Math.max(240, Math.min(w * 0.36, h * 0.62, 560));
      const cx = w / 2 + mx * 14;
      const cy = h + R * 0.3 + my * 10;
      const yaw = (reduceMotion ? 0.8 : t * 0.07) + mx * 0.15;
      const pitch = 0.32 + my * 0.06;
      const cy0 = Math.cos(yaw), sy0 = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const F = 3.4; // camera distance in globe radii (perspective strength)

      const rotate = (p: V3): V3 => {
        const x1 = p[0] * cy0 + p[2] * sy0;
        const z1 = -p[0] * sy0 + p[2] * cy0;
        const y2 = p[1] * cp - z1 * sp;
        const z2 = p[1] * sp + z1 * cp;
        return [x1, y2, z2];
      };
      const project = (p: V3) => {
        const s = F / (F - p[2]);
        return [cx + p[0] * R * s, cy - p[1] * R * s, s] as const;
      };

      // Dim the globe body/grid/dots/rim so the hero text reads first.
      // Stars, bokeh and arcs stay at full brightness outside this save/restore.
      ctx!.save();
      ctx!.globalAlpha = 0.25;

      // atmosphere glow behind the globe
      const atm = ctx!.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.35);
      atm.addColorStop(0, rgba(BLUE, 0.16));
      atm.addColorStop(0.35, rgba(LAV, 0.08));
      atm.addColorStop(1, rgba(BLUE, 0));
      ctx!.fillStyle = atm;
      ctx!.beginPath();
      ctx!.arc(cx, cy, R * 1.35, 0, Math.PI * 2);
      ctx!.fill();

      // subtle lit body of the sphere
      const body = ctx!.createRadialGradient(cx - R * 0.35, cy - R * 0.45, R * 0.1, cx, cy, R * 1.02);
      body.addColorStop(0, "rgba(255,255,255,0.55)");
      body.addColorStop(0.55, rgba(BLUE, 0.06));
      body.addColorStop(1, rgba(NAVY, 0.12));
      ctx!.fillStyle = body;
      ctx!.beginPath();
      ctx!.arc(cx, cy, R * 1.02, 0, Math.PI * 2);
      ctx!.fill();

      // lat / long grid lines
      ctx!.lineWidth = 0.7;
      const drawCurve = (fn: (k: number) => V3) => {
        let started = false;
        ctx!.beginPath();
        for (let k = 0; k <= 64; k++) {
          const p = rotate(fn(k / 64));
          if (p[2] < -0.05) { started = false; continue; }
          const [sx, sy] = project(p);
          if (!started) { ctx!.moveTo(sx, sy); started = true; } else ctx!.lineTo(sx, sy);
        }
        ctx!.stroke();
      };
      ctx!.strokeStyle = rgba(BLUE, 0.1);
      for (let lat = -60; lat <= 60; lat += 30) {
        const phi = (lat * Math.PI) / 180;
        drawCurve((k) => [Math.cos(phi) * Math.cos(k * Math.PI * 2), Math.sin(phi), Math.cos(phi) * Math.sin(k * Math.PI * 2)]);
      }
      for (let lon = 0; lon < 180; lon += 30) {
        const th = (lon * Math.PI) / 180;
        drawCurve((k) => {
          const phi = k * Math.PI * 2;
          return [Math.cos(phi) * Math.cos(th), Math.sin(phi), Math.cos(phi) * Math.sin(th)];
        });
      }

      // lit dots
      for (const p0 of globePts) {
        const p = rotate(p0);
        if (p[2] < -0.1) continue;
        const [sx, sy, s] = project(p);
        if (sy > h + 4) continue;
        const light = Math.max(0, p[0] * LIGHT[0] + p[1] * LIGHT[1] + p[2] * LIGHT[2]);
        const front = (p[2] + 1) / 2;
        const a = 0.05 + light * 0.55 * front;
        ctx!.fillStyle = rgba(light > 0.55 ? BLUE : NAVY, a);
        ctx!.beginPath();
        ctx!.arc(sx, sy, (0.5 + front * 1.1) * s, 0, Math.PI * 2);
        ctx!.fill();
      }

      // rim light (fresnel edge)
      const rim = ctx!.createRadialGradient(cx, cy, R * 0.94, cx, cy, R * 1.04);
      rim.addColorStop(0, rgba(BLUE, 0));
      rim.addColorStop(0.6, rgba(BLUE, 0.22));
      rim.addColorStop(1, rgba(BLUE, 0));
      ctx!.fillStyle = rim;
      ctx!.beginPath();
      ctx!.arc(cx, cy, R * 1.04, 0, Math.PI * 2);
      ctx!.fill();

      ctx!.restore();

      /* ---------- Data arcs ---------- */
      ctx!.lineCap = "round";
      for (let i = 0; i < arcs.length; i++) {
        const arc = arcs[i];
        if (!reduceMotion) arc.t += dt * arc.speed;
        const head = Math.min(arc.t, 1);
        const tail = Math.max(0, arc.t - 0.45);
        if (arc.t > 0 && tail < 1) {
          const steps = 28;
          let prev: readonly [number, number, number] | null = null;
          for (let k = 0; k <= steps; k++) {
            const u = tail + ((head - tail) * k) / steps;
            const base = slerp(arc.a, arc.b, u);
            const lift = 1 + arc.h * Math.sin(Math.PI * u);
            const p = rotate([base[0] * lift, base[1] * lift, base[2] * lift]);
            const pr = project(p);
            if (prev && p[2] > -0.2) {
              const fade = k / steps; // brighter toward the head
              ctx!.strokeStyle = rgba(k > steps * 0.6 ? BLUE : LAV, 0.15 + fade * 0.65);
              ctx!.lineWidth = 0.8 + fade * 1.6;
              ctx!.beginPath();
              ctx!.moveTo(prev[0], prev[1]);
              ctx!.lineTo(pr[0], pr[1]);
              ctx!.stroke();
            }
            prev = pr;
          }
          // glowing head
          if (arc.t <= 1) {
            const base = slerp(arc.a, arc.b, head);
            const lift = 1 + arc.h * Math.sin(Math.PI * head);
            const p = rotate([base[0] * lift, base[1] * lift, base[2] * lift]);
            if (p[2] > -0.1) {
              const [hx, hy] = project(p);
              const g = ctx!.createRadialGradient(hx, hy, 0, hx, hy, 9);
              g.addColorStop(0, "rgba(255,255,255,0.95)");
              g.addColorStop(0.3, rgba(BLUE, 0.7));
              g.addColorStop(1, rgba(BLUE, 0));
              ctx!.fillStyle = g;
              ctx!.beginPath();
              ctx!.arc(hx, hy, 9, 0, Math.PI * 2);
              ctx!.fill();
            }
          }
        }
        // landing ripple
        if (arc.t >= 1 && arc.ripple < 0) arc.ripple = 0;
        if (arc.ripple >= 0) {
          if (!reduceMotion) arc.ripple += dt * 0.5;
          const p = rotate(arc.b);
          if (p[2] > 0) {
            const [rx, ry, s] = project(p);
            const rr = (4 + arc.ripple * 22) * s;
            ctx!.strokeStyle = rgba(BLUE, Math.max(0, 0.6 * (1 - arc.ripple)));
            ctx!.lineWidth = 1.2;
            ctx!.beginPath();
            ctx!.ellipse(rx, ry, rr, rr * Math.max(0.35, p[2]), 0, 0, Math.PI * 2);
            ctx!.stroke();
            ctx!.fillStyle = rgba(BLUE, 0.8);
            ctx!.beginPath();
            ctx!.arc(rx, ry, 2 * s, 0, Math.PI * 2);
            ctx!.fill();
          }
          if (arc.ripple >= 1) arcs[i] = newArc();
        }
      }

      if (!reduceMotion && visible) raf = requestAnimationFrame(frame);
    }

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) frame(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      tmx = (e.clientX / window.innerWidth) * 2 - 1;
      tmy = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (!reduceMotion) window.addEventListener("pointermove", onMove, { passive: true });

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
