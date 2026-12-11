"use client";

import { useCallback, useEffect, useState } from "react";
import type { SiteContent } from "@/lib/site-content-schema";

/** 加载与保存整份站点内容；保存走 PUT /api/admin/content（服务端再次校验）。 */
export function useContent() {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/content", { cache: "no-store" });
        if (res.status === 401) {
          window.location.href = "/admin/login";
          return;
        }
        const json = await res.json();
        if (!alive) return;
        if (json.ok) setContent(json.content as SiteContent);
        else setError(json.error || "加载失败");
      } catch (e) {
        if (alive) setError((e as Error).message);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const save = useCallback(async (next: SiteContent) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: next }),
      });
      const json = await res.json().catch(() => ({ ok: false, error: "响应异常" }));
      if (!res.ok || !json.ok) throw new Error(json.error || "保存失败");
      setContent(next);
    } finally {
      setSaving(false);
    }
  }, []);

  return { content, setContent, loading, error, saving, save };
}
