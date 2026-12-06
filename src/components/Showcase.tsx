"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { LogoMark } from "./Logo";

/* ---------- Dummy projects (replace with your real work) ---------- */

const projects = [
  { title: "Aurora Café", category: "Web Design", src: "/work/wireframe-sketch.jpg", alt: "Designer sketching a website wireframe with a pen" },
  { title: "Bloom Studio", category: "UI/UX Design", src: "/work/ux-tablet.jpg", alt: "Designer drawing app wireframes on a tablet" },
  { title: "Swift Rides", category: "Web Development", src: "/work/dev-team.jpg", alt: "Developers coding together at a shared table" },
  { title: "GreenLeaf Organics", category: "Client Success", src: "/work/client-success.jpg", alt: "Two colleagues celebrating with a high five at a desk" },
  { title: "Peak Fitness", category: "SEO Growth", src: "/work/seo-workspace.jpg", alt: "Team working on laptops around a wooden table, top view" },
  { title: "Urban Nest Realty", category: "Brand Strategy", src: "/work/strategy-meeting.jpg", alt: "Black and white photo of a strategy meeting with laptops" },
  { title: "Nova Learning", category: "Digital Marketing", src: "/work/developer.jpg", alt: "Professional working on a laptop in a busy office" },
];

/* Position of each card relative to the active one.
 * Rotations stay readable (every caption legible), but moving a card between
 * slots during transitions produces a soft 3D flip because the delta is large. */
const SLOTS: Record<number, { x: number; z: number; scale: number; rotate: number; opacity: number; blur: number }> = {
  0: { x: 0,   z: 0,    scale: 1,    rotate: 0,   opacity: 1,    blur: 0 },
  1: { x: 68,  z: -80,  scale: 0.9,  rotate: -24, opacity: 1,    blur: 0 },
  2: { x: 120, z: -170, scale: 0.8,  rotate: -38, opacity: 0.85, blur: 0 },
  3: { x: 160, z: -260, scale: 0.7,  rotate: -52, opacity: 0.45, blur: 1 },
};

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2.4} className="h-3.5 w-3.5" aria-hidden="true">
      <path d="m5 10.5 3.2 3L15 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowButton({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous project" : "Next project"}
      className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink transition-all duration-500 hover:-translate-y-0.5 hover:bg-navy hover:bg-none hover:text-white active:scale-95"
    >
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2.2} className={`h-4 w-4 ${dir === "prev" ? "rotate-180" : ""}`} aria-hidden="true">
        <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

export default function Showcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const n = projects.length;

  const go = useCallback((step: number) => setActive((a) => (a + step + n) % n), [n]);

  // Autoplay (pauses on hover / touch)
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), 4000);
    return () => clearInterval(id);
  }, [paused, go]);

  return (
    <section id="work" className="overflow-hidden bg-[#f7f7f8] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-ink">
          <LogoMark className="h-3.5 w-auto" />
          Our Work
        </span>
        <h2 className="mx-auto mt-5 max-w-3xl font-display text-[36px] font-normal leading-[1.2] tracking-[-0.02em] text-ink sm:text-[44px] lg:text-[56px]">
          Building something new?
          <span className="block font-serif font-normal italic">We&apos;ve built it before.</span>
        </h2>
      </div>

      {/* Carousel */}
      <div
        className="relative mx-auto mt-14 h-[clamp(300px,52vw,520px)] max-w-7xl [perspective:1800px] [perspective-origin:center_55%] sm:mt-16"
        style={{ transformStyle: "preserve-3d" }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => {
          setPaused(true);
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects"
        tabIndex={0}
      >
        {projects.map((p, i) => {
          // shortest circular distance from the active card
          let offset = i - active;
          if (offset > n / 2) offset -= n;
          if (offset < -n / 2) offset += n;
          const abs = Math.abs(offset);
          const slot = SLOTS[Math.min(abs, 3)];
          const sign = Math.sign(offset);
          const isActive = offset === 0;

          return (
            <button
              key={p.title}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${p.title}, ${p.category}`}
              aria-current={isActive ? "true" : undefined}
              tabIndex={isActive ? 0 : -1}
              className="group absolute left-1/2 top-1/2 aspect-[4/5] w-[clamp(200px,34vw,380px)] cursor-pointer duration-[850ms] [transform-style:preserve-3d] will-change-transform"
              style={{
                transform: `translate(-50%, -50%) translateX(${sign * slot.x}%) translateZ(${slot.z}px) scale(${slot.scale}) rotateY(${sign * slot.rotate}deg)`,
                opacity: abs > 3 ? 0 : slot.opacity,
                filter: slot.blur ? `blur(${slot.blur}px)` : undefined,
                zIndex: 10 - abs,
                pointerEvents: abs > 3 ? "none" : undefined,
                // Cinematic "card into hand" easing — small overshoot so the
                // card settles with a subtle snap at the end of the flip.
                transition:
                  "transform 850ms cubic-bezier(0.34, 1.12, 0.34, 1), opacity 650ms cubic-bezier(0.22,1,0.36,1), filter 650ms cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              {/* Corner brackets on the active card */}
              {isActive && (
                <span className="pointer-events-none absolute -inset-3 hidden sm:block" aria-hidden="true">
                  <span className="absolute left-0 top-0 h-5 w-5 rounded-tl-lg border-l-2 border-t-2 border-navy/25" />
                  <span className="absolute right-0 top-0 h-5 w-5 rounded-tr-lg border-r-2 border-t-2 border-navy/25" />
                  <span className="absolute bottom-0 left-0 h-5 w-5 rounded-bl-lg border-b-2 border-l-2 border-navy/25" />
                  <span className="absolute bottom-0 right-0 h-5 w-5 rounded-br-lg border-b-2 border-r-2 border-navy/25" />
                </span>
              )}

              <span
                className={`relative block h-full overflow-hidden rounded-2xl bg-navy sm:rounded-3xl ${
                  isActive ? "shadow-[0_30px_70px_rgba(10,10,69,0.35)]" : "shadow-xl"
                }`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 380px, 40vw"
                  quality={90}
                  className={`object-cover transition-transform duration-[1200ms] ease-smooth ${isActive ? "scale-100 group-hover:scale-105" : "scale-110"}`}
                  priority={i === 0}
                />
                {/* Darken side cards slightly */}
                <span
                  className={`absolute inset-0 bg-navy transition-opacity duration-700 ${isActive ? "opacity-0" : "opacity-25"}`}
                />

                {/* Caption bar */}
                <span className="absolute inset-x-2 bottom-2 flex items-center gap-2.5 rounded-xl bg-navy/70 p-2 text-left backdrop-blur-md sm:inset-x-3 sm:bottom-3 sm:gap-3 sm:p-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white sm:h-8 sm:w-8">
                    <LogoMark className="h-3.5 w-auto sm:h-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold text-white sm:text-sm">{p.title}</span>
                    <span className="block truncate text-[10px] uppercase tracking-wider text-white/70 sm:text-[11px]">
                      {p.category}
                    </span>
                  </span>
                  {isActive && (
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lavender text-ink sm:h-7 sm:w-7">
                      <CheckIcon />
                    </span>
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-10 flex items-center justify-center gap-5">
        <ArrowButton dir="prev" onClick={() => go(-1)} />
        <div className="flex items-center gap-2">
          {projects.map((p, i) => (
            <button
              key={p.title}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show ${p.title}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active ? "w-7 bg-navy" : "w-2 bg-navy/20 hover:bg-navy/40"
              }`}
            />
          ))}
        </div>
        <ArrowButton dir="next" onClick={() => go(1)} />
      </div>
    </section>
  );
}
