"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { Logo } from "@/components/logo";
import { IconClose, IconDownload, IconMenu } from "@/components/icons";
import { primaryNav } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // 动效 1：滚动后头部出现毛玻璃底与分隔线
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 路由变化时关闭移动端菜单
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-[var(--header-h)] transition-colors duration-300",
        scrolled
          ? "border-b border-line bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <Container className="flex h-full items-center justify-between gap-6">
        <Logo />

        {/* 桌面导航 */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="主导航">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm transition-colors",
                isActive(item.href)
                  ? "text-foreground"
                  : "text-muted hover:text-foreground"
              )}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ButtonLink href="/members" variant="ghost" size="md">
            成员中心
          </ButtonLink>
          <ButtonLink href="/download" variant="primary" size="md">
            <IconDownload className="h-4 w-4" />
            下载
          </ButtonLink>
        </div>

        {/* 移动端菜单按钮 */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted hover:bg-surface hover:text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "关闭菜单" : "打开菜单"}
          aria-expanded={open}
        >
          {open ? (
            <IconClose className="h-5 w-5" />
          ) : (
            <IconMenu className="h-5 w-5" />
          )}
        </button>
      </Container>

      {/* 移动端下拉面板 */}
      {open ? (
        <div className="border-b border-line bg-background/95 backdrop-blur-xl md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-2.5 text-[0.95rem] transition-colors",
                  isActive(item.href)
                    ? "bg-surface text-foreground"
                    : "text-muted hover:bg-surface hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              <ButtonLink href="/members" variant="secondary" size="lg">
                成员中心
              </ButtonLink>
              <ButtonLink href="/download" variant="primary" size="lg">
                <IconDownload className="h-4 w-4" />
                下载客户端
              </ButtonLink>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
