"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { ToastProvider } from "@/components/admin/toast";
import { LogoMark } from "@/components/logo";
import { cn } from "@/lib/utils";
import {
  IconArrowUpRight,
  IconBolt,
  IconDownload,
  IconPin,
  IconSettings,
  IconWorkspace,
} from "@/components/icons";

type NavEntry = {
  href: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  exact?: boolean;
};

const NAV: NavEntry[] = [
  { href: "/admin", label: "仪表盘", icon: IconWorkspace, exact: true },
  { href: "/admin/releases", label: "更新公告", icon: IconPin },
  { href: "/admin/downloads", label: "下载发布", icon: IconDownload },
  { href: "/admin/links", label: "外链", icon: IconArrowUpRight },
  { href: "/admin/site", label: "站点信息", icon: IconSettings },
  { href: "/admin/capabilities", label: "产品能力", icon: IconBolt },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  // 登录页：无侧栏，居中
  if (pathname === "/admin/login") {
    return (
      <ToastProvider>
        <div className="grid min-h-svh place-items-center bg-background px-4 py-10">
          {children}
        </div>
      </ToastProvider>
    );
  }

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <ToastProvider>
      <div className="min-h-svh bg-background">
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-line bg-background/85 px-4 backdrop-blur-xl">
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-5 w-5" />
            <span className="font-display text-sm font-semibold text-foreground">
              Qiling Storefront
            </span>
            <span className="rounded border border-line px-1.5 py-0.5 text-[11px] text-muted">
              管理后台
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="hidden items-center gap-1 text-sm text-muted transition-colors hover:text-foreground sm:inline-flex"
            >
              查看站点
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={logout}
              className="rounded-md border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-foreground"
            >
              退出
            </button>
          </div>
        </header>

        <div className="mx-auto flex max-w-[1200px] gap-6 px-4 py-6 md:py-8">
          {/* 桌面侧栏 */}
          <nav className="hidden w-52 shrink-0 flex-col gap-1 md:flex" aria-label="后台导航">
            {NAV.map((item) => (
              <NavLink key={item.href} item={item} active={isActive(item.href, item.exact)} />
            ))}
          </nav>

          <div className="min-w-0 flex-1">
            {/* 移动端横向导航 */}
            <nav
              className="mb-6 flex gap-1 overflow-x-auto border-b border-line pb-3 md:hidden"
              aria-label="后台导航"
            >
              {NAV.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  active={isActive(item.href, item.exact)}
                  compact
                />
              ))}
            </nav>
            <main>{children}</main>
          </div>
        </div>
      </div>
    </ToastProvider>
  );
}

function NavLink({
  item,
  active,
  compact,
}: {
  item: NavEntry;
  active: boolean;
  compact?: boolean;
}) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex shrink-0 items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors",
        compact && "whitespace-nowrap",
        active
          ? "bg-accent-soft text-accent"
          : "text-muted hover:bg-surface hover:text-foreground"
      )}
    >
      <Icon className="h-[18px] w-[18px]" />
      {item.label}
    </Link>
  );
}
