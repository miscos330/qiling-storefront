"use client";

import { useState, type FormEvent } from "react";
import { Container } from "@/components/container";
import { Button } from "@/components/button";
import { LogoMark } from "@/components/logo";
import {
  IconAlert,
  IconCheck,
  IconLock,
  IconMonitor,
  IconPlus,
  IconSettings,
  IconUser,
  IconWorkspace,
} from "@/components/icons";
import { cn } from "@/lib/utils";

/* ============================================================
   成员中心（纯前端演示，无真实后端）
   未登录 → 登录表单 + 状态提示；登录 → 空控制台壳。
   ============================================================ */
export function MemberCenter() {
  const [account, setAccount] = useState<string | null>(null);

  if (account === null) {
    return <LoginView onLogin={(name) => setAccount(name)} />;
  }
  return <ConsoleView account={account} onLogout={() => setAccount(null)} />;
}

/* ---------------- 登录视图 ---------------- */
type Status = { type: "success" | "error"; text: string };

function LoginView({ onLogin }: { onLogin: (name: string) => void }) {
  const [account, setAccountField] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [status, setStatus] = useState<Status | null>(null);
  const [pending, setPending] = useState(false);

  function succeed(name: string, text: string) {
    setStatus({ type: "success", text });
    setPending(true);
    window.setTimeout(() => onLogin(name), 750);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    if (!account.trim() || !password) {
      setStatus({ type: "error", text: "请输入账号与口令。" });
      return;
    }
    succeed(account.trim(), "验证通过，正在进入成员中心…");
  }

  return (
    <section className="relative isolate overflow-hidden bg-hero">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid" />
      <Container className="grid min-h-[calc(100svh_-_var(--header-h))] items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16">
        {/* 左：说明 */}
        <div className="flex flex-col gap-6">
          <span className="inline-flex items-center gap-2 text-eyebrow font-medium uppercase text-accent">
            <span className="h-1 w-1 rounded-full bg-accent" />
            成员中心
          </span>
          <h1 className="text-balance text-display font-semibold text-foreground">
            登录以进入成员中心
          </h1>
          <p className="max-w-md text-lead text-muted">
            登录后可管理你的授权、已绑定设备与客户端偏好设置。
          </p>
          <ul className="flex flex-col gap-3">
            {["管理授权与订阅", "查看与管理已授权设备", "同步客户端偏好设置"].map(
              (t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <IconCheck className="h-3 w-3" />
                  </span>
                  <span className="text-muted">{t}</span>
                </li>
              )
            )}
          </ul>
        </div>

        {/* 右：登录卡 */}
        <div className="w-full max-w-md justify-self-center lg:justify-self-end">
          <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
            <h2 className="text-h3 font-semibold text-foreground">登录</h2>
            <p className="mt-2 text-sm text-muted">
              使用你的账号与口令登录（本页为演示，未接入真实认证）。
            </p>

            {status ? <StatusBanner status={status} /> : null}

            <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
              <Field
                label="账号"
                icon="user"
                type="text"
                name="account"
                autoComplete="username"
                placeholder="你的账号"
                value={account}
                disabled={pending}
                onChange={setAccountField}
              />
              <Field
                label="口令"
                icon="lock"
                type="password"
                name="password"
                autoComplete="current-password"
                placeholder="输入口令"
                value={password}
                disabled={pending}
                onChange={setPassword}
                aside={
                  <a href="#" className="text-xs text-muted hover:text-foreground">
                    忘记口令？
                  </a>
                }
              />

              <label className="flex items-center gap-2 text-sm text-muted">
                <input
                  type="checkbox"
                  name="remember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-line bg-background accent-accent"
                />
                记住登录
              </label>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="mt-1 w-full"
                disabled={pending}
              >
                {pending ? "正在登录…" : "登录"}
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="lg"
                className="w-full"
                disabled={pending}
                onClick={() =>
                  succeed(
                    account.trim() || "企业 SSO 成员",
                    "企业 SSO 验证通过，正在进入…"
                  )
                }
              >
                使用企业 SSO 登录
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted">
              还没有账号？
              <a href="#" className="ml-1 text-accent hover:text-accent-hover">
                申请成为成员
              </a>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* 状态提示区：成功 / 失败样式 */
function StatusBanner({ status }: { status: Status }) {
  const success = status.type === "success";
  return (
    <div
      role="status"
      className={cn(
        "mt-5 flex items-start gap-2.5 rounded-md border px-3 py-2.5 text-sm",
        success
          ? "border-success/30 bg-success-soft text-foreground"
          : "border-danger/30 bg-danger-soft text-foreground"
      )}
    >
      <span className={cn("mt-0.5 shrink-0", success ? "text-success" : "text-danger")}>
        {success ? (
          <IconCheck className="h-4 w-4" />
        ) : (
          <IconAlert className="h-4 w-4" />
        )}
      </span>
      <span>{status.text}</span>
    </div>
  );
}

/* 输入字段 */
function Field({
  label,
  icon,
  aside,
  value,
  onChange,
  ...rest
}: {
  label: string;
  icon: "user" | "lock";
  aside?: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">) {
  const Icon = icon === "user" ? IconUser : IconLock;
  return (
    <label className="flex flex-col gap-2">
      <span className="flex items-center justify-between text-sm text-foreground">
        {label}
        {aside}
      </span>
      <span className="relative">
        <Icon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-faint" />
        <input
          {...rest}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full rounded-lg border border-line bg-background pl-10 pr-3 text-sm text-foreground placeholder:text-faint transition-colors focus:border-accent focus:outline-none disabled:opacity-60"
        />
      </span>
    </label>
  );
}

/* ---------------- 控制台壳 ---------------- */
type SectionId = "overview" | "devices" | "settings";

const sectionIcons = {
  workspace: IconWorkspace,
  monitor: IconMonitor,
  settings: IconSettings,
} as const;

type SectionIcon = keyof typeof sectionIcons;

const SECTIONS: { id: SectionId; label: string; icon: SectionIcon }[] = [
  { id: "overview", label: "概览", icon: "workspace" },
  { id: "devices", label: "设备 / 主机", icon: "monitor" },
  { id: "settings", label: "设置", icon: "settings" },
];

function ConsoleView({
  account,
  onLogout,
}: {
  account: string;
  onLogout: () => void;
}) {
  const [active, setActive] = useState<SectionId>("overview");

  return (
    <section className="min-h-[calc(100svh_-_var(--header-h))] py-section">
      <Container>
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          {/* 顶栏 */}
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-5 w-5" />
              <span className="font-display text-sm font-semibold text-foreground">
                成员中心
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden max-w-[10rem] truncate text-sm text-muted sm:inline">
                {account}
              </span>
              <Button variant="ghost" size="sm" onClick={onLogout}>
                退出登录
              </Button>
            </div>
          </div>

          {/* 侧栏 + 内容 */}
          <div className="grid md:grid-cols-[220px_1fr]">
            <nav
              aria-label="成员中心导航"
              className="flex gap-1 overflow-x-auto border-b border-line p-3 md:flex-col md:border-b-0 md:border-r"
            >
              {SECTIONS.map((s) => {
                const Icon = sectionIcons[s.icon];
                const isActive = active === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActive(s.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md px-3 py-2 text-sm transition-colors",
                      isActive
                        ? "bg-accent-soft text-accent"
                        : "text-muted hover:bg-surface-hover hover:text-foreground"
                    )}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                    {s.label}
                  </button>
                );
              })}
            </nav>

            <div className="min-h-[420px] bg-background/40 p-6 md:p-8">
              <SectionContent id={active} account={account} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function SectionContent({
  id,
  account,
}: {
  id: SectionId;
  account: string;
}) {
  if (id === "overview") {
    return (
      <EmptyState
        icon="workspace"
        title="概览暂无数据"
        desc="登录后，你的授权状态与使用概览会显示在这里。"
      />
    );
  }

  if (id === "devices") {
    return (
      <EmptyState
        icon="monitor"
        title="尚未登记设备"
        desc="在这里查看与管理已授权的设备与主机。"
        action={
          <Button variant="secondary" size="md" disabled>
            <IconPlus className="h-4 w-4" />
            添加设备
          </Button>
        }
      />
    );
  }

  // settings：轻量只读占位，不做成复杂后台
  const rows = [
    { label: "显示名称", value: "成员" },
    { label: "账号", value: account },
    { label: "双重验证", value: "未开启" },
  ];
  return (
    <div className="mx-auto max-w-lg">
      <h3 className="text-h3 font-semibold text-foreground">设置</h3>
      <p className="mt-1 text-sm text-muted">账户偏好将在此管理（演示占位）。</p>
      <div className="mt-6 divide-y divide-line overflow-hidden rounded-lg border border-line">
        {rows.map((r) => (
          <div
            key={r.label}
            className="flex items-center justify-between gap-4 px-4 py-3.5"
          >
            <span className="text-sm text-muted">{r.label}</span>
            <div className="flex items-center gap-3">
              <span className="max-w-[12rem] truncate text-sm text-foreground">
                {r.value}
              </span>
              <button
                type="button"
                disabled
                className="text-sm text-faint disabled:opacity-60"
              >
                更改
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EmptyState({
  icon,
  title,
  desc,
  action,
}: {
  icon: keyof typeof sectionIcons;
  title: string;
  desc: string;
  action?: React.ReactNode;
}) {
  const Icon = sectionIcons[icon];
  return (
    <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-line bg-surface text-faint">
        <Icon className="h-7 w-7" />
      </span>
      <h3 className="mt-5 text-h3 font-semibold text-foreground">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-muted">{desc}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
