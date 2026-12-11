import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { IconArrowRight } from "@/components/icons";

export type Tone = "accent" | "success" | "danger" | "neutral";

const dotClass: Record<Tone, string> = {
  accent: "bg-accent",
  success: "bg-success",
  danger: "bg-danger",
  neutral: "bg-faint",
};

const tagClass: Record<Tone, string> = {
  accent: "text-accent",
  success: "text-success",
  danger: "text-danger",
  neutral: "text-muted",
};

/**
 * 公告行：单行信息条。
 * - 默认 row 变体：用于公告/更新列表，配合父级 divide-y。
 * - inline 变体：紧凑独立条，用于首屏提示等（克制，非胶囊群）。
 */
export function AnnouncementRow({
  title,
  tag,
  tone = "accent",
  meta,
  href,
  inline = false,
  className,
}: {
  title: ReactNode;
  tag?: string;
  tone?: Tone;
  meta?: ReactNode;
  href?: string;
  inline?: boolean;
  className?: string;
}) {
  const inner = (
    <>
      <span
        className={cn("h-1.5 w-1.5 shrink-0 rounded-full", dotClass[tone])}
        aria-hidden="true"
      />
      {tag ? (
        <span
          className={cn(
            "shrink-0 text-eyebrow font-medium uppercase",
            tagClass[tone]
          )}
        >
          {tag}
        </span>
      ) : null}
      <span className="truncate text-sm text-foreground">{title}</span>
      <span className="ml-auto flex shrink-0 items-center gap-2 text-sm text-faint">
        {meta}
        {href ? (
          <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        ) : null}
      </span>
    </>
  );

  const inlineCls = inline
    ? "rounded-md border border-line bg-surface/60 px-3 py-2 backdrop-blur hover:border-line-strong"
    : "py-3.5 hover:bg-surface/40";

  const shared = cn(
    "group flex items-center gap-2.5 transition-colors",
    inlineCls,
    className
  );

  if (href) {
    return (
      <Link href={href} className={shared}>
        {inner}
      </Link>
    );
  }
  return <div className={shared}>{inner}</div>;
}
