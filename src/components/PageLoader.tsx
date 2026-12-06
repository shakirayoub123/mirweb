"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";

/*
 * Full-page intro loader.
 * Shows the brand mark with a soft pulse, then fades out once the browser has
 * finished the initial paint. Respects `prefers-reduced-motion`.
 */
export default function PageLoader() {
  const [fadingOut, setFadingOut] = useState(false);
  const [unmount, setUnmount] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minShowMs = reduceMotion ? 200 : 700;

    const start = performance.now();

    const hide = () => {
      const elapsed = performance.now() - start;
      const wait = Math.max(0, minShowMs - elapsed);
      setTimeout(() => {
        setFadingOut(true);
        setTimeout(() => setUnmount(true), 650);
      }, wait);
    };

    if (document.readyState === "complete") {
      hide();
    } else {
      window.addEventListener("load", hide, { once: true });
      // Safety net in case `load` never fires (e.g. slow 3rd-party media)
      const safety = setTimeout(hide, 3500);
      return () => {
        window.removeEventListener("load", hide);
        clearTimeout(safety);
      };
    }
  }, []);

  if (unmount) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center bg-[linear-gradient(140deg,#f7f7f8_0%,#eeecfd_55%,#dcedfb_100%)] transition-opacity duration-[600ms] ease-smooth ${
        fadingOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Soft pulse ring behind the logo */}
      <span
        aria-hidden="true"
        className="absolute h-40 w-40 animate-ping rounded-full bg-[radial-gradient(closest-side,rgba(14,127,198,0.35),transparent)]"
        style={{ animationDuration: "1.6s" }}
      />

      <div className="relative flex flex-col items-center gap-5">
        <div className="animate-[loader-bob_1.6s_ease-in-out_infinite]">
          <LogoMark className="h-14 w-auto" tone="brand" />
        </div>

        {/* Progress bar underneath the logo */}
        <div className="h-1 w-32 overflow-hidden rounded-full bg-ink/10">
          <div className="h-full w-1/3 rounded-full bg-[linear-gradient(90deg,#0a0a45,#0e7fc6)] animate-[loader-slide_1.3s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
