import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { IconArrowUpRight } from "@/components/icons";

type Variant = "default" | "muted" | "accent";

const variants: Record<Variant, string> = {
  // 动画下划线（.link-underline 见 globals.css）
  default: "link-underline text-foreground hover:text-foreground",
  muted: "text-muted hover:text-foreground transition-colors",
  accent: "text-accent hover:text-accent-hover transition-colors",
};

/** 正文内联链接。默认带从左生长的下划线动效；external 追加角标与安全属性。 */
export function TextLink({
  href,
  children,
  variant = "default",
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
}) {
  const isExternal = external ?? href.startsWith("http");
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-sm",
        variants[variant],
        className
      )}
      {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
      {isExternal ? (
        <IconArrowUpRight className="h-3.5 w-3.5 opacity-70" />
      ) : null}
    </Link>
  );
}
