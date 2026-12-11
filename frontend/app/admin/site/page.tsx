"use client";

import { useEffect, useState } from "react";
import { useContent } from "@/components/admin/use-content";
import { useToast } from "@/components/admin/toast";
import {
  AdminPageHeader,
  Field,
  Panel,
  StringListEditor,
  TextArea,
  TextInput,
} from "@/components/admin/controls";
import { Button } from "@/components/button";
import type { Site } from "@/lib/site-content-schema";

export default function SiteAdminPage() {
  const { content, loading, error, saving, save } = useContent();
  const toast = useToast();
  const [draft, setDraft] = useState<Site | null>(null);

  useEffect(() => {
    if (content) setDraft(content.site);
  }, [content]);

  if (loading) return <p className="text-sm text-muted">加载中…</p>;
  if (error || !content || !draft)
    return <p className="text-sm text-danger">{error || "加载失败"}</p>;

  const currentContent = content;
  const d = draft;
  const set = (patch: Partial<Site>) => setDraft({ ...d, ...patch });

  async function onSave() {
    try {
      await save({ ...currentContent, site: d });
      toast("站点信息已保存", "success");
    } catch (e) {
      toast((e as Error).message, "error");
    }
  }

  return (
    <>
      <AdminPageHeader title="站点信息" desc="品牌名称、标语、描述与版本号。">
        <Button onClick={onSave} disabled={saving}>
          {saving ? "保存中…" : "保存"}
        </Button>
      </AdminPageHeader>

      <Panel>
        <div className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="产品名称">
              <TextInput value={d.name} onChange={(v) => set({ name: v })} />
            </Field>
            <Field label="完整名称">
              <TextInput
                value={d.productFullName}
                onChange={(v) => set({ productFullName: v })}
              />
            </Field>
          </div>
          <Field label="一句话标语（tagline）">
            <TextInput value={d.tagline} onChange={(v) => set({ tagline: v })} />
          </Field>
          <Field label="首屏辅助说明（heroLede）">
            <TextArea
              rows={2}
              value={d.heroLede}
              onChange={(v) => set({ heroLede: v })}
            />
          </Field>
          <Field label="描述（description · 用于 SEO / 分享）">
            <TextArea
              rows={3}
              value={d.description}
              onChange={(v) => set({ description: v })}
            />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="展示版本号（version）"
              hint="仅展示用；下载包版本在「下载发布」维护"
            >
              <TextInput mono value={d.version} onChange={(v) => set({ version: v })} />
            </Field>
            <Field label="支持平台（platforms）">
              <StringListEditor
                items={d.platforms}
                onChange={(v) => set({ platforms: v })}
                addLabel="添加平台"
                placeholder="如 Windows"
              />
            </Field>
          </div>
        </div>
      </Panel>
    </>
  );
}
