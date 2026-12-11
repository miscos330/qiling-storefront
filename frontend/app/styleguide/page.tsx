import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { Button, ButtonLink } from "@/components/button";
import { TextLink } from "@/components/text-link";
import { AnnouncementRow } from "@/components/announcement-row";
import { ReleaseTagBadge } from "@/components/release-tag";
import { CapabilityCard } from "@/components/capability-card";
import { IconArrowRight, IconDownload } from "@/components/icons";
import { capabilities } from "@/lib/content";

export const metadata: Metadata = {
  title: "组件预览",
  description: "Qiling Storefront 设计系统：设计 token 与基础组件的可视化预览。",
};

/* —— 预览分区容器（左侧粘性标签 + 右侧内容） —— */
function Block({
  title,
  desc,
  children,
}: {
  title: string;
  desc?: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-line py-14">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-12">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-h3 font-semibold text-foreground">{title}</h2>
            {desc ? <p className="mt-2 text-sm text-muted">{desc}</p> : null}
          </div>
          <div className="min-w-0">{children}</div>
        </div>
      </Container>
    </section>
  );
}

function Swatch({
  cls,
  name,
  note,
}: {
  cls: string;
  name: string;
  note?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className={`h-16 rounded-lg border border-line ${cls}`} />
      <div className="flex flex-col">
        <span className="font-mono text-xs text-foreground">{name}</span>
        {note ? <span className="text-xs text-faint">{note}</span> : null}
      </div>
    </div>
  );
}

const bgLayers = [
  { cls: "bg-background", name: "background", note: "#09090d 画布" },
  { cls: "bg-elevated", name: "elevated", note: "#0e0e14 区块带" },
  { cls: "bg-surface", name: "surface", note: "#13131b 卡片" },
  { cls: "bg-surface-hover", name: "surface-hover", note: "#1a1a24 悬停" },
];
const strokes = [
  { cls: "bg-line", name: "line", note: "#22222e" },
  { cls: "bg-line-strong", name: "line-strong", note: "#303040" },
];
const brandColors = [
  { cls: "bg-accent", name: "accent", note: "#6f63e8 主强调" },
  { cls: "bg-accent-hover", name: "accent-hover", note: "#8479f4" },
  { cls: "bg-accent-soft", name: "accent-soft", note: "13% 底" },
];
const semanticColors = [
  { cls: "bg-success", name: "success", note: "#3db582" },
  { cls: "bg-success-soft", name: "success-soft", note: "13% 底" },
  { cls: "bg-danger", name: "danger", note: "#e25c61" },
  { cls: "bg-danger-soft", name: "danger-soft", note: "13% 底" },
];

const radii = [
  { cls: "rounded-sm", name: "sm · 6px" },
  { cls: "rounded-md", name: "md · 8px" },
  { cls: "rounded-lg", name: "lg · 10px" },
  { cls: "rounded-xl", name: "xl · 12px" },
];

const typeScale = [
  { cls: "text-wordmark font-display font-semibold", label: "wordmark", sample: "Qiling Storefront" },
  { cls: "text-display font-display font-semibold", label: "display", sample: "为专注工作而生" },
  { cls: "text-h2 font-display font-semibold", label: "h2", sample: "标题二 · Heading" },
  { cls: "text-h3 font-display font-semibold", label: "h3", sample: "标题三 · Subhead" },
  { cls: "text-lead text-muted", label: "lead", sample: "引导段落，用于区块说明文字。" },
  { cls: "text-base", label: "body", sample: "正文 Body：清晰、专业、易读。" },
  { cls: "text-eyebrow font-medium uppercase text-accent", label: "eyebrow", sample: "眉标 EYEBROW" },
  { cls: "font-mono text-sm text-foreground", label: "mono", sample: "v2.4.0 · SHA-256" },
];

