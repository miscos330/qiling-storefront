import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/content";

/** 品牌标记：信号节点 + 前进箭头 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("text-accent", className ?? "h-7 w-7")}
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="3.5"
        width="25"
        height="25"
        rx="8"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="11" cy="16" r="2" fill="currentColor" />
      <circle cx="21" cy="16" r="2" fill="currentColor" />
      <path
        d="M13 16h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 带文字的品牌组合，默认链接回首页 */
export function Logo({
  className,
  asLink = true,
}: {
  className?: string;
  asLink?: boolean;
}) {
  const inner = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-display text-[1.05rem] font-semibold tracking-tight text-foreground sm:text-[1.15rem]">
        {site.name}
      </span>
    </span>
  );

  if (!asLink) return inner;

  return (
    <Link href="/" aria-label={`${site.name} 首页`} className="rounded-sm">
      {inner}
    </Link>
  );
}
