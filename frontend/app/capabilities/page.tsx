import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/button";
import { iconByName, IconArrowRight, IconCheck, type IconName } from "@/components/icons";
import { capabilities, site } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "产品能力",
  description: `${site.name} 的四大核心能力：统一工作区、原生性能、可扩展生态与安全隐私。`,
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="产品能力"
        title="为专业工作打磨的每一处细节"
        description="四个核心方向，每一个都只解决一个明确的问题。下面逐一展开。"
      />

      <div className="divide-y divide-line">
        {capabilities.map((item, i) => {
          const Icon = iconByName[item.icon as IconName];
          const flip = i % 2 === 1;
          return (
            <section key={item.id} className="py-section">
              <Container>
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  {/* 文字 */}
                  <Reveal className={cn(flip && "lg:order-2")}>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-sm text-faint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent-soft text-accent">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="text-eyebrow uppercase text-accent">
                        {item.purpose}
                      </span>
                    </div>
                    <h2 className="mt-6 text-h2 font-semibold text-foreground">
                      {item.title}
                    </h2>
                    <p className="mt-4 max-w-prose text-lead text-muted">
                      {item.summary}
                    </p>
                    <ul className="mt-8 flex flex-col gap-4">
                      {item.points.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                            <IconCheck className="h-3 w-3" />
                          </span>
                          <span className="text-muted">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>

                  {/* 装饰面板 */}
                  <Reveal delay={120} className={cn(flip && "lg:order-1")}>
                    <div className="relative overflow-hidden rounded-xl border border-line-strong bg-gradient-to-br from-surface to-elevated p-8 shadow-card">
                      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
                      <div className="relative flex flex-col gap-5">
                        <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-accent-soft text-accent">
                          <Icon className="h-7 w-7" />
                        </span>
                        <div className="flex flex-col gap-2.5">
                          <div className="h-2.5 w-2/3 rounded-full bg-line-strong" />
                          <div className="h-2.5 w-4/5 rounded-full bg-line" />
                          <div className="h-2.5 w-1/2 rounded-full bg-line" />
                        </div>
                        <div className="grid grid-cols-3 gap-2.5 pt-2">
                          {[0, 1, 2].map((k) => (
                            <div
                              key={k}
                              className="h-16 rounded-lg border border-line bg-background/50"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </Container>
            </section>
          );
        })}
      </div>

      {/* 页尾引导 */}
      <section className="border-t border-line bg-elevated py-section">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-2xl text-balance text-h2 font-semibold text-foreground">
            这些能力，下载即可上手
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/download" variant="primary" size="lg">
              下载客户端
            </ButtonLink>
            <ButtonLink href="/changelog" variant="secondary" size="lg">
              查看更新
              <IconArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
