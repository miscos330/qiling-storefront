import type { Config } from "tailwindcss";

/**
 * 设计 token 的单一映射层。颜色引用 globals.css 中的 CSS 变量（RGB 通道），
 * 因此透明度修饰符（bg-surface/60、text-accent/70）可正常工作。
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--color-bg) / <alpha-value>)",
        elevated: "rgb(var(--color-bg-elevated) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        "surface-hover": "rgb(var(--color-surface-hover) / <alpha-value>)",
        line: "rgb(var(--color-border) / <alpha-value>)",
        "line-strong": "rgb(var(--color-border-strong) / <alpha-value>)",
        foreground: "rgb(var(--color-text) / <alpha-value>)",
        muted: "rgb(var(--color-text-muted) / <alpha-value>)",
        faint: "rgb(var(--color-text-faint) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--color-accent) / <alpha-value>)",
          hover: "rgb(var(--color-accent-hover) / <alpha-value>)",
          soft: "rgb(var(--color-accent) / 0.13)",
        },
        success: {
          DEFAULT: "rgb(var(--color-success) / <alpha-value>)",
          hover: "rgb(var(--color-success-hover) / <alpha-value>)",
          soft: "rgb(var(--color-success) / 0.13)",
        },
        danger: {
          DEFAULT: "rgb(var(--color-danger) / <alpha-value>)",
          hover: "rgb(var(--color-danger-hover) / <alpha-value>)",
          soft: "rgb(var(--color-danger) / 0.13)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      // 字号 token：响应式 clamp，成对定义行高与字距
      fontSize: {
        eyebrow: ["0.8125rem", { lineHeight: "1.2", letterSpacing: "0.14em" }],
        wordmark: [
          "clamp(3rem, 8vw, 5.5rem)",
          { lineHeight: "1", letterSpacing: "-0.02em" },
        ],
        display: [
          "clamp(2rem, 4.5vw, 3.25rem)",
          { lineHeight: "1.08", letterSpacing: "-0.012em" },
        ],
        h2: [
          "clamp(1.6rem, 3vw, 2.4rem)",
          { lineHeight: "1.14", letterSpacing: "-0.01em" },
        ],
        h3: ["clamp(1.15rem, 1.6vw, 1.35rem)", { lineHeight: "1.3" }],
        lead: ["clamp(1.05rem, 1.4vw, 1.1875rem)", { lineHeight: "1.65" }],
      },
      maxWidth: {
        container: "var(--container-max)",
        prose: "44rem",
      },
      spacing: {
        section: "var(--space-section)",
        gutter: "var(--container-pad)",
      },
      borderRadius: {
        none: "0",
        sm: "var(--radius-sm)",
        DEFAULT: "var(--radius)",
        md: "var(--radius)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        "2xl": "16px",
        full: "9999px",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        pop: "var(--shadow-pop)",
        none: "none",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.9s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
