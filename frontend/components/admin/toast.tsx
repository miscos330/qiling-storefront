"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { IconAlert, IconCheck } from "@/components/icons";

type ToastType = "success" | "error" | "info";
type Toast = { id: number; type: ToastType; text: string };

const ToastCtx = createContext<(text: string, type?: ToastType) => void>(
  () => {}
);

export function useToast() {
  return useContext(ToastCtx);
}

const styleByType: Record<ToastType, string> = {
  success: "border-success/40 bg-success-soft text-foreground",
  error: "border-danger/40 bg-danger-soft text-foreground",
  info: "border-line bg-surface text-foreground",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const push = useCallback((text: string, type: ToastType = "info") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, type, text }]);
    window.setTimeout(
      () => setToasts((prev) => prev.filter((t) => t.id !== id)),
      3200
    );
  }, []);

  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={cn(
              "pointer-events-auto flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm shadow-pop",
              styleByType[t.type]
            )}
          >
            <span
              className={cn(
                "mt-0.5 shrink-0",
                t.type === "success"
                  ? "text-success"
                  : t.type === "error"
                    ? "text-danger"
                    : "text-accent"
              )}
            >
              {t.type === "error" ? (
                <IconAlert className="h-4 w-4" />
              ) : (
                <IconCheck className="h-4 w-4" />
              )}
            </span>
            <span>{t.text}</span>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
