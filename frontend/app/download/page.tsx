import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/button";
import { TextLink } from "@/components/text-link";
import { CopyField } from "@/components/copy-field";
import {
  iconByName,
  IconCheck,
  IconChevronDown,
  IconDownload,
  type IconName,
} from "@/components/icons";
import { currentRelease, links, pastReleases, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "下载",
  description: `下载 ${site.name} v${currentRelease.version}（Windows x64），含 SHA-256 校验与历史版本。`,
};

const windowsRequirements = [
  "Windows 10 或 Windows 11（64 位 / x64）",
  "4 GB 及以上内存，推荐 8 GB",
  "约 300 MB 可用磁盘空间",
  "联网以启用同步与自动更新（可选）",
];

export default function DownloadPage() {
  const primary =
    currentRelease.builds.find((b) => b.os === "Windows") ??
    currentRelease.builds[0];
  const others = currentRelease.builds.filter((b) => b !== primary);
  const PrimaryIcon = iconByName[primary.icon as IconName];

  return (
    <>
      <PageHero
        eyebrow="下载"
        title={`获取 ${site.name}`}
        description={`当前${currentRelease.channel} v${currentRelease.version}，发布于 ${currentRelease.date}。默认提供 Windows（x64）版本，其他平台见下方。`}
      />

      <section className="py-section">
        <Container>
          {/* —— 主下载卡（Windows x64） —— */}
          <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <PrimaryIcon className="h-6 w-6" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-h3 font-semibold text-foreground">
                      {primary.os}
                    </h2>
                    <span className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted">
                      {primary.arch}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{primary.requirement}</p>
                </div>
              </div>

              <div className="sm:text-right">
                <div className="flex items-baseline gap-2 sm:justify-end">
                  <span className="font-mono text-xl font-semibold text-foreground">
                    v{currentRelease.version}
                  </span>
                  <span className="rounded border border-line px-2 py-0.5 text-xs text-muted">
                    {currentRelease.channel}
                  </span>
                </div>
                <p className="mt-1 text-sm text-faint">
                  发布于 {currentRelease.date}
                </p>
              </div>
            </div>

            <div className="mt-7">
              <ButtonLink
                href={primary.url}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <IconDownload className="h-5 w-5" />
                下载 {primary.os} 版（{primary.arch}）
              </ButtonLink>
              <p className="mt-3 text-sm text-faint">
                <span className="font-mono">{primary.file}</span> · {primary.size}
              </p>
            </div>

            <div className="mt-7 grid gap-8 border-t border-line pt-7 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-medium text-foreground">系统要求</h3>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {windowsRequirements.map((req) => (
                    <li key={req} className="flex items-start gap-2.5 text-sm">
                      <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      <span className="text-muted">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-medium text-foreground">校验</h3>
                <CopyField
                  label="SHA-256"
                  value={primary.sha256}
                  className="mt-3"
                />
                <p className="mt-2 text-xs text-faint">
                  下载后请核对 SHA-256，与发布说明保持一致。
                </p>
              </div>
            </div>
          </div>

          {others.length > 0 ? (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="text-sm text-faint">其他平台</span>
              {others.map((b) => {
                const Icon = iconByName[b.icon as IconName];
                return (
                  <ButtonLink
                    key={b.os}
                    href={b.url}
                    variant="secondary"
                    size="md"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                    {b.os} · {b.size}
                  </ButtonLink>
                );
              })}
            </div>
          ) : null}

          {/* —— 教程 —— */}
          <div id="docs" className="mt-16 scroll-mt-24">
            <h2 className="text-h3 font-semibold text-foreground">使用教程</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              上手指南、快捷键与常见问题请查阅使用文档；教程 PDF
              就绪后将在此直接提供。
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {links.docsPdfUrl ? (
                <ButtonLink href={links.docsPdfUrl} variant="primary" size="md">
                  下载教程 PDF
                </ButtonLink>
              ) : null}
              <ButtonLink href={links.helpUrl || "#"} variant="secondary" size="md">
                帮助中心
              </ButtonLink>
            </div>
          </div>

          {/* —— 历史版本 —— */}
          <div className="mt-16">
            <h2 className="text-h3 font-semibold text-foreground">历史版本</h2>
            <p className="mt-2 text-sm text-muted">
              需要旧版本时在此获取，每个版本尽量附带 SHA-256 校验值。
            </p>

            <div className="mt-6 overflow-hidden rounded-xl border border-line">
              {pastReleases.map((r) => {
                const b =
                  r.builds.find((x) => x.os === "Windows") ?? r.builds[0];
                return (
                  <details
                    key={r.version}
                    className="border-b border-line last:border-b-0"
                  >
                    <summary className="flex cursor-pointer list-none items-center gap-3 p-5 transition-colors hover:bg-surface/40 [&::-webkit-details-marker]:hidden sm:gap-4">
                      <span className="font-mono text-sm font-medium text-foreground">
                        v{r.version}
                      </span>
                      <span className="whitespace-nowrap text-sm text-faint">
                        {r.date}
                      </span>
                      <span className="hidden text-xs text-faint sm:inline">
                        {r.channel}
                      </span>
                      <IconChevronDown className="disclosure-icon ml-auto h-4 w-4 shrink-0 text-faint" />
                    </summary>

                    <div className="border-t border-line bg-background/40 p-5">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="truncate font-mono text-xs text-faint">
                            {b.file}
                          </p>
                          <p className="mt-1 text-xs text-faint">
                            {b.requirement} · {b.size}
                          </p>
                        </div>
                        <ButtonLink href={b.url} variant="secondary" size="sm">
                          <IconDownload className="h-4 w-4" />
                          下载 v{r.version}
                        </ButtonLink>
                      </div>

                      {b.sha256 ? (
                        <CopyField
                          label="SHA-256"
                          value={b.sha256}
                          className="mt-4"
                        />
                      ) : (
                        <p className="mt-4 text-xs text-faint">
                          该历史包未收录 SHA，请优先使用当前稳定版。
                        </p>
                      )}

                      {r.notesId ? (
                        <div className="mt-4">
                          <TextLink
                            href={`/changelog/${r.notesId}`}
                            variant="accent"
                          >
                            查看发布说明
                          </TextLink>
                        </div>
                      ) : null}
                    </div>
                  </details>
                );
              })}
            </div>
          </div>

          <p className="mt-8 text-sm text-faint">
            下载即表示你同意
            <TextLink href="#" variant="muted" className="mx-1">
              服务条款
            </TextLink>
            与
            <TextLink href="#" variant="muted" className="mx-1">
              隐私政策
            </TextLink>
            。仅用于你拥有或已获授权的环境。
          </p>
        </Container>
      </section>
    </>
  );
}
