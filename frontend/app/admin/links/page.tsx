"use client";

import { useEffect, useState } from "react";
import { useContent } from "@/components/admin/use-content";
import { useToast } from "@/components/admin/toast";
import { AdminPageHeader, Field, Panel, TextInput } from "@/components/admin/controls";
import { Button } from "@/components/button";
import type { Links } from "@/lib/site-content-schema";

const FIELDS: { key: keyof Links; label: string; hint?: string }[] = [
  { key: "downloadUrl", label: "下载地址（downloadUrl）", hint: "主下载入口，可为站内 /download 或外部发布页" },
  { key: "docsPdfUrl", label: "教程 PDF（docsPdfUrl）", hint: "留空则前台不显示教程入口" },
  { key: "promoVideoUrl", label: "宣传视频（promoVideoUrl）" },
  { key: "telegramUrl", label: "社区链接（telegramUrl）" },
  { key: "helpUrl", label: "帮助地址（helpUrl）" },
  { key: "contactEmail", label: "联系邮箱（contactEmail）" },
];

export default function LinksAdminPage() {
  const { content, loading, error, saving, save } = useContent();
  const toast = useToast();
  const [draft, setDraft] = useState<Links | null>(null);

  useEffect(() => {
    if (content) setDraft(content.links);
  }, [content]);

  if (loading) return <p className="text-sm text-muted">加载中…</p>;
  if (error || !content || !draft)
    return <p className="text-sm text-danger">{error || "加载失败"}</p>;

  const currentContent = content;
  const d = draft;

  async function onSave() {
    try {
      await save({ ...currentContent, links: d });
      toast("外链已保存", "success");
    } catch (e) {
      toast((e as Error).message, "error");
    }
  }

  return (
    <>
      <AdminPageHeader title="外链" desc="下载、教程、视频与社区等外部链接。留空的项前台会隐藏或降级。">
        <Button onClick={onSave} disabled={saving}>
          {saving ? "保存中…" : "保存"}
        </Button>
      </AdminPageHeader>

      <Panel>
        <div className="flex flex-col gap-5">
          {FIELDS.map((f) => (
            <Field key={f.key} label={f.label} hint={f.hint}>
              <TextInput
                mono
                value={d[f.key]}
                onChange={(v) => setDraft({ ...d, [f.key]: v })}
                placeholder="https://…"
              />
            </Field>
          ))}
        </div>
      </Panel>
    </>
  );
}
