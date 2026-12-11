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
  TextInput,
} from "@/components/admin/controls";
import { Button } from "@/components/button";
import { iconByName, IconDownload, type IconName } from "@/components/icons";
import {
  BUILD_OS,
  CHANNELS,
  isSha256,
  type BuildFile,
  type BuildOS,
  type Release,
} from "@/lib/site-content-schema";
import { cn } from "@/lib/utils";

function today() {
  return new Date().toISOString().slice(0, 10);
}
function iconFor(os: BuildOS): BuildFile["icon"] {
  return os === "macOS" ? "apple" : os === "Linux" ? "linux" : "windows";
}
function blankBuild(): BuildFile {
  return {
    os: "Windows",
    icon: "windows",
    arch: "x64",
    requirement: "Windows 10 / 11（64 位 · x64）",
    file: "",
    size: "",
    sha256: "",
    url: "#",
  };
}
function blankRelease(): Release {
  return {
    version: "",
    date: today(),
    channel: "稳定版",
    notesId: "",
    builds: [blankBuild()],
  };
}

export default function DownloadsAdminPage() {
  const { content, loading, error, saving, save } = useContent();
  const toast = useToast();
  const [current, setCurrent] = useState<Release | null>(null);
  const [past, setPast] = useState<Release[] | null>(null);

  useEffect(() => {
    if (content) {
      setCurrent(content.currentRelease);
      setPast(content.pastReleases);
    }
  }, [content]);

  if (loading) return <p className="text-sm text-muted">加载中…</p>;
  if (error || !content || !current || !past)
    return <p className="text-sm text-danger">{error || "加载失败"}</p>;

  const currentContent = content;
  const cur = current;
  const pastList = past;

  const invalidSha = [cur, ...pastList]
    .flatMap((r) => r.builds)
    .some((b) => !isSha256(b.sha256));

  async function onSave() {
    if (invalidSha) {
      toast("存在无效的 SHA-256（需 64 位十六进制或留空）", "error");
      return;
    }
    try {
      await save({ ...currentContent, currentRelease: cur, pastReleases: pastList });
      toast("下载发布已保存，前台 /download 已同步", "success");
    } catch (e) {
      toast((e as Error).message, "error");
    }
  }

  function promote(i: number) {
    const p = pastList[i];
    setCurrent(p);
    setPast([cur, ...pastList.filter((_, j) => j !== i)]);
    toast("已设为当前正式版，请点击右上角保存", "info");
  }

  const primary = cur.builds.find((b) => b.os === "Windows") ?? cur.builds[0];

  return (
    <>
      <AdminPageHeader
        title="下载发布"
        desc="当前正式版与历史版本、各平台构建与 SHA-256。保存后前台 /download 立即生效。"
      >
        <Button onClick={onSave} disabled={saving || invalidSha}>
          {saving ? "保存中…" : "保存全部"}
        </Button>
      </AdminPageHeader>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="flex flex-col gap-6">
          <ReleaseEditor
            title="当前正式版"
            release={cur}
            onChange={setCurrent}
          />

          <Panel title="历史版本" actions={<Button variant="secondary" size="sm" onClick={() => setPast([...pastList, blankRelease()])}>新增历史版本</Button>}>
            {pastList.length === 0 ? (
              <p className="text-sm text-muted">暂无历史版本。</p>
            ) : (
              <div className="flex flex-col gap-4">
                {pastList.map((r, i) => (
                  <div key={i} className="rounded-lg border border-line p-4">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-sm text-foreground">
                        v{r.version || "（未填版本）"} · {r.date}
                      </span>
                      <div className="flex items-center gap-2">
                        <ConfirmButton onConfirm={() => promote(i)} label="确认设为当前版">
                          设为当前正式版
                        </ConfirmButton>
                        <ConfirmButton onConfirm={() => setPast(pastList.filter((_, j) => j !== i))} label="确认删除">
                          删除
                        </ConfirmButton>
                      </div>
                    </div>
                    <ReleaseEditor
                      release={r}
                      onChange={(next) => setPast(pastList.map((x, j) => (j === i ? next : x)))}
                      compact
                    />
                  </div>
                ))}
              </div>
            )}
          </Panel>
        </div>

        {/* 预览 */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <p className="mb-3 text-eyebrow uppercase text-faint">下载卡片预览</p>
          <DownloadPreview release={cur} build={primary} />
        </div>
      </div>
    </>
  );
}

function ReleaseEditor({
  title,
  release,
  onChange,
  compact,
}: {
  title?: string;
  release: Release;
  onChange: (next: Release) => void;
  compact?: boolean;
}) {
  const set = (patch: Partial<Release>) => onChange({ ...release, ...patch });

  const body = (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-4">
        <Field label="版本号">
          <TextInput mono value={release.version} onChange={(v) => set({ version: v })} />
        </Field>
        <Field label="发布日期">
          <TextInput type="date" value={release.date} onChange={(v) => set({ date: v })} />
        </Field>
        <Field label="渠道">
          <Select
            value={release.channel}
            onChange={(v) => set({ channel: v as Release["channel"] })}
            options={CHANNELS.map((c) => ({ value: c, label: c }))}
          />
        </Field>
        <Field label="关联公告 id" hint="可选">
          <TextInput mono value={release.notesId ?? ""} onChange={(v) => set({ notesId: v })} />
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-foreground">平台构建</span>
          <button
            type="button"
            onClick={() => set({ builds: [...release.builds, blankBuild()] })}
            className="rounded-md border border-dashed border-line px-2.5 py-1 text-xs text-muted transition-colors hover:border-accent hover:text-accent"
          >
            + 添加构建
          </button>
        </div>
        {release.builds.map((b, i) => (
          <BuildEditor
            key={i}
            build={b}
            canRemove={release.builds.length > 1}
            onRemove={() => set({ builds: release.builds.filter((_, j) => j !== i) })}
            onChange={(next) => set({ builds: release.builds.map((x, j) => (j === i ? next : x)) })}
          />
        ))}
      </div>
    </div>
  );

  if (compact) return body;
  return <Panel title={title}>{body}</Panel>;
}

function BuildEditor({
  build,
  onChange,
  onRemove,
  canRemove,
}: {
  build: BuildFile;
  onChange: (next: BuildFile) => void;
  onRemove: () => void;
  canRemove: boolean;
}) {
  const set = (patch: Partial<BuildFile>) => onChange({ ...build, ...patch });
  const shaInvalid = !isSha256(build.sha256);

  return (
    <div className="rounded-lg border border-line bg-background/40 p-4">
      <div className="grid gap-4 sm:grid-cols-4">
        <Field label="平台">
          <Select
            value={build.os}
            onChange={(v) => set({ os: v as BuildOS, icon: iconFor(v as BuildOS) })}
            options={BUILD_OS.map((o) => ({ value: o, label: o }))}
          />
        </Field>
        <Field label="架构">
          <TextInput value={build.arch} onChange={(v) => set({ arch: v })} />
        </Field>
        <Field label="文件大小">
          <TextInput value={build.size} onChange={(v) => set({ size: v })} placeholder="如 86.4 MB" />
        </Field>
        <Field label="文件名">
          <TextInput mono value={build.file} onChange={(v) => set({ file: v })} />
        </Field>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="系统要求">
          <TextInput value={build.requirement} onChange={(v) => set({ requirement: v })} />
        </Field>
        <Field label="下载 URL">
          <TextInput mono value={build.url} onChange={(v) => set({ url: v })} placeholder="https://…" />
        </Field>
      </div>
      <div className="mt-4">
        <Field
          label="SHA-256"
          error={shaInvalid ? "需为 64 位十六进制，或留空" : null}
          hint="支持粘贴；保存时自动转小写"
        >
          <TextInput
            mono
            value={build.sha256}
            invalid={shaInvalid}
            onChange={(v) => set({ sha256: v.trim() })}
            onBlur={() => set({ sha256: build.sha256.trim().toLowerCase() })}
            placeholder="64 位十六进制"
          />
        </Field>
      </div>
      {canRemove ? (
        <div className="mt-3 flex justify-end">
          <ConfirmButton onConfirm={onRemove} label="确认删除构建">
            删除此构建
          </ConfirmButton>
        </div>
      ) : null}
    </div>
  );
}

function DownloadPreview({ release, build }: { release: Release; build: BuildFile }) {
  const Icon = iconByName[build.icon as IconName];
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent-soft text-accent">
          <Icon className="h-5 w-5" />
        </span>
        <div className="text-right">
          <p className="font-mono text-lg font-semibold text-foreground">
            v{release.version || "—"}
          </p>
          <p className="text-xs text-faint">
            {release.date} · {release.channel}
          </p>
        </div>
      </div>
      <h3 className="mt-4 text-h3 font-semibold text-foreground">
        {build.os}
        <span className="ml-2 rounded border border-line px-1.5 py-0.5 font-mono text-xs text-muted">
          {build.arch}
        </span>
      </h3>
      <p className="mt-1 text-sm text-muted">{build.requirement || "（系统要求）"}</p>
      <div
        className={cn(
          "mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-accent text-sm font-medium text-background"
        )}
      >
        <IconDownload className="h-[18px] w-[18px]" />
        下载 {build.os} 版（{build.arch}）
      </div>
      <p className="mt-3 text-sm text-faint">
        <span className="font-mono">{build.file || "（文件名）"}</span> · {build.size || "—"}
      </p>
      <div className="mt-4 overflow-x-auto rounded-md border border-line bg-background px-3 py-2">
        <code className="whitespace-nowrap font-mono text-xs text-muted">
          {build.sha256 || "（未填 SHA-256）"}
        </code>
      </div>
    </div>
  );
}
