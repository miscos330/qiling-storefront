"use client";

import { useEffect, useState } from "react";
import { useContent } from "@/components/admin/use-content";
import { useToast } from "@/components/admin/toast";
import {
  AdminPageHeader,
  ConfirmButton,
  Field,
  Panel,
  TextArea,
  TextInput,
  inputCls,
} from "@/components/admin/controls";
import { Button } from "@/components/button";
import { ReleaseTagBadge } from "@/components/release-tag";
import { NoteBody } from "@/components/note-body";
import { IconPin } from "@/components/icons";
import { RELEASE_TAGS, type ReleaseNote, type ReleaseTag } from "@/lib/site-content-schema";
import { cn } from "@/lib/utils";

function today() {
  return new Date().toISOString().slice(0, 10);
}

export default function ReleasesAdminPage() {
  const { content, loading, error, saving, save } = useContent();
  const toast = useToast();
  const [notes, setNotes] = useState<ReleaseNote[] | null>(null);
  const [editing, setEditing] = useState<{ note: ReleaseNote; isNew: boolean } | null>(null);
  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState<ReleaseTag | null>(null);

  useEffect(() => {
    if (content) setNotes(content.releaseNotes);
  }, [content]);

  if (loading) return <p className="text-sm text-muted">加载中…</p>;
  if (error || !content || !notes)
    return <p className="text-sm text-danger">{error || "加载失败"}</p>;

  const currentContent = content;
  const list = notes;

  async function persist(next: ReleaseNote[]) {
    setNotes(next);
    try {
      await save({ ...currentContent, releaseNotes: next });
      toast("已保存，前台已同步", "success");
    } catch (e) {
      toast((e as Error).message, "error");
      setNotes(currentContent.releaseNotes);
    }
  }

  function saveNote(note: ReleaseNote, isNew: boolean) {
    const id = note.id.trim();
    if (!id || !note.title.trim() || !note.date.trim()) {
      toast("id、标题、日期均为必填", "error");
      return;
    }
    if (isNew && list.some((n) => n.id === id)) {
      toast("该 id 已存在，请换一个", "error");
      return;
    }
    const clean = { ...note, id };
    const next = isNew ? [clean, ...list] : list.map((n) => (n.id === note.id ? clean : n));
    persist(next);
    setEditing(null);
  }

  const filtered = [...list]
    .filter((n) => !tagFilter || n.tags.includes(tagFilter))
    .filter((n) => {
      const q = search.trim();
      return !q || n.title.includes(q) || n.summary.includes(q);
    })
    .sort(
      (a, b) =>
        (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.date.localeCompare(a.date)
    );

  if (editing) {
    return (
      <ReleaseForm
        initial={editing.note}
        isNew={editing.isNew}
        saving={saving}
        onCancel={() => setEditing(null)}
        onSave={(n) => saveNote(n, editing.isNew)}
      />
    );
  }

  return (
    <>
      <AdminPageHeader title="更新公告" desc="发布说明的增删改、置顶与标签。保存后前台 /changelog 立即生效。">
        <Button
          onClick={() =>
            setEditing({
              note: {
                id: `note-${Date.now()}`,
                title: "",
                date: today(),
                tags: ["功能"],
                summary: "",
                body: "",
                pinned: false,
                version: "",
              },
              isNew: true,
            })
          }
        >
          新增公告
        </Button>
      </AdminPageHeader>

      {/* 搜索 + 标签筛选 */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="搜索标题 / 摘要…"
          className={cn(inputCls, "max-w-xs")}
        />
        <div className="flex flex-wrap gap-2">
          <FilterChip active={tagFilter === null} onClick={() => setTagFilter(null)}>
            全部
          </FilterChip>
          {RELEASE_TAGS.map((t) => (
            <FilterChip key={t} active={tagFilter === t} onClick={() => setTagFilter(t)}>
              {t}
            </FilterChip>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line">
        {filtered.length === 0 ? (
          <p className="p-10 text-center text-sm text-muted">没有匹配的公告。</p>
        ) : (
          <ul className="divide-y divide-line">
            {filtered.map((n) => (
              <li key={n.id} className="flex flex-wrap items-center gap-3 p-4">
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {n.pinned ? (
                      <span className="inline-flex items-center gap-1 text-xs text-accent">
                        <IconPin className="h-3.5 w-3.5" />
                        置顶
                      </span>
                    ) : null}
                    {n.tags.map((t) => (
                      <ReleaseTagBadge key={t} tag={t} />
                    ))}
                    <span className="font-mono text-xs text-faint">{n.date}</span>
                  </div>
                  <p className="truncate text-sm text-foreground">{n.title}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      persist(list.map((x) => (x.id === n.id ? { ...x, pinned: !x.pinned } : x)))
                    }
                    className={cn(
                      "inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-sm transition-colors",
                      n.pinned
                        ? "border-accent/40 bg-accent-soft text-accent"
                        : "border-line text-muted hover:text-foreground"
                    )}
                  >
                    <IconPin className="h-3.5 w-3.5" />
                    {n.pinned ? "取消置顶" : "置顶"}
                  </button>
                  <Button variant="secondary" size="sm" onClick={() => setEditing({ note: n, isNew: false })}>
                    编辑
                  </Button>
                  <ConfirmButton onConfirm={() => persist(list.filter((x) => x.id !== n.id))} label="确认删除">
                    删除
                  </ConfirmButton>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-md border px-3 py-1.5 text-sm transition-colors",
        active
          ? "border-line-strong bg-surface text-foreground"
          : "border-line text-muted hover:bg-surface hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}

function ReleaseForm({
  initial,
  isNew,
  saving,
  onSave,
  onCancel,
}: {
  initial: ReleaseNote;
  isNew: boolean;
  saving: boolean;
  onSave: (note: ReleaseNote) => void;
  onCancel: () => void;
}) {
  const [note, setNote] = useState<ReleaseNote>(initial);
  const set = (patch: Partial<ReleaseNote>) => setNote({ ...note, ...patch });

  function toggleTag(t: ReleaseTag) {
    set({
      tags: note.tags.includes(t)
        ? note.tags.filter((x) => x !== t)
        : [...note.tags, t],
    });
  }

  return (
    <>
      <AdminPageHeader title={isNew ? "新增公告" : "编辑公告"}>
        <Button variant="ghost" onClick={onCancel}>
          取消
        </Button>
        <Button onClick={() => onSave(note)} disabled={saving}>
          {saving ? "保存中…" : "保存"}
        </Button>
      </AdminPageHeader>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <div className="flex flex-col gap-5">
            <Field label="标题">
              <TextInput value={note.title} onChange={(v) => set({ title: v })} />
            </Field>
            <div className="grid gap-5 sm:grid-cols-3">
              <Field label="日期">
                <TextInput type="date" value={note.date} onChange={(v) => set({ date: v })} />
              </Field>
              <Field label="版本号（可选）">
                <TextInput mono value={note.version ?? ""} onChange={(v) => set({ version: v })} />
              </Field>
              <Field label="id" hint={isNew ? "用于详情链接" : "不可修改"}>
                <TextInput
                  mono
                  value={note.id}
                  onChange={(v) => isNew && set({ id: v })}
                />
              </Field>
            </div>
            <Field label="标签">
              <div className="flex flex-wrap gap-2">
                {RELEASE_TAGS.map((t) => {
                  const on = note.tags.includes(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => toggleTag(t)}
                      className={cn(
                        "rounded-md border px-3 py-1.5 text-sm transition-colors",
                        on
                          ? "border-accent/40 bg-accent-soft text-accent"
                          : "border-line text-muted hover:text-foreground"
                      )}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </Field>
            <Field label="置顶">
              <label className="inline-flex items-center gap-2 text-sm text-muted">
                <input
                  type="checkbox"
                  checked={!!note.pinned}
                  onChange={(e) => set({ pinned: e.target.checked })}
                  className="h-4 w-4 rounded border-line bg-background accent-accent"
                />
                在列表顶部置顶显示
              </label>
            </Field>
            <Field label="摘要（列表展示）">
              <TextArea rows={2} value={note.summary} onChange={(v) => set({ summary: v })} />
            </Field>
            <Field label="正文（空行分段；以「- 」开头的行为列表）">
              <TextArea rows={12} value={note.body} onChange={(v) => set({ body: v })} />
            </Field>
          </div>
        </Panel>

        {/* 实时预览 */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <p className="mb-3 text-eyebrow uppercase text-faint">正文预览</p>
          <div className="rounded-xl border border-line bg-surface p-6">
            <h2 className="text-h3 font-semibold text-foreground">
              {note.title || "（未填写标题）"}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {note.tags.map((t) => (
                <ReleaseTagBadge key={t} tag={t} />
              ))}
              <span className="font-mono text-xs text-faint">{note.date}</span>
            </div>
            <div className="mt-5 text-sm">
              {note.body.trim() ? (
                <NoteBody body={note.body} />
              ) : (
                <p className="text-faint">（正文预览将在此显示）</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
