import { Section } from "@/components";

export function AboutSection() {
  return (
    <Section id="about">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          About
        </h2>
        <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
          Write a short, focused intro about who you are, what you’re optimizing
          for, and the kind of problems you like working on.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-white/10 bg-white/5 p-6">
            <p className="text-sm font-medium text-white">What I do</p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Frontend engineering, UI architecture, and design systems.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-6">
            <p className="text-sm font-medium text-white">Tools</p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Next.js, TypeScript, Tailwind CSS, and modern React patterns.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

