import { Section } from "@/components";

export function HeroSection() {
  return (
    <Section id="hero">
      <div className="text-center">
        <p className="text-sm tracking-wider text-white/70">PORTFOLIO</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          Hi, I’m <span className="text-white">Your Name</span>.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          I build clean, accessible web experiences with modern tools.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-md border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md border border-white/15 px-5 py-3 text-sm font-medium text-white/90 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
          >
            Contact
          </a>
        </div>
      </div>
    </Section>
  );
}

