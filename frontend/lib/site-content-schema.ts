/**
 * 站点内容的规范类型 + 轻量校验（零依赖）。
 * 前台、后台 API 与后台表单共用这里的类型；写入前用 validateSiteContent 兜底。
 */

export type Site = {
  name: string;
  productFullName: string;
  tagline: string;
  heroLede: string;
  description: string;
  version: string;
  platforms: string[];
};

export type Links = {
  downloadUrl: string;
  docsPdfUrl: string;
  promoVideoUrl: string;
  telegramUrl: string;
  helpUrl: string;
  contactEmail: string;
};

export type CapabilityIcon = "bolt" | "workspace" | "shield" | "plugin";

export type Capability = {
  id: string;
  icon: CapabilityIcon;
  title: string;
  summary: string;
  purpose: string;
  points: string[];
};

export type ReleaseTag = "功能" | "修复" | "重要";

export type ReleaseNote = {
  id: string;
  title: string;
  date: string;
  tags: ReleaseTag[];
  summary: string;
  body: string;
  pinned?: boolean;
  version?: string;
};

export type BuildOS = "Windows" | "macOS" | "Linux";
export type BuildIcon = "windows" | "apple" | "linux";

export type BuildFile = {
  os: BuildOS;
  icon: BuildIcon;
  arch: string;
  requirement: string;
  file: string;
  size: string;
  sha256: string;
  url: string;
};

export type ReleaseChannel = "稳定版" | "测试版";

export type Release = {
  version: string;
  date: string;
  channel: ReleaseChannel;
  notesId?: string;
  builds: BuildFile[];
};

export type SiteContent = {
  site: Site;
  links: Links;
  capabilities: Capability[];
  releaseNotes: ReleaseNote[];
  currentRelease: Release;
  pastReleases: Release[];
};

/* ---------- 常量 ---------- */
export const RELEASE_TAGS: ReleaseTag[] = ["功能", "修复", "重要"];
export const CHANNELS: ReleaseChannel[] = ["稳定版", "测试版"];
export const CAPABILITY_ICONS: CapabilityIcon[] = [
  "bolt",
  "workspace",
  "shield",
  "plugin",
];
export const BUILD_OS: BuildOS[] = ["Windows", "macOS", "Linux"];

export const SHA256_RE = /^[0-9a-fA-F]{64}$/;
export function isSha256(v: string): boolean {
  return v === "" || SHA256_RE.test(v.trim());
}

/* ---------- 校验 ---------- */
export type ValidateResult =
  | { ok: true; value: SiteContent }
  | { ok: false; error: string };

class Fail extends Error {}
function fail(msg: string): never {
  throw new Fail(msg);
}
function str(v: unknown, path: string): string {
  if (typeof v !== "string") fail(`${path} 必须为字符串`);
  return v as string;
}
function strArr(v: unknown, path: string): string[] {
  if (!Array.isArray(v)) fail(`${path} 必须为数组`);
  return v.map((x, i) => str(x, `${path}[${i}]`));
}
function obj(v: unknown, path: string): Record<string, unknown> {
  if (typeof v !== "object" || v === null || Array.isArray(v))
    fail(`${path} 必须为对象`);
  return v as Record<string, unknown>;
}
function oneOf<T extends string>(v: unknown, opts: T[], path: string): T {
  const s = str(v, path);
  if (!opts.includes(s as T)) fail(`${path} 取值需为 ${opts.join(" / ")}`);
  return s as T;
}

function build(v: unknown, path: string): BuildFile {
  const o = obj(v, path);
  const sha = str(o.sha256 ?? "", `${path}.sha256`).trim();
  if (!isSha256(sha)) fail(`${path}.sha256 需为 64 位十六进制或留空`);
  return {
    os: oneOf(o.os, BUILD_OS, `${path}.os`),
    icon: oneOf(o.icon, ["windows", "apple", "linux"], `${path}.icon`),
    arch: str(o.arch, `${path}.arch`),
    requirement: str(o.requirement, `${path}.requirement`),
    file: str(o.file, `${path}.file`),
    size: str(o.size, `${path}.size`),
    sha256: sha.toLowerCase(),
    url: str(o.url, `${path}.url`),
  };
}

