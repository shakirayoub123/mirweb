import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Reveal variant="up">
        <Showcase />
      </Reveal>
      <Reveal variant="up" delay={60}>
        <About />
      </Reveal>
      <Reveal variant="up" delay={60}>
        <Testimonials />
      </Reveal>
      <Reveal variant="up" delay={60}>
        <Blog />
      </Reveal>
    </main>
  );
}
