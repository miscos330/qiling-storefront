import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** 统一的内容宽度容器，横向 padding 使用间距 token */
export function Container({
  as: Tag = "div",
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-container px-gutter", className)}>
      {children}
    </Tag>
  );
}
