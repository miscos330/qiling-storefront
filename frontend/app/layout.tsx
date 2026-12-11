import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteChrome } from "@/components/site-chrome";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: `${site.name} · ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "桌面客户端",
    "团队协作",
    "工作台",
    "生产力工具",
    site.name,
    site.productFullName,
  ],
  authors: [{ name: site.name }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: `${site.name} · ${site.tagline}`,
    description: site.description,
    type: "website",
    locale: "zh_CN",
    images: [{ url: "/og.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#090b0c",
  colorScheme: "dark",
};

// 展示体 Fraunces + 思源宋体，正文 Manrope + 思源黑体；运行时按需加载。
const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Serif+SC:wght@400;500;600;700&display=swap";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={FONTS_HREF} />
      </head>
      <body className="min-h-svh bg-background font-sans text-foreground antialiased">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
