import Image from "next/image";
import Link from "next/link";
import Navbar from "./Navbar";
import HeroBackground from "./HeroBackground";

export default function Hero() {
  return (
    // Full-width hero, no border or rounded corners
    <section className="relative w-full">
      <div className="relative flex min-h-svh flex-col overflow-hidden">
        {/* Twinkling stars + rotating dotted globe */}
        <HeroBackground />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-6 lg:px-8">
          <Navbar />

          <div className="flex flex-1 flex-col items-center justify-center pb-16 pt-14 text-center sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
            {/* Badge: small pill, 13-14px medium text */}
            <span className="glass rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.78)_0%,rgba(255,255,255,0.5)_55%,rgba(169,214,245,0.85)_100%)] px-5 py-2.5 text-[12px] font-medium leading-none text-ink/90 sm:text-[13px]">
              Websites, SEO &amp; digital marketing for growing brands
            </span>

            {/* Two-line headline: line 1 bold, line 2 regular, same size, tight leading */}
            <h1 className="mt-7 font-display text-[40px] leading-[1.2] tracking-[-0.02em] text-ink sm:mt-8 sm:text-[54px] lg:text-[66px]">
              <span className="block font-semibold">Websites That Grow</span>
              <span className="block font-normal">Your Business</span>
            </h1>

            {/* Subtitle: line 1 larger, line 2 smaller; each stays on one line from md up */}
            <p className="mt-5 font-sans font-normal text-ink/85 sm:mt-6">
              <span className="block text-[15px] leading-[24px] md:whitespace-nowrap">
                Stand Out Online with Fast, Modern Websites &amp; Data-Driven Marketing
              </span>
              <span className="mt-1 block text-[15px] leading-[24px] md:whitespace-nowrap">
                Built by Mir Web Solutions, Your Growth Partner!
              </span>
            </p>

            <div className="mt-10 flex w-full flex-col items-stretch gap-3 sm:mt-12 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
              <Link
                href="#contact"
                className="btn-primary group flex h-12 items-center justify-between gap-3.5 rounded-full pl-6 pr-1.5 text-[15px] font-medium leading-none"
              >
                Schedule a call
                {/* Expert photo: /public/team/expert.jpg */}
                <Image
                  src="/team/expert.jpg"
                  alt="Talk to our expert"
                  width={240}
                  height={240}
                  className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-white/80 transition-transform duration-500 ease-smooth group-hover:scale-110"
                />
              </Link>
              <Link
                href="#work"
                className="btn-soft flex items-center justify-center gap-2.5 h-12 rounded-full px-7 text-[15px] font-medium leading-none"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
                </svg>
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
