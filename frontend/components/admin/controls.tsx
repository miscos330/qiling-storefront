"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputCls =
  "h-10 w-full rounded-md border border-line bg-background px-3 text-sm text-foreground placeholder:text-faint transition-colors focus:border-accent focus:outline-none disabled:opacity-60";

/* 受控文本框 */
export function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
  mono,
  className,
  invalid,
  onBlur,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  mono?: boolean;
  className?: string;
  invalid?: boolean;
  onBlur?: () => void;
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      onBlur={onBlur}
      className={cn(
        inputCls,
        mono && "font-mono",
        invalid && "border-danger focus:border-danger",
        className
      )}
    />
  );
}

export function TextArea({
  value,
  onChange,
  placeholder,
  rows = 6,
  mono,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  mono?: boolean;
  className?: string;
}) {
  return (
    <textarea
      value={value}
      rows={rows}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        "w-full rounded-md border border-line bg-background p-3 text-sm leading-relaxed text-foreground placeholder:text-faint transition-colors focus:border-accent focus:outline-none",
        mono && "font-mono text-xs",
        className
      )}
    />
  );
}

export function Select({
  value,
  onChange,
  options,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  className?: string;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn(inputCls, "appearance-none", className)}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

/* 字段：标签 + 控件 + 提示/错误 */
export function Field({
  label,
  hint,
  error,
  children,
  aside,
}: {
  label: string;
  hint?: string;
  error?: string | null;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-foreground">{label}</span>
        {aside}
      </div>
      {children}
      {error ? (
        <span className="text-xs text-danger">{error}</span>
      ) : hint ? (
        <span className="text-xs text-faint">{hint}</span>
      ) : null}
    </div>
  );
}

/* 区块卡片 */
export function Panel({
  title,
  desc,
  actions,
  children,
  className,
}: {
  title?: string;
  desc?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-xl border border-line bg-surface p-5 sm:p-6", className)}>
      {title || actions ? (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title ? (
              <h2 className="text-h3 font-semibold text-foreground">{title}</h2>
            ) : null}
            {desc ? <p className="mt-1 text-sm text-muted">{desc}</p> : null}
          </div>
          {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

/* 后台页头 */
export function AdminPageHeader({
  title,
  desc,
  children,
}: {
  title: string;
  desc?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-h2 font-semibold text-foreground">{title}</h1>
        {desc ? <p className="mt-1.5 text-sm text-muted">{desc}</p> : null}
      </div>
      {children ? <div className="flex items-center gap-2">{children}</div> : null}
    </div>
  );
}

/* 危险操作二次确认：首次点击进入待确认，3 秒内再次点击执行 */
export function ConfirmButton({
  onConfirm,
  children,
  label = "确认？",
  className,
}: {
  onConfirm: () => void;
  children: ReactNode;
  label?: string;
  className?: string;
}) {
  const [armed, setArmed] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  function handleClick() {
    if (armed) {
      if (timer.current) window.clearTimeout(timer.current);
      setArmed(false);
      onConfirm();
    } else {
      setArmed(true);
      timer.current = window.setTimeout(() => setArmed(false), 3000);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-sm transition-colors",
        armed
          ? "border-danger bg-danger-soft text-danger"
          : "border-line text-muted hover:border-line-strong hover:text-foreground",
        className
      )}
    >
      {armed ? label : children}
    </button>
  );
}

/* 字符串数组编辑（要点、平台等） */
export function StringListEditor({
  items,
  onChange,
  placeholder = "输入一项…",
  addLabel = "添加一项",
}: {
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  addLabel?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          <TextInput
            value={item}
            placeholder={placeholder}
            onChange={(v) =>
              onChange(items.map((x, j) => (j === i ? v : x)))
            }
          />
          <button
            type="button"
            onClick={() => onChange(items.filter((_, j) => j !== i))}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line text-faint transition-colors hover:border-danger hover:text-danger"
            aria-label="删除该项"
          >
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, ""])}
        className="self-start rounded-md border border-dashed border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
      >
        + {addLabel}
      </button>
    </div>
  );
}
