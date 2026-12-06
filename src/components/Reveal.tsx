"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Scroll-triggered reveal wrapper.
 * Uses IntersectionObserver + CSS transitions — no external animation library.
 *
 * Usage:
 *   <Reveal variant="up" delay={120}>...</Reveal>
 *
 * Variants:
 *   up     — fade + slide up (default)
 *   left   — fade + slide from left
 *   right  — fade + slide from right
 *   scale  — fade + subtle scale-in
 *   fade   — opacity only
 */

type Variant = "up" | "left" | "right" | "scale" | "fade";

const initial: Record<Variant, string> = {
  up: "opacity-0 translate-y-6",
  left: "opacity-0 -translate-x-6",
  right: "opacity-0 translate-x-6",
  scale: "opacity-0 scale-[0.96]",
  fade: "opacity-0",
};

const settled = "opacity-100 translate-y-0 translate-x-0 scale-100";

export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  threshold = 0.12,
  rootMargin = "0px 0px -60px 0px",
  once = true,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  variant?: Variant;
  delay?: number;
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
  className?: string;
  as?: "div" | "section" | "article" | "span" | "li";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) io.disconnect();
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold, rootMargin]);

  const base = visible ? settled : initial[variant];
  const style = delay ? { transitionDelay: `${delay}ms` } : undefined;

  return (
    <Tag
      ref={ref as never}
      className={`will-change-transform transition-all duration-[900ms] ease-smooth ${base} ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
}
