import { Section } from "@/components";

export function ContactSection() {
  return (
    <Section id="contact">
      <div className="mx-auto w-full max-w-3xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Contact
        </h2>
        <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
          Prefer email? This is a great place for a short, direct call-to-action.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="mailto:you@example.com"
            className="inline-flex items-center justify-center rounded-md border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
          >
            you@example.com
          </a>
          <a
            href="#hero"
            className="inline-flex items-center justify-center rounded-md border border-white/15 px-5 py-3 text-sm font-medium text-white/90 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
          >
            Back to top
          </a>
        </div>
      </div>
    </Section>
  );
}

