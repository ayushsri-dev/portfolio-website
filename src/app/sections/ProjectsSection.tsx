import { Section } from "@/components";

const projects = [
  {
    title: "Project One",
    description: "A concise, outcome-focused description of the project.",
    tags: ["Next.js", "TypeScript"],
  },
  {
    title: "Project Two",
    description: "What it does, who it helps, and what you learned.",
    tags: ["Tailwind", "UI"],
  },
  {
    title: "Project Three",
    description: "A small line that hints at the technical depth.",
    tags: ["APIs", "React"],
  },
];

export function ProjectsSection() {
  return (
    <Section id="projects">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Projects
        </h2>
        <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
          A small selection of work. Keep it focused: impact, constraints, and
          your role.
        </p>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.title}
            className="rounded-lg border border-white/10 bg-white/5 p-6"
          >
            <h3 className="text-base font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              {p.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-white/10 bg-black/40 px-2.5 py-1 text-xs text-white/75"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

