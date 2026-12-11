"use client";

import { createElement, useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * 滚动进入视口时淡入上移。使用 IntersectionObserver，只触发一次；
 * prefers-reduced-motion 由全局 CSS 兜底。
 * 采用回调 ref，兼容 div / li / section 而无类型冲突。
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const [node, setNode] = useState<Element | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [node]);

  return createElement(
    as,
    {
      ref: setNode,
      style: { transitionDelay: `${delay}ms` },
      className: cn(
        "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        className
      ),
    },
    children
  );
}
