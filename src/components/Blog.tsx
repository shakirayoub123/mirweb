import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

/* ---------- Dummy posts (replace with real data / CMS) ---------- */

type Post = {
  tag: string;
  title: string;
  href: string;
  image: { src: string; alt: string };
};

const posts: Post[] = [
  {
    tag: "Digital Advertising",
    title: "TikTok advertising for e-commerce: strategies and best practices",
    href: "#blog-tiktok-ads",
    image: { src: "/blog/web-design.jpg", alt: "Designer sketching website wireframes at a desk" },
  },
  {
    tag: "Digital Advertising",
    title: "Evaluating the effectiveness of Facebook ads for DTC e-commerce",
    href: "#blog-facebook-ads",
    image: { src: "/blog/seo.jpg", alt: "Laptop displaying an SEO analytics dashboard with traffic charts" },
  },
  {
    tag: "Content & Creative",
    title: "Creating engaging TikTok ads: best practices and examples",
    href: "#blog-tiktok-creative",
    image: { src: "/blog/marketing.jpg", alt: "Laptop showing social media analytics on a desk" },
  },
];

export default function Blog() {
  return (
    <section
      id="blogs"
      className="flex flex-col justify-center bg-white py-16 sm:py-20 lg:min-h-svh lg:py-10"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 className="font-display text-[36px] font-normal leading-[1.15] tracking-[-0.02em] sm:text-[44px] xl:text-[56px]">
            <span className="block text-ink/45">Powering Your Business.</span>
            <span className="block font-serif italic text-ink">Read Our Blog</span>
          </h2>

          <p className="max-w-xl text-base leading-[24px] text-ink/80 lg:pb-2">
            Discover practical guides and real success stories. We&apos;re here to inspire,
            educate and help you grow, so you can unlock the full potential of your
            website and online marketing.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-[clamp(2rem,5vh,3.5rem)] lg:grid-cols-3 lg:gap-6 xl:gap-8">
          {posts.map((post, i) => (
            <Reveal key={post.title} variant="up" delay={i * 120}>
            <Link href={post.href} className="group block">
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-ink/5">
                <Image
                  src={post.image.src}
                  alt={post.image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  quality={90}
                  className="object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.05]"
                />
              </div>

              {/* Tag — lavender pill, brand color on hover */}
              <span className="mt-5 inline-flex items-center rounded-full bg-lavender px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                {post.tag}
              </span>

              {/* Title */}
              <h3 className="mt-3 max-w-md font-display text-lg font-bold leading-snug tracking-[-0.01em] text-ink transition-colors duration-500 ease-smooth group-hover:text-brand xl:text-xl">
                {post.title}
              </h3>
            </Link>
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center lg:mt-[clamp(1.5rem,4vh,3rem)]">
          <Link
            href="#blogs"
            className="btn-primary rounded-full px-8 py-4 text-sm font-semibold sm:text-base"
          >
            Discover Our Blog
          </Link>
        </div>
      </div>
    </section>
  );
}
