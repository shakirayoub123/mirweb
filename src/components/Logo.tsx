import Image from "next/image";
import Link from "next/link";

/*
 * The logo files in /public/brand are white-on-transparent.
 * We use them as CSS masks so the shape is your exact logo,
 * while the colour comes from the UI (gradient / navy / white).
 */

type Tone = "brand" | "navy" | "black" | "white";

const fills: Record<Tone, string> = {
  // Navy bottom-left → brand blue top-right, like the original logo
  brand: "linear-gradient(35deg, #00003f 0%, #0a0a45 30%, #0b3f8f 55%, #0e7fc6 80%)",
  navy: "#0a0a45",
  black: "#000000",
  white: "#ffffff",
};

function Masked({
  src,
  ratio,
  tone,
  className,
}: {
  src: string;
  ratio: string;
  tone: Tone;
  className: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
      style={{
        aspectRatio: ratio,
        background: fills[tone],
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}

/** Just the symbol. Size it with a height class, e.g. "h-9". */
export function LogoMark({ className = "h-9", tone = "brand" }: { className?: string; tone?: Tone }) {
  return <Masked src="/brand/logo-mark.png" ratio="650 / 823" tone={tone} className={className} />;
}

/** "Mir Web Solutions / Your Growth Partner" text. Size it with a height class. */
export function LogoWordmark({ className = "h-7", tone = "navy" }: { className?: string; tone?: Tone }) {
  return <Masked src="/brand/logo-wordmark.png" ratio="1401 / 232" tone={tone} className={className} />;
}

/** Stacked logo (symbol above text), e.g. for a footer. */
export function LogoStacked({ className = "h-24", tone = "navy" }: { className?: string; tone?: Tone }) {
  return <Masked src="/brand/logo-full.png" ratio="1401 / 1073" tone={tone} className={className} />;
}

/**
 * Navbar logo: your original stacked layout (symbol above text).
 * Uses pre-coloured PNGs rendered at 3x for crisp edges:
 *   logo-mark-color.png      123x156  (gradient navy -> brand blue)
 *   logo-wordmark-color.png  471x78   (navy)
 */
export default function Logo() {
  return (
    <Link
      href="/"
      className="flex w-fit shrink-0 flex-col items-center gap-0.5 justify-self-start transition-opacity hover:opacity-85"
      aria-label="Mir Web Solutions home"
    >
      <Image
        src="/brand/logo-mark-color.png"
        alt=""
        width={123}
        height={156}
        priority
        className="h-9 w-auto sm:h-[44px]"
      />
      <Image
        src="/brand/logo-wordmark-color.png"
        alt="Mir Web Solutions – Your Growth Partner"
        width={471}
        height={78}
        priority
        className="h-[18px] w-auto sm:h-[22px]"
      />
    </Link>
  );
}
