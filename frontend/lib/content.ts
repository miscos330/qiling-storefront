/**
 * 站点内容对外读取入口。
 *
 * 可变内容来自 data/site-content.json（后台可视化维护）；导航、页脚、媒体
 * 等结构保持静态。前台各页照常从这里 import，无需感知底层是 JSON。
 *
 * 说明：本地开发下，后台写入 JSON 后 Next 会热更新，前台随即刷新；
 * 生产构建（next build）会将 JSON 打包，编辑后需重新部署 / 重新构建。
 */
import data from "@/data/site-content.json";
import type {
  SiteContent,
  Site,
  Links,
  Capability,
  CapabilityIcon,
  ReleaseTag,
  ReleaseNote,
  BuildFile,
  BuildOS,
  BuildIcon,
  Release,
  ReleaseChannel,
} from "@/lib/site-content-schema";

export type {
  SiteContent,
  Site,
  Links,
  Capability,
  CapabilityIcon,
  ReleaseTag,
  ReleaseNote,
  BuildFile,
  BuildOS,
  BuildIcon,
  Release,
  ReleaseChannel,
};

const content = data as unknown as SiteContent;

export const site = content.site;
export const links = content.links;
export const capabilities = content.capabilities;
export const releaseNotes = content.releaseNotes;
export const currentRelease = content.currentRelease;
export const pastReleases = content.pastReleases;

/* ---------- 静态结构（非后台可编辑） ---------- */
export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "首页", href: "/" },
  { label: "产品能力", href: "/capabilities" },
  { label: "更新公告", href: "/changelog" },
  { label: "下载", href: "/download" },
];

export type FooterColumn = { title: string; links: NavItem[] };

export const footerColumns: FooterColumn[] = [
  {
    title: "产品",
    links: [
      { label: "产品能力", href: "/capabilities" },
      { label: "下载客户端", href: "/download" },
      { label: "更新公告", href: "/changelog" },
    ],
  },
  {
    title: "资源",
    links: [
      { label: "使用文档", href: "#" },
      { label: "帮助中心", href: "#" },
      { label: "服务状态", href: "#" },
    ],
  },
  {
    title: "公司",
    links: [
      { label: "成员中心", href: "/members" },
      { label: "关于我们", href: "#" },
      { label: "联系我们", href: "#" },
    ],
  },
  {
    title: "法律",
    links: [
      { label: "服务条款", href: "#" },
      { label: "隐私政策", href: "#" },
    ],
  },
];

/* ---------- 媒体（预留：宣传视频，来自 links） ---------- */
export const media = {
  promoVideo: {
    title: "产品介绍",
    url: links.promoVideoUrl,
    provider: "" as "" | "bilibili" | "youtube" | "mp4",
  },
} as const;
