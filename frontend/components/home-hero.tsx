"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { LogoMark } from "@/components/logo";
import { IconDownload } from "@/components/icons";
import { site } from "@/lib/content";

/**
 * 首屏：品牌为视觉主角。
 * 结构仅保留 品牌 / 主标题 / 辅助说明 / 主 CTA / 次 CTA。
 */
export function HomeHero() {
  const [offset, setOffset] = useState(0);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce.current) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() =>
        setOffset(Math.min(window.scrollY, 700))
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const contentStyle = {
    transform: `translate3d(0, ${offset * 0.12}px, 0)`,
    opacity: Math.max(0, 1 - offset / 560),
  };
  const glowStyle = {
    transform: `translate3d(0, ${offset * 0.22}px, 0)`,
  };

  return (
    <section className="relative isolate flex min-h-[calc(100svh_-_var(--header-h))] items-center overflow-hidden">
      <div
        aria-hidden
        className="hero-atmosphere absolute inset-0 -z-20 will-change-transform"
        style={glowStyle}
      />
      <div aria-hidden className="hero-vignette absolute inset-0 -z-20" />
      <div
        aria-hidden
        className="bg-noise absolute inset-0 -z-20 opacity-[0.05]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-b from-transparent to-background"
      />

      <Container>
        <div
          className="mx-auto flex max-w-3xl flex-col items-center text-center will-change-transform"
          style={contentStyle}
        >
          <LogoMark className="animate-fade-up h-12 w-12 sm:h-14 sm:w-14" />

          <h1
            className="animate-fade-up mt-6 text-[clamp(2.25rem,9vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-foreground"
            style={{ animationDelay: "80ms" }}
          >
            {site.name}
          </h1>

          <p
            className="animate-fade-up mt-6 text-[clamp(1.25rem,3vw,1.9rem)] font-medium text-foreground/90"
            style={{ animationDelay: "160ms" }}
          >
            {site.tagline}
          </p>

          <p
            className="animate-fade-up mt-4 max-w-xl text-lead text-muted"
            style={{ animationDelay: "240ms" }}
          >
            {site.heroLede}
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-col items-center gap-3 sm:flex-row"
            style={{ animationDelay: "320ms" }}
          >
            <ButtonLink href="/download" variant="primary" size="lg">
              <IconDownload className="h-[18px] w-[18px]" />
              获取客户端
            </ButtonLink>
            <ButtonLink href="/changelog" variant="secondary" size="lg">
              查看更新
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
