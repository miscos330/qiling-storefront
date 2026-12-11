import Link from "next/link";
import { Container } from "@/components/container";
import { Logo } from "@/components/logo";
import { footerColumns, site } from "@/lib/content";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-elevated">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              {site.tagline}。为专业团队打造的桌面工作台。
            </p>
            <p className="text-sm text-faint">
              支持 {site.platforms.join(" · ")}
            </p>
          </div>

          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
              <h3 className="text-sm font-medium text-foreground">{col.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => {
                  const external = link.href.startsWith("http");
                  return (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted transition-colors hover:text-foreground"
                        {...(external
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. 保留所有权利。
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="transition-colors hover:text-foreground">
              服务条款
            </Link>
            <Link href="#" className="transition-colors hover:text-foreground">
              隐私政策
            </Link>
            <Link href="#" className="transition-colors hover:text-foreground">
              联系我们
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
