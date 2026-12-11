import Link from "next/link";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CapabilityCard } from "@/components/capability-card";
import { AppWindow } from "@/components/app-window";
import { HomeHero } from "@/components/home-hero";
import { ReleaseTagBadge } from "@/components/release-tag";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconDownload,
  IconPin,
} from "@/components/icons";
import { capabilities, releaseNotes, site } from "@/lib/content";

export default function HomePage() {
  const latest = [...releaseNotes]
    .sort(
      (a, b) =>
        (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.date.localeCompare(a.date)
    )
    .slice(0, 3);
  const featured =
    capabilities.find((c) => c.id === "workspace") ?? capabilities[0];

  return (
    <>
      {/* ============ 首屏：品牌为主角 ============ */}
      <HomeHero />

      {/* ============ 产品能力 ============ */}
      <section className="py-section">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="产品能力"
              title="把专业工作需要的一切，收进一个客户端"
              description="四个核心方向，各自解决一个明确的问题——从性能到安全，逐一打磨。"
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item, i) => (
              <Reveal key={item.id} delay={i * 80}>
                <CapabilityCard item={item} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ============ 工作方式（文字 + 窗口示意） ============ */}
      <section className="border-y border-line bg-elevated py-section">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow={featured.purpose}
              title={featured.title}
              description={featured.summary}
            />
            <ul className="mt-8 flex flex-col gap-4">
              {featured.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <IconCheck className="h-3 w-3" />
                  </span>
                  <span className="text-muted">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/capabilities" variant="ghost" size="md">
                了解全部能力
                <IconArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <AppWindow />
          </Reveal>
        </Container>
      </section>

      {/* ============ 更新日志预览 ============ */}
      <section className="py-section">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="持续更新"
                title="最近的更新"
                description="我们保持稳定而频繁的迭代节奏，每个版本都有据可查。"
                className="max-w-2xl"
              />
              <ButtonLink href="/changelog" variant="secondary" size="md">
                全部日志
                <IconArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </Reveal>

          <div className="mt-12 divide-y divide-line overflow-hidden rounded-xl border border-line">
            {latest.map((note, i) => (
              <Reveal key={note.id} delay={i * 70}>
                <Link
                  href={`/changelog/${note.id}`}
                  className="group block p-5 transition-colors hover:bg-surface/40 md:p-6"
                >
                  <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-start md:gap-8">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        {note.pinned ? (
                          <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium text-foreground">
                            <IconPin className="h-3.5 w-3.5 text-accent" />
                            置顶
                          </span>
                        ) : null}
                        {note.tags.map((t) => (
                          <ReleaseTagBadge key={t} tag={t} />
                        ))}
                      </div>
                      <h3 className="mt-3 flex items-start gap-2 text-h3 font-semibold text-foreground">
                        <span className="min-w-0">{note.title}</span>
                        <IconArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-faint opacity-0 transition-opacity group-hover:opacity-100" />
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {note.summary}
                      </p>
                    </div>
                    <time
                      dateTime={note.date}
                      className="shrink-0 whitespace-nowrap font-mono text-sm text-faint md:text-right"
                    >
                      {note.date}
                    </time>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ============ 下载 CTA ============ */}
      <section className="pb-section">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-xl border border-line bg-hero px-8 py-14 text-center sm:px-16">
              <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-70" />
              <h2 className="mx-auto max-w-2xl text-balance text-h2 font-semibold text-foreground">
                准备好开始了吗？
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lead text-muted">
                下载 {site.name}，为你的桌面工作流带来一个稳定、快速、可扩展的中心。
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/download" variant="primary" size="lg">
                  <IconDownload className="h-[18px] w-[18px]" />
                  下载客户端
                </ButtonLink>
                <ButtonLink href="/members" variant="secondary" size="lg">
                  成员登录
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
