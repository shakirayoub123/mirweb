"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LogoMark } from "./Logo";

/* ---------- Testimonials ----------
 * Drop real short vertical client videos into `/public/testimonials/` using
 * the filenames below (e.g. public/testimonials/sara.mp4). Ideal format:
 *   - 1080x1920 (9:16) H.264 MP4
 *   - 10–20 seconds, under 4–5 MB each
 * `poster` renders instantly while the video loads, so an empty slot still
 * looks finished — you can override it by adding e.g. /testimonials/sara.jpg.
 */

type Testimonial = {
  name: string;
  brand: string;
  poster: string;
  /** Local short vertical MP4, served from /public/testimonials/… */
  video?: string;
  /** YouTube video ID (e.g. "m2nEyRSjG70"). Takes priority over `video` when set. */
  youtube?: string;
  alt: string;
};

/*
 * TEMP: every card points at the same local MP4 so the carousel is "live"
 * end-to-end. Swap individual `video` paths as real client clips come in.
 */
const SHARED_VIDEO = "/testimonials/featured.mp4";

const testimonials: Testimonial[] = [
  {
    name: "Sara Khan",
    brand: "Aurora Café",
    poster: "/work/wireframe-sketch.jpg",
    video: SHARED_VIDEO,
    alt: "Sara Khan sharing her experience",
  },
  {
    name: "Joe Ann Bteish",
    brand: "Bloom Studio",
    poster: "/work/ux-tablet.jpg",
    video: SHARED_VIDEO,
    alt: "Joe Ann Bteish sharing her experience",
  },
  {
    name: "Bachar Kaawach",
    brand: "Admaf Group",
    poster: "/work/dev-team.jpg",
    video: SHARED_VIDEO,
    alt: "Bachar Kaawach sharing his experience",
  },
  {
    name: "Afaq Seyidova",
    brand: "Haka Group",
    poster: "/work/client-success.jpg",
    video: SHARED_VIDEO,
    alt: "Afaq Seyidova sharing her experience",
  },
  {
    name: "Noor Haddad",
    brand: "Scout Kids",
    poster: "/work/strategy-meeting.jpg",
    video: SHARED_VIDEO,
    alt: "Noor Haddad sharing her experience",
  },
  {
    name: "Rami Osman",
    brand: "Peak Fitness",
    poster: "/work/seo-workspace.jpg",
    video: SHARED_VIDEO,
    alt: "Rami Osman sharing his experience",
  },
  {
    name: "Layla Mansour",
    brand: "Urban Nest",
    poster: "/work/developer.jpg",
    video: SHARED_VIDEO,
    alt: "Layla Mansour sharing her experience",
  },
];

/* Microphone-with-slash — matches the muted mic in the reference */
function MutedMicIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
      <rect x="7.5" y="2.5" width="5" height="9" rx="2.5" fill="currentColor" stroke="none" />
      <path d="M4.5 9.5a5.5 5.5 0 0 0 11 0M10 15v2.5M7 17.5h6" strokeLinecap="round" />
      <path d="m3 3 14 14" strokeLinecap="round" />
    </svg>
  );
}

/* Audible mic — shown while the video is playing with sound */
function MicIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
      <rect x="7.5" y="2.5" width="5" height="9" rx="2.5" fill="currentColor" stroke="none" />
      <path d="M4.5 9.5a5.5 5.5 0 0 0 11 0M10 15v2.5M7 17.5h6" strokeLinecap="round" />
    </svg>
  );
}

