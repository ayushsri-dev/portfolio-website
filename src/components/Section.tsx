import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, children, className }: SectionProps) {
  return (
    <section
      id={id}
      className={[
        "min-h-screen w-full bg-black text-white",
        "flex items-center justify-center",
        "py-20 sm:py-24",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Container>{children}</Container>
    </section>
  );
}

