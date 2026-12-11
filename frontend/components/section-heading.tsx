import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** 区块标题：眉标 + 主标题 + 说明，统一版式 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      {eyebrow ? (
        <span className="inline-flex items-center gap-2 text-eyebrow font-medium uppercase text-accent">
          <span className="h-1 w-1 rounded-full bg-accent" />
          {eyebrow}
        </span>
      ) : null}
      <h2 className="max-w-prose text-balance text-h2 font-semibold text-foreground">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-prose text-lead text-muted",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
