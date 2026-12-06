import Image from "next/image";
import Link from "next/link";

/*
 * About / Case study section.
 * Content: Mir Web Solutions. Founder photo and social links pulled from mirwebsolutions.com.
 */

const bullets = [
  "Designed and developed fast, modern websites built around each client's brand identity.",
  "Shipped SEO + conversion strategies that rank higher on Google and lift ROAS by 3x and more.",
  "Delivered ongoing digital marketing across social, search and content to grow bookings every month.",
];

const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/mirwebsolutions",
  twitter: "https://twitter.com/mirwebsolutions",
  instagram: "https://www.instagram.com/mirwebsolutions/",
};

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f1eefc] text-ink/80 transition-colors hover:bg-lavender hover:text-ink"
    >
      {children}
    </a>
  );
}

/* Elegant SVG line + area chart with soft gridlines and data points. */
function GrowthChart() {
  return (
    <svg
      viewBox="0 0 220 120"
      preserveAspectRatio="none"
      className="mt-auto w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="growthFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0e7fc6" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#0e7fc6" stopOpacity="0.25" />
          <stop offset="1" stopColor="#0e7fc6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="growthLine" x1="0" x2="1" y1="1" y2="0">
          <stop offset="0" stopColor="#4ba8ec" />
          <stop offset="1" stopColor="#8ecbf3" />
        </linearGradient>
      </defs>

      {/* Subtle horizontal gridlines */}
      <line x1="0" y1="30" x2="220" y2="30" stroke="rgba(255,255,255,0.06)" strokeWidth="0.6" />
      <line x1="0" y1="60" x2="220" y2="60" stroke="rgba(255,255,255,0.06)" strokeWidth="0.6" />
      <line x1="0" y1="90" x2="220" y2="90" stroke="rgba(255,255,255,0.06)" strokeWidth="0.6" />

      {/* Area under the curve */}
      <path
        d="M 0 100 C 30 98 55 90 80 72 C 102 56 125 42 150 28 C 172 16 195 10 220 6 L 220 120 L 0 120 Z"
        fill="url(#growthFill)"
      />

      {/* Smooth line */}
      <path
        d="M 0 100 C 30 98 55 90 80 72 C 102 56 125 42 150 28 C 172 16 195 10 220 6"
        fill="none"
        stroke="url(#growthLine)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Data-point markers */}
      {[
        { x: 40, y: 93 },
        { x: 95, y: 64 },
        { x: 155, y: 25 },
        { x: 205, y: 8 },
      ].map((p) => (
        <g key={`${p.x}-${p.y}`}>
          <circle cx={p.x} cy={p.y} r="4.5" fill="#0e7fc6" opacity="0.25" />
          <circle cx={p.x} cy={p.y} r="2.4" fill="#ffffff" />
        </g>
      ))}
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12 sm:flex-row sm:items-center sm:gap-10 lg:gap-16">
          {/* ---------- LEFT: Case-study collage ---------- */}
          <div className="relative mx-auto aspect-square w-full max-w-[560px] shrink-0 basis-1/2 overflow-hidden rounded-[36px] bg-[linear-gradient(140deg,#efe9ff_0%,#e4e1ff_40%,#c8d7fb_80%,#b8ddf6_100%)] shadow-[0_28px_60px_-28px_rgba(10,10,69,0.35)]">
            {/* Ambient blobs */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,#cbc3fc,transparent)] opacity-70" />
            <div className="pointer-events-none absolute -bottom-14 -left-16 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,#8ec9f0,transparent)] opacity-50" />

            {/* 1 · Team-at-work card — behind, top-right */}
            <div className="absolute right-[10%] top-[5%] w-[28%] rotate-[4deg] rounded-2xl bg-white p-2 shadow-[0_18px_40px_-20px_rgba(10,10,69,0.45)]">
              <div className="aspect-[3/4] overflow-hidden rounded-xl bg-[linear-gradient(140deg,#dce9fb_0%,#f1eefc_100%)]">
                <Image
                  src="/work/ux-tablet.jpg"
                  alt="Designing a website on a tablet at Mir Web Solutions"
                  width={320}
                  height={420}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* 2 · Dark metric card — DOMINANT, center */}
            <div className="absolute left-1/2 top-[18%] flex aspect-[3/4] w-[48%] -translate-x-1/2 flex-col rounded-2xl bg-navy p-4 text-white shadow-[0_32px_70px_-24px_rgba(10,10,69,0.7)]">
              <p className="text-right text-[10.5px] font-medium uppercase tracking-[0.12em] text-white/75">
                Increase in ROAS
              </p>
              <p className="mt-0.5 text-right font-display text-[30px] font-bold leading-none tracking-tight sm:text-[34px]">
                340%
              </p>
              <GrowthChart />
            </div>

            {/* 3 · Founder card — top-left, overlapping dark card */}
            <div className="absolute left-[5%] top-[13%] w-[38%] -rotate-[3deg] rounded-2xl bg-white p-2 shadow-[0_22px_50px_-22px_rgba(10,10,69,0.5)]">
              <div
                className="relative aspect-square overflow-hidden rounded-xl bg-[linear-gradient(140deg,#dce9fb_0%,#cbc3fc_100%)]"
              >
                <Image
                  src="/brand/theceo.jpeg"
                  alt="Aaqib Qayoom, CEO & Founder of Mir Web Solutions"
                  width={640}
                  height={640}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-2 pb-1 text-center">
                <p className="font-display text-sm font-bold leading-tight text-ink">Aaqib Qayoom</p>
                <p className="mt-0.5 text-[11px] text-ink/70">CEO &amp; Founder</p>
              </div>
            </div>

            {/* 4 · Brand pill — hanging off the right of the dark card */}
            <div className="absolute bottom-[32%] right-[4%] -rotate-[2deg] rounded-full bg-white px-5 py-2.5 shadow-[0_18px_40px_-20px_rgba(10,10,69,0.4)]">
              <p className="font-display text-[15px] font-bold tracking-tight text-ink">
                mir web solutions<span className="text-brand">.</span>
              </p>
            </div>

            {/* 5 · Social icons pill — bottom-left, overlapping the dark card */}
            <div className="absolute bottom-[10%] left-[20%] -rotate-[1deg] flex items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-[0_18px_40px_-20px_rgba(10,10,69,0.4)]">
              <SocialIcon href={SOCIAL_LINKS.facebook} label="Mir Web Solutions on Facebook">
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                  <path d="M11.5 20H8.1v-7.5H6V10h2.1V8.3c0-2.3 1.1-3.8 3.9-3.8 1 0 2 .1 2 .1v2.4h-1.2c-1.1 0-1.4.6-1.4 1.5V10h2.6l-.4 2.5H11.5V20z" />
                </svg>
              </SocialIcon>
              <SocialIcon href={SOCIAL_LINKS.twitter} label="Mir Web Solutions on X">
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                  <path d="M15.4 2h2.8L12 9.1 19 18h-5.4l-4.2-5.4L4.5 18H1.8l6.6-7.5L1.2 2h5.5l3.8 5 4.9-5zm-1 14.4h1.5L6.1 3.5H4.5l9.9 12.9z" />
                </svg>
              </SocialIcon>
              <SocialIcon href={SOCIAL_LINKS.instagram} label="Mir Web Solutions on Instagram">
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                  <path d="M10 2c2.2 0 2.4 0 3.3.1.9 0 1.4.2 1.7.3.4.2.7.4 1 .7s.5.6.7 1c.1.3.3.8.3 1.7.1.9.1 1.1.1 3.3s0 2.4-.1 3.3c0 .9-.2 1.4-.3 1.7-.2.4-.4.7-.7 1s-.6.5-1 .7c-.3.1-.8.3-1.7.3-.9.1-1.1.1-3.3.1s-2.4 0-3.3-.1c-.9 0-1.4-.2-1.7-.3-.4-.2-.7-.4-1-.7s-.5-.6-.7-1c-.1-.3-.3-.8-.3-1.7C2 12.4 2 12.2 2 10s0-2.4.1-3.3c0-.9.2-1.4.3-1.7.2-.4.4-.7.7-1s.6-.5 1-.7c.3-.1.8-.3 1.7-.3C6.6 2 6.8 2 9 2h1zm0-1.5c-2.2 0-2.5 0-3.4.1-.9 0-1.5.2-2.1.4-.6.2-1.1.5-1.6 1S1.1 2.9.9 3.5c-.2.6-.4 1.2-.4 2.1C.5 6.5.5 6.8.5 9v2c0 2.2 0 2.5.1 3.4 0 .9.2 1.5.4 2.1.2.6.5 1.1 1 1.6s1 .8 1.6 1c.6.2 1.2.4 2.1.4.9.1 1.2.1 3.4.1h1c2.2 0 2.5 0 3.4-.1.9 0 1.5-.2 2.1-.4.6-.2 1.1-.5 1.6-1s.8-1 1-1.6c.2-.6.4-1.2.4-2.1.1-.9.1-1.2.1-3.4V9c0-2.2 0-2.5-.1-3.4 0-.9-.2-1.5-.4-2.1-.2-.6-.5-1.1-1-1.6s-1-.8-1.6-1c-.6-.2-1.2-.4-2.1-.4C12.5.5 12.2.5 10 .5zM10 5A5 5 0 1 0 10 15 5 5 0 1 0 10 5zm0 8.3A3.3 3.3 0 1 1 10 6.7a3.3 3.3 0 0 1 0 6.6zM15.3 3.4a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* ---------- RIGHT: Copy ---------- */}
          <div className="sm:basis-1/2">
            <span className="inline-flex items-center rounded-full border border-ink/20 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
              Case Study
            </span>

            <h2 className="mt-5 font-display text-[36px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[44px] xl:text-[52px]">
              Boosting Growth &amp; Conversions With{" "}
              <span className="font-serif font-normal italic text-ink">Mir Web Solutions</span>
            </h2>

            <ol className="mt-7 space-y-5">
              {bullets.map((text, i) => (
                <li key={i} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink/25 font-display text-[11px] font-semibold text-ink">
                    {i + 1}
                  </span>
                  <span className="text-[15px] leading-[24px] text-ink/85">{text}</span>
                </li>
              ))}
            </ol>

            <Link
              href="#contact"
              className="btn-primary mt-9 inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold sm:text-base"
            >
              Learn More
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4" aria-hidden="true">
                <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
