import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={["w-full max-w-5xl px-6 sm:px-10", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}