function ArrowButton({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous testimonial" : "Next testimonial"}
      className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink transition-all duration-500 hover:-translate-y-0.5 hover:bg-navy hover:bg-none hover:text-white active:scale-95"
    >
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2.2} className={`h-4 w-4 ${dir === "prev" ? "rotate-180" : ""}`} aria-hidden="true">
        <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

function TestimonialCard({
  item,
  audible,
  onToggleSound,
  onActivate,
}: {
  item: Testimonial;
  audible: boolean;
  onToggleSound: () => void;
  onActivate: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [active, setActive] = useState(false);

  // Keyboard / tap toggle persistence — hover auto-releases; click pins active.
  const [pinned, setPinned] = useState(false);
  const isPlaying = active || pinned;

  // Reflect the audible flag onto the HTML5 <video> element (for MP4 cards)
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !audible;
    if (audible && isPlaying) {
      v.play().catch(() => {
        v.muted = true;
      });
    }
  }, [audible, isPlaying]);

  // Autoplay / pause HTML5 video based on activation
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (isPlaying) {
      v.play().catch(() => {});
    } else {
      v.pause();
      v.currentTime = 0;
    }
  }, [isPlaying]);

  const handleEnter = () => setActive(true);
  const handleLeave = () => setActive(false);
  const handleToggle = () => {
    onActivate();
    setPinned((p) => !p);
  };

  return (
    <article className="snap-start shrink-0 w-[clamp(230px,24vw,290px)]">
      <div className="rounded-[32px] border border-ink/12 bg-white p-2.5 shadow-[0_18px_40px_-24px_rgba(10,10,69,0.25)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_60px_-24px_rgba(10,10,69,0.4)]">
        {/* Media */}
        <div
          className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-[22px] bg-navy"
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          onFocus={handleEnter}
          onBlur={handleLeave}
          onClick={handleToggle}
          role="button"
          tabIndex={0}
          aria-label={`Play ${item.name}'s testimonial`}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleToggle();
            }
          }}
        >
          {/* Video — always mounted. Its own first frame acts as the thumbnail when idle.
           * `preload="metadata"` fetches the first frame without downloading the full file. */}
          {item.video && (
            <video
              ref={videoRef}
              src={item.video}
              playsInline
              loop
              muted
              preload="metadata"
              aria-label={item.alt}
              className={`pointer-events-none h-full w-full object-cover transition-transform duration-500 ease-smooth ${
                isPlaying ? "scale-[1.02]" : "group-hover:scale-[1.04]"
              }`}
            />
          )}

          {isPlaying && item.youtube && (
            /* YouTube embed — mounted only when the card is active, so no card autoplays by default.
             * pointer-events-none stops hover inside the iframe from revealing YouTube's title,
             * captions, "more videos" end-screen or control overlays. */
            <iframe
              key={`${item.youtube}-${audible ? "on" : "off"}`}
              src={`https://www.youtube.com/embed/${item.youtube}?autoplay=1&mute=${audible ? 0 : 1}&loop=1&playlist=${item.youtube}&controls=0&modestbranding=1&rel=0&playsinline=1&showinfo=0&cc_load_policy=0&iv_load_policy=3&disablekb=1&fs=0`}
              title={item.alt}
              loading="lazy"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="pointer-events-none absolute left-1/2 top-1/2 h-full -translate-x-1/2 -translate-y-1/2 border-0"
              style={{ width: "237%" }}
            />
          )}

          {/* Sound toggle — always visible so users know the card is tappable for audio */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSound();
            }}
            aria-label={audible ? `Mute ${item.name}'s testimonial` : `Unmute ${item.name}'s testimonial`}
            aria-pressed={audible}
            className="absolute bottom-3 left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0a0a45_0%,#0e7fc6_55%,#0a0a45_100%)] text-white ring-[3px] ring-white shadow-[0_10px_24px_-6px_rgba(14,127,198,0.55)] transition-all duration-300 hover:scale-110 active:scale-95"
          >
            {audible ? <MicIcon /> : <MutedMicIcon />}
          </button>
        </div>

        {/* Meta block: brand top-left, name offset to bottom-right */}
        <div className="px-4 pb-4 pt-5">
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-8 w-auto" tone="brand" />
            <span className="font-display text-base font-bold uppercase tracking-[0.02em] text-ink">
              {item.brand}
            </span>
          </div>
          <div className="mt-4 flex justify-end">
            <span className="font-display text-[17px] font-medium tracking-tight text-ink">
              {item.name}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  // Only one card can be audible at a time
  const [audibleIndex, setAudibleIndex] = useState<number | null>(null);

  const scrollByCard = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.querySelector<HTMLElement>("article");
    const step = first ? first.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }, []);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      {/* Soft background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #0a0a45 1px, transparent 1px), linear-gradient(to bottom, #0a0a45 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 85%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-ink">
          <LogoMark className="h-3.5 w-auto" tone="brand" />
          Client Testimonials &amp; Reviews
        </span>
        <h2 className="mt-5 max-w-3xl font-display text-[36px] font-normal leading-[1.15] tracking-[-0.02em] sm:text-[44px] xl:text-[56px]">
          <span className="block text-ink/45">Our Clients</span>
          <span className="block font-serif italic text-ink">Tell the Story Best</span>
        </h2>
      </div>

      {/* Horizontal scroller */}
      <div className="relative mt-12 sm:mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-20" />

        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-[max(1rem,calc((100vw-80rem)/2+1rem))] pb-4 pt-2"
          role="region"
          aria-label="Client testimonials"
        >
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={t.name}
              item={t}
              audible={audibleIndex === i}
              onToggleSound={() =>
                setAudibleIndex((curr) => (curr === i ? null : i))
              }
              onActivate={() => setAudibleIndex(null)}
            />
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-10 flex items-center justify-center gap-5">
        <ArrowButton dir="prev" onClick={() => scrollByCard(-1)} />
        <ArrowButton dir="next" onClick={() => scrollByCard(1)} />
      </div>
    </section>
  );
}
