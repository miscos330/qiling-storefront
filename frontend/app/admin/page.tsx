"use client";

import Link from "next/link";
import { useContent } from "@/components/admin/use-content";
import { AdminPageHeader, Panel } from "@/components/admin/controls";
import { ReleaseTagBadge } from "@/components/release-tag";
import { IconArrowUpRight, IconCheck } from "@/components/icons";
import { cn } from "@/lib/utils";

export default function AdminDashboard() {
  const { content, loading, error } = useContent();

  if (loading) return <p className="text-sm text-muted">加载中…</p>;
  if (error || !content)
    return <p className="text-sm text-danger">{error || "加载失败"}</p>;

  const { releaseNotes, currentRelease, links } = content;
  const latest = [...releaseNotes]
    .sort(
      (a, b) =>
        (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.date.localeCompare(a.date)
    )
    .slice(0, 4);

  const linkChecks = [
    { label: "下载地址", value: links.downloadUrl },
    { label: "教程 PDF", value: links.docsPdfUrl },
    { label: "宣传视频", value: links.promoVideoUrl },
    { label: "帮助地址", value: links.helpUrl },
  ];
  const missing = linkChecks.filter((l) => !l.value.trim());

  return (
    <>
      <AdminPageHeader
        title="仪表盘"
        desc="站点内容概览。编辑请进入左侧各分区；保存后前台随即生效（本地开发）。"
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Panel>
          <p className="text-sm text-muted">当前版本</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-foreground">
            v{currentRelease.version}
          </p>
          <p className="mt-1 text-sm text-faint">
            {currentRelease.date} · {currentRelease.channel}
          </p>
        </Panel>
        <Panel>
          <p className="text-sm text-muted">更新公告</p>
          <p className="mt-1 text-2xl font-semibold text-foreground">
            {releaseNotes.length}
            <span className="ml-1 text-sm font-normal text-faint">条</span>
          </p>
          <p className="mt-1 text-sm text-faint">
            置顶 {releaseNotes.filter((n) => n.pinned).length} 条
          </p>
        </Panel>
        <Panel>
          <p className="text-sm text-muted">外链齐全度</p>
          <p
            className={cn(
              "mt-1 text-2xl font-semibold",
              missing.length === 0 ? "text-success" : "text-amber-400"
            )}
          >
            {missing.length === 0 ? "齐全" : `缺 ${missing.length} 项`}
          </p>
          <p className="mt-1 text-sm text-faint">
            {missing.length === 0 ? "全部已填写" : missing.map((m) => m.label).join("、")}
          </p>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Panel
          title="最近公告"
          actions={
            <Link
              href="/admin/releases"
              className="text-sm text-accent hover:text-accent-hover"
            >
              管理 →
            </Link>
          }
        >
          <ul className="flex flex-col divide-y divide-line">
            {latest.map((n) => (
              <li key={n.id} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm text-foreground">{n.title}</p>
                  <p className="mt-0.5 font-mono text-xs text-faint">{n.date}</p>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  {n.tags.map((t) => (
                    <ReleaseTagBadge key={t} tag={t} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel
          title="外链检查"
          actions={
            <Link
              href="/admin/links"
              className="text-sm text-accent hover:text-accent-hover"
            >
              编辑 →
            </Link>
          }
        >
          <ul className="flex flex-col gap-2">
            {linkChecks.map((l) => {
              const ok = !!l.value.trim();
              return (
                <li
                  key={l.label}
                  className="flex items-center justify-between gap-3 rounded-md border border-line px-3 py-2"
                >
                  <span className="text-sm text-muted">{l.label}</span>
                  {ok ? (
                    <span className="inline-flex items-center gap-1 text-xs text-success">
                      <IconCheck className="h-3.5 w-3.5" />
                      已配置
                    </span>
                  ) : (
                    <span className="rounded border border-amber-400/30 bg-amber-400/10 px-1.5 py-0.5 text-xs text-amber-400">
                      未配置
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>

      <p className="mt-6 text-sm text-faint">
        站点信息（名称 / slogan / 版本）可在
        <Link href="/admin/site" className="mx-1 text-accent hover:text-accent-hover">
          站点信息
        </Link>
        修改；产品能力见
        <Link
          href="/admin/capabilities"
          className="mx-1 text-accent hover:text-accent-hover"
        >
          产品能力
        </Link>
        。
        <Link href="/" target="_blank" className="ml-1 inline-flex items-center gap-1 text-accent hover:text-accent-hover">
          在新标签打开站点 <IconArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </p>
    </>
  );
}
