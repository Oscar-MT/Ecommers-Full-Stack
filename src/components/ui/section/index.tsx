import { clsx } from "clsx";
import { HTMLAttributes } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export function Section({ className, children, ...props }: SectionProps) {
  return (
    <section className={clsx("py-12 md:py-16", className)} {...props}>
      {children}
    </section>
  );
}
