import type { SVGProps } from "react";

/**
 * 手写内联 SVG 图标，统一使用 currentColor，无外部依赖。
 * 线性风格，strokeWidth 1.75，viewBox 24。
 */
type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/* ---- 能力图标 ---- */
export const IconBolt = (p: IconProps) => (
  <Base {...p}>
    <path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13l0-8Z" />
  </Base>
);

export const IconWorkspace = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <path d="M3 9h18M9 9v11" />
  </Base>
);

export const IconShield = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 3 5 5.5V11c0 4.6 3 7.7 7 9 4-1.3 7-4.4 7-9V5.5L12 3Z" />
    <path d="m9.2 11.8 1.9 1.9 3.7-3.9" />
  </Base>
);

export const IconPlugin = (p: IconProps) => (
  <Base {...p}>
    <path d="M9 3v3M15 3v3M9 18v3M15 18v3" />
    <rect x="6" y="6" width="12" height="12" rx="2.5" />
    <path d="M3 9h3M3 15h3M18 9h3M18 15h3" />
  </Base>
);

/* ---- 平台图标 ---- */
export const IconWindows = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 6.2 10.3 5v6.4H3V6.2Z" />
    <path d="M10.3 12.6V19L3 17.8v-5.2h7.3Z" />
    <path d="M11.6 4.8 21 3.5v8.1h-9.4V4.8Z" />
    <path d="M21 12.9V20.5l-9.4-1.3v-6.3H21Z" />
  </Base>
);

export const IconApple = (p: IconProps) => (
  <Base {...p}>
    <path d="M16.4 12.4c0-2.5 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.6.9-.8 0-1.9-.9-3.1-.8-1.6 0-3.1 1-3.9 2.4-1.7 2.9-.4 7.2 1.2 9.6.8 1.1 1.7 2.4 3 2.4 1.2-.1 1.6-.8 3.1-.8 1.4 0 1.8.8 3.1.8 1.3 0 2.1-1.2 2.9-2.3.6-.9.9-1.4 1.4-2.4-3.7-1.1-2.7-4.1-2.2-4.2Z" />
    <path d="M14.5 4.9c.7-.8 1.1-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4Z" />
  </Base>
);

export const IconLinux = (p: IconProps) => (
  <Base {...p}>
    <path d="M9 3.8c-1 .9-1.2 2.6-1 4 .2 1.4-.3 2.2-1.2 3.6C5.6 13 5 14.4 5.4 16c.4 1.8 2 3.4 3.4 4.1M15 3.8c1 .9 1.2 2.6 1 4-.2 1.4.3 2.2 1.2 3.6 1.2 1.6 1.8 3 1.4 4.6-.4 1.8-2 3.4-3.4 4.1" />
    <path d="M9 8.2h0M15 8.2h0" />
    <path d="M9.5 12.4c.8.8 1.7 1.2 2.5 1.2s1.7-.4 2.5-1.2" />
    <path d="M8.6 20.1c1 .9 2.2 1.4 3.4 1.4s2.4-.5 3.4-1.4" />
  </Base>
);

/* ---- 通用 UI 图标 ---- */
export const IconArrowRight = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Base>
);

export const IconDownload = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 3v12M7.5 10.5 12 15l4.5-4.5" />
    <path d="M5 20h14" />
  </Base>
);

export const IconMenu = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Base>
);

export const IconClose = (p: IconProps) => (
  <Base {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Base>
);

export const IconCheck = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 12.5 9 17.5 20 6.5" />
  </Base>
);

export const IconArrowUpRight = (p: IconProps) => (
  <Base {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Base>
);

export const IconArrowLeft = (p: IconProps) => (
  <Base {...p}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </Base>
);

export const IconPin = (p: IconProps) => (
  <Base {...p}>
    <path d="M9 3.5h6" />
    <path d="M10 3.5 8 11h8l-2-7.5" />
    <path d="M12 11v7" />
  </Base>
);

export const IconChevronDown = (p: IconProps) => (
  <Base {...p}>
    <path d="M6 9l6 6 6-6" />
  </Base>
);

export const IconCopy = (p: IconProps) => (
  <Base {...p}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </Base>
);

export const IconUser = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-3.6 3.6-6 8-6s8 2.4 8 6" />
  </Base>
);

export const IconMonitor = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8 20h8M12 16v4" />
  </Base>
);

export const IconSettings = (p: IconProps) => (
  <Base {...p}>
    <circle cx="15" cy="8" r="2" />
    <path d="M4 8h9M17 8h3" />
    <circle cx="9" cy="16" r="2" />
    <path d="M4 16h3M11 16h9" />
  </Base>
);

export const IconPlus = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 5v14M5 12h14" />
  </Base>
);

export const IconAlert = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v4.5" />
    <path d="M12 16.2v.01" />
  </Base>
);

export const IconLock = (p: IconProps) => (
  <Base {...p}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </Base>
);

export const IconMail = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </Base>
);

export const iconByName = {
  bolt: IconBolt,
  workspace: IconWorkspace,
  shield: IconShield,
  plugin: IconPlugin,
  windows: IconWindows,
  apple: IconApple,
  linux: IconLinux,
} as const;

export type IconName = keyof typeof iconByName;
