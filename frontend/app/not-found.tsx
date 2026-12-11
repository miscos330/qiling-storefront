import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { IconArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-hero">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid" />
      <Container className="flex min-h-[calc(100svh_-_var(--header-h))] flex-col items-center justify-center py-24 text-center">
        <span className="font-mono text-eyebrow uppercase text-accent">
          404
        </span>
        <h1 className="mt-4 text-display font-semibold text-foreground">
          页面走丢了
        </h1>
        <p className="mt-4 max-w-md text-lead text-muted">
          你访问的页面不存在，或已被移动。返回首页继续浏览。
        </p>
        <div className="mt-8">
          <ButtonLink href="/" variant="primary" size="lg">
            返回首页
            <IconArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
