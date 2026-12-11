"use client";

import { useState } from "react";
import { IconCheck, IconCopy } from "@/components/icons";
import { cn } from "@/lib/utils";

/** 单行可复制字段（用于 SHA-256 等校验值）。长值在框内横向滚动，不撑破布局。 */
export function CopyField({
  label,
  value,
  className,
}: {
  label?: string;
  value: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // 剪贴板不可用时静默失败
    }
  }

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label ? (
        <span className="text-eyebrow uppercase text-faint">{label}</span>
      ) : null}
      <div className="flex items-center gap-2 rounded-md border border-line bg-background px-3 py-2">
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-muted">
          {value}
        </code>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "已复制" : "复制校验值"}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-faint transition-colors hover:bg-surface hover:text-foreground"
        >
          {copied ? (
            <IconCheck className="h-4 w-4 text-success" />
          ) : (
            <IconCopy className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