function release(v: unknown, path: string): Release {
  const o = obj(v, path);
  if (!Array.isArray(o.builds) || o.builds.length === 0)
    fail(`${path}.builds 至少需要 1 个构建`);
  return {
    version: str(o.version, `${path}.version`),
    date: str(o.date, `${path}.date`),
    channel: oneOf(o.channel, CHANNELS, `${path}.channel`),
    notesId: o.notesId ? str(o.notesId, `${path}.notesId`) : undefined,
    builds: (o.builds as unknown[]).map((b, i) => build(b, `${path}.builds[${i}]`)),
  };
}

export function validateSiteContent(input: unknown): ValidateResult {
  try {
    const o = obj(input, "content");

    const s = obj(o.site, "site");
    const site: Site = {
      name: str(s.name, "site.name"),
      productFullName: str(s.productFullName, "site.productFullName"),
      tagline: str(s.tagline, "site.tagline"),
      heroLede: str(s.heroLede, "site.heroLede"),
      description: str(s.description, "site.description"),
      version: str(s.version, "site.version"),
      platforms: strArr(s.platforms, "site.platforms"),
    };

    const l = obj(o.links, "links");
    const links: Links = {
      downloadUrl: str(l.downloadUrl ?? "", "links.downloadUrl"),
      docsPdfUrl: str(l.docsPdfUrl ?? "", "links.docsPdfUrl"),
      promoVideoUrl: str(l.promoVideoUrl ?? "", "links.promoVideoUrl"),
      telegramUrl: str(l.telegramUrl ?? "", "links.telegramUrl"),
      helpUrl: str(l.helpUrl ?? "", "links.helpUrl"),
      contactEmail: str(l.contactEmail ?? "", "links.contactEmail"),
    };

    if (!Array.isArray(o.capabilities)) fail("capabilities 必须为数组");
    const capabilities: Capability[] = o.capabilities.map((c, i) => {
      const co = obj(c, `capabilities[${i}]`);
      return {
        id: str(co.id, `capabilities[${i}].id`),
        icon: oneOf(co.icon, CAPABILITY_ICONS, `capabilities[${i}].icon`),
        title: str(co.title, `capabilities[${i}].title`),
        summary: str(co.summary, `capabilities[${i}].summary`),
        purpose: str(co.purpose, `capabilities[${i}].purpose`),
        points: strArr(co.points, `capabilities[${i}].points`),
      };
    });

    if (!Array.isArray(o.releaseNotes)) fail("releaseNotes 必须为数组");
    const releaseNotes: ReleaseNote[] = o.releaseNotes.map((n, i) => {
      const no = obj(n, `releaseNotes[${i}]`);
      const tags = strArr(no.tags, `releaseNotes[${i}].tags`).map((t) =>
        oneOf(t, RELEASE_TAGS, `releaseNotes[${i}].tags`)
      );
      return {
        id: str(no.id, `releaseNotes[${i}].id`),
        title: str(no.title, `releaseNotes[${i}].title`),
        date: str(no.date, `releaseNotes[${i}].date`),
        tags,
        summary: str(no.summary, `releaseNotes[${i}].summary`),
        body: str(no.body, `releaseNotes[${i}].body`),
        pinned: Boolean(no.pinned),
        version: no.version ? str(no.version, `releaseNotes[${i}].version`) : undefined,
      };
    });

    const ids = releaseNotes.map((n) => n.id);
    if (new Set(ids).size !== ids.length) fail("releaseNotes 存在重复 id");

    const currentRelease = release(o.currentRelease, "currentRelease");
    if (!Array.isArray(o.pastReleases)) fail("pastReleases 必须为数组");
    const pastReleases = o.pastReleases.map((r, i) =>
      release(r, `pastReleases[${i}]`)
    );

    return {
      ok: true,
      value: {
        site,
        links,
        capabilities,
        releaseNotes,
        currentRelease,
        pastReleases,
      },
    };
  } catch (e) {
    if (e instanceof Fail) return { ok: false, error: e.message };
    return { ok: false, error: "内容格式无法解析" };
  }
}
