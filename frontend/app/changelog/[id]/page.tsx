import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { ReleaseTagBadge } from "@/components/release-tag";
import { NoteBody } from "@/components/note-body";
import { IconArrowLeft, IconArrowRight, IconPin } from "@/components/icons";
import { releaseNotes } from "@/lib/content";
import type { ReleaseNote } from "@/lib/content";
import { cn } from "@/lib/utils";

type Params = { id: string };

export function generateStaticParams() {
  return releaseNotes.map((n) => ({ id: n.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { id } = await params;
  const note = releaseNotes.find((n) => n.id === id);
  if (!note) return { title: "未找到" };
  return { title: note.title, description: note.summary };
}

export default async function ReleaseDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { id } = await params;
  const note = releaseNotes.find((n) => n.id === id);
  if (!note) notFound();

  // 按日期倒序用于上一/下一导航（不受置顶影响）
  const byDate = [...releaseNotes].sort((a, b) => b.date.localeCompare(a.date));
  const idx = byDate.findIndex((n) => n.id === note.id);
  const newer = idx > 0 ? byDate[idx - 1] : null;
  const older = idx < byDate.length - 1 ? byDate[idx + 1] : null;

  return (
    <article>
      {/* 头部 */}
      <section className="relative isolate overflow-hidden border-b border-line bg-hero">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid" />
        <Container className="py-16 md:py-20">
          <Link
            href="/changelog"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            <IconArrowLeft className="h-4 w-4" />
            返回更新与公告
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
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

          <h1 className="mt-5 max-w-3xl text-balance text-display font-semibold text-foreground">
            {note.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-faint">
            <time dateTime={note.date} className="whitespace-nowrap font-mono">
              {note.date}
            </time>
            {note.version ? (
              <span className="whitespace-nowrap">版本 v{note.version}</span>
            ) : null}
          </div>
        </Container>
      </section>

      {/* 正文 */}
      <section className="py-section">
        <Container>
          <div className="max-w-prose text-lead">
            <NoteBody body={note.body} />
          </div>
        </Container>
      </section>

      {/* 底栏：上一/下一 + 操作，按钮文案可读 */}
      <section className="border-t border-line bg-elevated py-12">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2">
            {newer ? (
              <NavCard dir="newer" note={newer} />
            ) : (
              <div className="hidden sm:block" />
            )}
            {older ? (
              <NavCard dir="older" note={older} />
            ) : (
              <div className="hidden sm:block" />
            )}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/changelog" variant="secondary" size="lg">
              返回更新与公告
            </ButtonLink>
            <ButtonLink href="/download" variant="primary" size="lg">
              获取客户端
            </ButtonLink>
          </div>
        </Container>
      </section>
    </article>
  );
}

function NavCard({
  dir,
  note,
}: {
  dir: "newer" | "older";
  note: ReleaseNote;
}) {
  const label = dir === "newer" ? "较新的更新" : "较早的更新";
  return (
    <Link
      href={`/changelog/${note.id}`}
      className={cn(
        "group flex flex-col gap-2 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-surface-hover",
        dir === "older" && "sm:items-end sm:text-right"
      )}
    >
      <span className="inline-flex items-center gap-1.5 text-xs text-faint">
        {dir === "newer" ? <IconArrowLeft className="h-3.5 w-3.5" /> : null}
        {label}
        {dir === "older" ? <IconArrowRight className="h-3.5 w-3.5" /> : null}
      </span>
      <span className="line-clamp-2 text-sm font-medium leading-relaxed text-foreground">
        {note.title}
      </span>
      <time dateTime={note.date} className="font-mono text-xs text-faint">
        {note.date}
      </time>
    </Link>
  );
}
