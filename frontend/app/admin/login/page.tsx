"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/button";
import { LogoMark } from "@/components/logo";
import { Field, TextInput } from "@/components/admin/controls";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    setPending(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = await res.json().catch(() => ({ ok: false, error: "响应异常" }));
      if (!res.ok || !json.ok) {
        setError(json.error || "登录失败");
        return;
      }
      const from =
        new URLSearchParams(window.location.search).get("from") || "/admin";
      router.push(from.startsWith("/admin") ? from : "/admin");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="w-full max-w-sm">
      <div className="mb-6 flex items-center gap-2.5">
        <LogoMark className="h-6 w-6" />
        <span className="font-display text-base font-semibold text-foreground">
          Qiling Storefront 管理后台
        </span>
      </div>
      <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
        <h1 className="text-h3 font-semibold text-foreground">登录</h1>
        <p className="mt-1.5 text-sm text-muted">
          输入管理口令以进入内容后台。
        </p>
        <form onSubmit={submit} className="mt-6 flex flex-col gap-4">
          <Field label="管理口令" error={error}>
            <TextInput
              type="password"
              value={password}
              onChange={setPassword}
              placeholder="输入口令"
            />
          </Field>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={pending}
          >
            {pending ? "登录中…" : "登录"}
          </Button>
        </form>
        <p className="mt-5 text-xs text-faint">
          口令由环境变量 <span className="font-mono">ADMIN_PASSWORD</span>{" "}
          配置，默认值见 README。
        </p>
      </div>
    </div>
  );
}
