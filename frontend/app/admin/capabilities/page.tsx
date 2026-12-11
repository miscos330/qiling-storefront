"use client";

import { useEffect, useState } from "react";
import { useContent } from "@/components/admin/use-content";
import { useToast } from "@/components/admin/toast";
import {
  AdminPageHeader,
  ConfirmButton,
  Field,
  Panel,
  Select,
  StringListEditor,
  TextArea,
  TextInput,
} from "@/components/admin/controls";
import { Button } from "@/components/button";
import { CAPABILITY_ICONS, type Capability } from "@/lib/site-content-schema";

const ICON_LABELS: Record<string, string> = {
  bolt: "闪电（性能）",
  workspace: "工作区（聚合）",
  shield: "盾牌（安全）",
  plugin: "插件（扩展）",
};

export default function CapabilitiesAdminPage() {
  const { content, loading, error, saving, save } = useContent();
  const toast = useToast();
  const [draft, setDraft] = useState<Capability[] | null>(null);

  useEffect(() => {
    if (content) setDraft(content.capabilities);
  }, [content]);

  if (loading) return <p className="text-sm text-muted">加载中…</p>;
  if (error || !content || !draft)
    return <p className="text-sm text-danger">{error || "加载失败"}</p>;

  // Keep a non-null snapshot for callbacks. TypeScript cannot retain the
  // render-time narrowing of `content` inside an event handler closure.
  const currentContent = content;
  const list = draft;
  const update = (i: number, patch: Partial<Capability>) =>
    setDraft(list.map((c, j) => (j === i ? { ...c, ...patch } : c)));
  const remove = (i: number) => setDraft(list.filter((_, j) => j !== i));
  const add = () =>
    setDraft([
      ...list,
      {
        id: `cap-${Date.now()}`,
        icon: "bolt",
        title: "新能力",
        summary: "",
        purpose: "",
        points: [],
      },
    ]);

  async function onSave() {
    try {
      await save({ ...currentContent, capabilities: list });
      toast("产品能力已保存", "success");
    } catch (e) {
      toast((e as Error).message, "error");
    }
  }

  return (
    <>
      <AdminPageHeader
        title="产品能力"
        desc="首页与能力页展示的核心能力板块。图标从预设集合中选择。"
      >
        <Button variant="secondary" onClick={add}>
          新增能力
        </Button>
        <Button onClick={onSave} disabled={saving}>
          {saving ? "保存中…" : "保存"}
        </Button>
      </AdminPageHeader>

      <div className="flex flex-col gap-4">
        {list.map((c, i) => (
          <Panel key={i}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-faint">
                #{i + 1} · id: {c.id}
              </span>
              <ConfirmButton onConfirm={() => remove(i)} label="确认删除">
                删除
              </ConfirmButton>
            </div>
            <div className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-[1fr_1fr_160px]">
                <Field label="标题">
                  <TextInput value={c.title} onChange={(v) => update(i, { title: v })} />
                </Field>
                <Field label="用途标签（purpose）">
                  <TextInput
                    value={c.purpose}
                    onChange={(v) => update(i, { purpose: v })}
                  />
                </Field>
                <Field label="图标">
                  <Select
                    value={c.icon}
                    onChange={(v) => update(i, { icon: v as Capability["icon"] })}
                    options={CAPABILITY_ICONS.map((ic) => ({
                      value: ic,
                      label: ICON_LABELS[ic] ?? ic,
                    }))}
                  />
                </Field>
              </div>
              <Field label="摘要（summary）">
                <TextArea
                  rows={2}
                  value={c.summary}
                  onChange={(v) => update(i, { summary: v })}
                />
              </Field>
              <Field label="要点（points）">
                <StringListEditor
                  items={c.points}
                  onChange={(v) => update(i, { points: v })}
                  addLabel="添加要点"
                />
              </Field>
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}
