"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Logo, { LogoMark } from "./Logo";

/* ---------- Dummy content (replace with real data) ---------- */

const services = [
  {
    label: "Web Development",
    desc: "Fast, modern websites built to convert",
    href: "#web-development",
  },
  {
    label: "SEO Optimization",
    desc: "Rank higher and get found on Google",
    href: "#seo",
  },
  {
    label: "Digital Marketing",
    desc: "Social, ads and campaigns that deliver",
    href: "#digital-marketing",
  },
  {
    label: "UI/UX Design",
    desc: "Clean interfaces your users will love",
    href: "#ui-ux",
    badge: "Newly Launched!",
  },
];

const featured = {
  eyebrow: "Recent Work",
  title: "Brand Refresh 2026",
  cta: "View Case Study",
  href: "#work",
};

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "#services", dropdown: true },
  { label: "Our Work", href: "#work" },
  { label: "About Us", href: "#about" },
  { label: "Blogs", href: "#blogs" },
];

/* ------------------------------------------------------------ */

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path d="M5 7.5 10 12.5 15 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
      aria-hidden="true"
    >
      <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="whitespace-nowrap rounded-full bg-lavender px-2.5 py-1 text-[11px] font-semibold text-brand">
      {children}
    </span>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const active = "Home";

  // Hover with a short close delay so the menu doesn't flicker when moving the mouse into it
  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeMenu = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };

  // Close on outside click / Escape
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="relative z-50">
      {/* Desktop: logo | centered pill | spacer (logo column never shrinks below its content) */}
      <nav className="flex items-center justify-between gap-4 py-4 sm:py-5 lg:grid lg:grid-cols-[minmax(max-content,1fr)_auto_minmax(0,1fr)] lg:gap-6">
        <Logo />

        {/* Desktop pill nav */}
        <div
          ref={navRef}
          className="relative hidden items-center gap-0.5 glass rounded-full border-[3px] p-1.5 lg:flex"
        >
          <ul className="flex items-center gap-1">
            {links.map((link) =>
              link.dropdown ? (
                <li key={link.label} onMouseEnter={openMenu} onMouseLeave={closeMenu}>
                  <button
                    type="button"
                    onClick={() => setServicesOpen((v) => !v)}
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    aria-controls="services-menu"
                    className={`flex items-center gap-1 rounded-full px-3.5 py-2 font-display text-base font-normal leading-5 transition-colors xl:px-4 ${
                      servicesOpen ? "bg-lavender/70 text-ink" : "text-ink hover:bg-lavender/60"
                    }`}
                  >
                    {link.label}
                    <Chevron open={servicesOpen} />
                  </button>

                  {/* Mega menu */}
                  <div
                    id="services-menu"
                    className={`absolute left-1/2 top-full w-[min(860px,calc(100vw-4rem))] -translate-x-1/2 pt-4 transition-all duration-200 ${
                      servicesOpen
                        ? "visible translate-y-0 opacity-100"
                        : "pointer-events-none invisible -translate-y-2 opacity-0"
                    }`}
                  >
                    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] gap-6 rounded-3xl border border-navy/5 bg-white p-6 shadow-[0_24px_60px_rgba(10,10,69,0.15)]">
                      {/* Left: service list */}
                      <ul className="flex flex-col gap-1">
                        {services.map((s) => (
                          <li key={s.label}>
                            <Link
                              href={s.href}
                              onClick={() => setServicesOpen(false)}
                              className="block rounded-2xl px-4 py-3 transition-colors hover:bg-lavender/50"
                            >
                              <span className="flex items-center justify-between gap-3">
                                <span className="font-display text-base font-bold leading-5 text-ink">{s.label}</span>
                                {s.badge && <Badge>{s.badge}</Badge>}
                              </span>
                              <span className="mt-1 block text-sm text-ink/75">{s.desc}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>

                      {/* Right: featured card */}
                      <div>
                        <p className="px-1 text-sm font-semibold uppercase tracking-wider text-ink/55">
                          {featured.eyebrow}
                        </p>
                        <Link
                          href={featured.href}
                          onClick={() => setServicesOpen(false)}
                          className="group mt-3 flex flex-col gap-4 rounded-2xl bg-[#f1f3f9] p-3 transition-colors hover:bg-lavender/50 xl:flex-row xl:items-stretch"
                        >
                          {/* Dummy image placeholder */}
                          <div className="flex h-36 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#cbc3fc_0%,#eef1fb_50%,#8ec9f0_100%)] xl:h-auto xl:w-56">
                            <div className="rounded-xl bg-white p-4 shadow-md">
                              <LogoMark className="h-12 w-auto" />
                            </div>
                          </div>
                          <div className="flex flex-col justify-between gap-4 px-1 py-2">
                            <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-ink">{featured.title}</h3>
                            <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                              {featured.cta}
                              <Arrow />
                            </span>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    aria-current={active === link.label ? "page" : undefined}
                    className={`block rounded-full px-3.5 py-2 font-display text-base leading-5 transition-colors xl:px-4 ${
                      active === link.label
                        ? "bg-lavender font-bold text-ink"
                        : "font-normal text-ink hover:bg-lavender/60"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            )}
          </ul>
          <Link
            href="#contact"
            className="btn-primary ml-2 whitespace-nowrap rounded-full px-5 py-1.5 font-display text-base font-medium leading-5 xl:ml-3 xl:px-6"
          >
            Speak to an Expert
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink lg:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6">
            {mobileOpen ? (
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full max-h-[calc(100svh-6rem)] origin-top overflow-y-auto rounded-3xl border border-white/80 bg-white/95 p-3 shadow-2xl backdrop-blur-md transition-all duration-200 lg:hidden ${
          mobileOpen ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1">
          {links.map((link) =>
            link.dropdown ? (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  aria-expanded={mobileServicesOpen}
                  className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold text-ink hover:bg-lavender/60"
                >
                  {link.label}
                  <Chevron open={mobileServicesOpen} />
                </button>
                <div
                  className={`grid transition-all duration-200 ${
                    mobileServicesOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    {services.map((s) => (
                      <Link
                        key={s.label}
                        href={s.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-xl py-2.5 pl-8 pr-4 hover:bg-lavender/60"
                      >
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-ink">{s.label}</span>
                          {s.badge && <Badge>{s.badge}</Badge>}
                        </span>
                        <span className="mt-0.5 block text-xs text-ink/75">{s.desc}</span>
                      </Link>
                    ))}
                    <Link
                      href={featured.href}
                      onClick={() => setMobileOpen(false)}
                      className="group mx-4 mb-2 mt-1 flex items-center justify-between rounded-xl bg-[#f1f3f9] px-4 py-3 text-sm font-semibold text-ink"
                    >
                      <span>
                        <span className="block text-[11px] uppercase tracking-wider text-ink/55">
                          {featured.eyebrow}
                        </span>
                        {featured.title}
                      </span>
                      <Arrow />
                    </Link>
                  </div>
                </div>
              </li>
            ) : (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold text-ink ${
                    active === link.label ? "bg-lavender" : "hover:bg-lavender/60"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          )}
        </ul>
        <Link
          href="#contact"
          onClick={() => setMobileOpen(false)}
          className="btn-primary mt-2 block rounded-2xl px-4 py-3.5 text-center text-base font-semibold"
        >
          Speak to an Expert
        </Link>
      </div>
    </header>
  );
}
