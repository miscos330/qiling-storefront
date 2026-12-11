"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ReleaseTagBadge } from "@/components/release-tag";
import { IconArrowRight, IconPin } from "@/components/icons";
import { cn } from "@/lib/utils";
import type { ReleaseNote, ReleaseTag } from "@/lib/content";

const ALL_TAGS: ReleaseTag[] = ["功能", "修复", "重要"];

export function ReleaseList({ notes }: { notes: ReleaseNote[] }) {
  const [active, setActive] = useState<ReleaseTag | null>(null);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: notes.length };
    for (const t of ALL_TAGS) c[t] = notes.filter((n) => n.tags.includes(t)).length;
    return c;
  }, [notes]);

  const list = useMemo(() => {
    const filtered = active
      ? notes.filter((n) => n.tags.includes(active))
      : notes;
    // 置顶优先，其次按日期倒序
    return [...filtered].sort(
      (a, b) =>
        (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.date.localeCompare(a.date)
    );
  }, [notes, active]);

  return (
    <div>
      {/* 筛选栏 */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="按标签筛选"
      >
        <FilterButton
          label="全部"
          count={counts.all}
          active={active === null}
          onClick={() => setActive(null)}
        />
        {ALL_TAGS.map((t) => (
          <FilterButton
            key={t}
            label={t}
            count={counts[t]}
            active={active === t}
            onClick={() => setActive(t)}
          />
        ))}
      </div>

      {/* 列表 */}
      <div className="mt-8 divide-y divide-line overflow-hidden rounded-xl border border-line">
        {list.map((note) => (
          <Link
            key={note.id}
            href={`/changelog/${note.id}`}
            className="group block p-5 transition-colors hover:bg-surface/40 md:p-6"
          >
            <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-start md:gap-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {note.pinned ? (
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium text-foreground">
                      <IconPin className="h-3.5 w-3.5 text-accent" />
                      置顶
                    </span>
                  ) : null}
                  {note.tags.map((t) => (
                    <ReleaseTagBadge key={t} tag={t} />
                  ))}
                </div>

                <h2 className="mt-3 flex items-start gap-2 text-h3 font-semibold text-foreground">
                  <span className="min-w-0">{note.title}</span>
                  <IconArrowRight className="mt-1 h-4 w-4 shrink-0 text-faint opacity-0 transition-opacity group-hover:opacity-100" />
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {note.summary}
                </p>
              </div>

              {/* 日期列：独立成列、不换行、不裁切 */}
              <div className="flex shrink-0 items-center gap-3 text-faint md:flex-col md:items-end md:gap-1 md:text-right">
                <time
                  dateTime={note.date}
                  className="whitespace-nowrap font-mono text-sm"
                >
                  {note.date}
                </time>
                {note.version ? (
                  <span className="whitespace-nowrap text-xs">
                    v{note.version}
                  </span>
                ) : null}
              </div>
            </div>
          </Link>
        ))}

        {list.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted">
            该分类下暂无内容。
          </div>
        ) : null}
      </div>
    </div>
  );
}

function FilterButton({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-2 whitespace-nowrap rounded-md border px-3.5 py-1.5 text-sm transition-colors",
        active
          ? "border-line-strong bg-surface text-foreground"
          : "border-line text-muted hover:bg-surface hover:text-foreground"
      )}
    >
      {label}
      <span className={cn("text-xs", active ? "text-muted" : "text-faint")}>
        {count}
      </span>
    </button>
  );
}