export default function StyleguidePage() {
  return (
    <>
      <PageHero
        eyebrow="设计系统"
        title="组件预览"
        description="统一的设计 token 与基础组件，先在此校准，再套用到各路由。修改集中在 globals.css 与 tailwind.config.ts。"
      />

      {/* 字体 */}
      <Block title="字体" desc="展示体 Fraunces + 思源宋体；正文 Manrope + 思源黑体。">
        <div className="flex flex-col gap-8">
          <div className="rounded-xl border border-line bg-surface p-6">
            <p className="text-eyebrow uppercase text-faint">展示体 / Display</p>
            <p className="mt-3 font-display text-[2rem] font-semibold leading-tight text-foreground">
              把复杂收拾干净 · Refined by design
            </p>
            <p className="mt-2 text-sm text-muted">
              Fraunces（拉丁）· Noto Serif SC 思源宋体（中文）
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6">
            <p className="text-eyebrow uppercase text-faint">正文 / Body</p>
            <p className="mt-3 max-w-prose text-lead text-foreground">
              Qiling Storefront 是面向团队的桌面工作台。The quick brown fox jumps
              over the lazy dog —— 0123456789。
            </p>
            <p className="mt-2 text-sm text-muted">
              Manrope（拉丁）· Noto Sans SC 思源黑体（中文）
            </p>
          </div>
        </div>
      </Block>

      {/* 字号 */}
      <Block title="字号" desc="全部为响应式 clamp，成对定义行高与字距。">
        <div className="flex flex-col divide-y divide-line">
          {typeScale.map((t) => (
            <div
              key={t.label}
              className="grid grid-cols-[80px_1fr] items-baseline gap-4 py-4"
            >
              <span className="font-mono text-xs text-faint">{t.label}</span>
              <span className={`truncate ${t.cls}`}>{t.sample}</span>
            </div>
          ))}
        </div>
      </Block>

      {/* 颜色 */}
      <Block title="颜色" desc="深色背景层级 + 单一冷色强调 + 语义成功/危险色。">
        <div className="flex flex-col gap-8">
          <div>
            <p className="mb-3 text-sm text-muted">背景层级</p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {bgLayers.map((s) => (
                <Swatch key={s.name} {...s} />
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm text-muted">描边</p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {strokes.map((s) => (
                <Swatch key={s.name} {...s} />
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm text-muted">主强调色</p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {brandColors.map((s) => (
                <Swatch key={s.name} {...s} />
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm text-muted">语义色</p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {semanticColors.map((s) => (
                <Swatch key={s.name} {...s} />
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm text-muted">文本</p>
            <div className="flex flex-col gap-1.5 rounded-lg border border-line bg-surface p-5">
              <span className="text-foreground">foreground · 主文本</span>
              <span className="text-muted">muted · 次文本</span>
              <span className="text-faint">faint · 辅助文本</span>
            </div>
          </div>
        </div>
      </Block>

      {/* 圆角与阴影 */}
      <Block title="圆角 / 阴影" desc="圆角克制；能用描边就不用阴影。">
        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {radii.map((r) => (
              <div key={r.name} className="flex flex-col gap-2">
                <div
                  className={`h-16 border border-line-strong bg-surface ${r.cls}`}
                />
                <span className="font-mono text-xs text-faint">{r.name}</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="flex flex-col gap-2">
              <div className="h-16 rounded-lg border border-line bg-surface shadow-card" />
              <span className="font-mono text-xs text-faint">shadow-card</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="h-16 rounded-lg border border-line bg-surface shadow-pop" />
              <span className="font-mono text-xs text-faint">shadow-pop</span>
            </div>
          </div>
        </div>
      </Block>

      {/* 按钮 */}
      <Block title="按钮" desc="四个变体 × 三个尺寸；圆角克制、无阴影。">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">主要按钮</Button>
            <Button variant="secondary">次要按钮</Button>
            <Button variant="ghost">幽灵按钮</Button>
            <Button variant="danger">危险操作</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="sm">
              小
            </Button>
            <Button variant="primary" size="md">
              中
            </Button>
            <Button variant="primary" size="lg">
              <IconDownload className="h-[18px] w-[18px]" />
              大 · 带图标
            </Button>
            <Button variant="primary" disabled>
              禁用
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href="/download" variant="secondary">
              链接型按钮
              <IconArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </Block>

      {/* 链接 */}
      <Block title="链接" desc="正文内联链接，默认带从左生长的下划线动效。">
        <div className="flex flex-col gap-4 text-lead text-muted">
          <p>
            这是一段正文，其中包含一个
            <TextLink href="#" className="mx-1">
              默认链接
            </TextLink>
            ，鼠标悬停可见下划线动画。
          </p>
          <p className="flex flex-wrap items-center gap-4 text-base">
            <TextLink href="#" variant="muted">
              次要链接
            </TextLink>
            <TextLink href="#" variant="accent">
              强调链接
            </TextLink>
            <TextLink href="https://example.com" variant="accent">
              外部链接
            </TextLink>
          </p>
        </div>
      </Block>

      {/* 公告行 */}
      <Block title="公告行" desc="单行信息条，用于公告与更新列表；行内变体用于首屏提示。">
        <div className="flex flex-col gap-8">
          <div className="overflow-hidden rounded-lg border border-line px-4">
            <div className="divide-y divide-line">
              <AnnouncementRow
                tone="accent"
                tag="新功能"
                title="全新命令面板，全局搜索项目与操作"
                meta="v2.4.0"
                href="/changelog"
              />
              <AnnouncementRow
                tone="success"
                tag="安全"
                title="工作区同步默认启用端到端加密"
                meta="v2.2.0"
                href="/changelog"
              />
              <AnnouncementRow
                tone="danger"
                tag="重要"
                title="v2.1 及更早版本将于下月停止维护"
                meta="公告"
              />
              <AnnouncementRow
                tone="neutral"
                title="服务状态：全部正常"
                meta="status"
              />
            </div>
          </div>
          <div className="max-w-md">
            <AnnouncementRow
              inline
              tone="accent"
              tag="v2.4.0"
              title="全新命令面板已发布"
              href="/changelog"
            />
          </div>
        </div>
      </Block>

      {/* 更新标签与卡片 */}
      <Block title="标签 / 卡片" desc="发布说明标签为控制台风格 chip；能力卡片为描边卡。">
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-line bg-surface p-5">
            <ReleaseTagBadge tag="功能" />
            <ReleaseTagBadge tag="修复" />
            <ReleaseTagBadge tag="重要" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {capabilities.slice(0, 2).map((item) => (
              <CapabilityCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </Block>
    </>
  );
}
