import { cn } from "@/lib/utils";
import type { ReleaseTag } from "@/lib/content";

/** 标签色调：功能=强调色 / 修复=中性 / 重要=危险色 */
const styles: Record<ReleaseTag, { wrap: string; dot: string }> = {
  功能: { wrap: "border-accent/25 bg-accent-soft text-accent", dot: "bg-accent" },
  修复: { wrap: "border-line bg-surface text-muted", dot: "bg-faint" },
  重要: { wrap: "border-danger/25 bg-danger-soft text-danger", dot: "bg-danger" },
};

/** 发布说明标签：控制台风格 chip，留足内边距，避免拥挤。 */
export function ReleaseTagBadge({
  tag,
  className,
}: {
  tag: ReleaseTag;
  className?: string;
}) {
  const s = styles[tag];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1 text-xs font-medium",
        s.wrap,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
      {tag}
    </span>
  );
}
