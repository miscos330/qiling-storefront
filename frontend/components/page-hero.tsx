import type { ReactNode } from "react";
import { Container } from "@/components/container";

/** 内页统一头部（h1 层级），与首页 Hero 视觉语言一致 */
export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-hero">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid" />
      <Container className="py-20 md:py-24">
        <div className="flex max-w-3xl flex-col gap-5">
          <span className="inline-flex items-center gap-2 text-eyebrow font-medium uppercase text-accent">
            <span className="h-1 w-1 rounded-full bg-accent" />
            {eyebrow}
          </span>
          <h1 className="text-balance text-display font-semibold text-foreground">
            {title}
          </h1>
          {description ? (
            <p className="max-w-prose text-lead text-muted">{description}</p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
