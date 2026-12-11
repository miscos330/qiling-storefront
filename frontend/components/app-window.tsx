import { cn } from "@/lib/utils";

/**
 * 桌面工作台示意（纯 div）：侧栏 + 内容区，呼应统一工作区的产品定位。
 */
export function AppWindow({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-line-strong bg-gradient-to-b from-surface to-elevated shadow-pop",
        className
      )}
      aria-hidden="true"
    >
      {/* 标题栏 */}
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-line-strong" />
          <span className="h-3 w-3 rounded-full bg-line-strong" />
          <span className="h-3 w-3 rounded-full bg-line-strong" />
        </div>
        <div className="mx-auto flex h-6 w-[55%] items-center justify-center gap-2 rounded-md border border-line bg-background/60 px-2">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[10px] tracking-wide text-faint">
            Qiling Storefront · 工作台
          </span>
        </div>
        <div className="h-5 w-5 rounded-md bg-line" />
      </div>

      {/* 主体：侧栏 + 内容 */}
      <div className="grid grid-cols-[132px_1fr]">
        <div className="hidden flex-col gap-1 border-r border-line p-3 sm:flex">
          <div className="mb-2 px-2 font-mono text-[10px] uppercase tracking-wider text-faint">
            Workspace
          </div>
          {[
            { label: "工作区", active: true },
            { label: "项目", active: false },
            { label: "收件箱", active: false },
            { label: "日历", active: false },
            { label: "设置", active: false },
          ].map((item) => (
            <div
              key={item.label}
              className={cn(
                "flex items-center gap-2 rounded-md px-2 py-1.5",
                item.active ? "bg-accent-soft" : ""
              )}
            >
              <span
                className={cn(
                  "h-2 w-2 rounded-sm",
                  item.active ? "bg-accent" : "bg-line-strong"
                )}
              />
              <span
                className={cn(
                  "text-[11px]",
                  item.active ? "text-accent" : "text-muted"
                )}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="h-2.5 w-28 rounded-full bg-line-strong" />
              <div className="mt-2 h-1.5 w-40 rounded-full bg-line" />
            </div>
            <div className="flex items-center gap-2 rounded-md border border-line bg-background/50 px-2.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              <span className="font-mono text-[10px] text-muted">同步正常</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {["进行中", "待办", "已完成", "成员"].map((title) => (
              <div
                key={title}
                className="flex flex-col gap-2.5 rounded-lg border border-line bg-background/40 px-3 py-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-muted">{title}</span>
                  <span className="h-3.5 w-3.5 rounded bg-line-strong" />
                </div>
                <div className="h-2 w-2/3 rounded-full bg-line-strong" />
                <div className="h-2 w-1/2 rounded-full bg-line" />
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-line bg-background/30 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] text-faint">本周进度</span>
              <span className="font-mono text-[10px] text-accent">68%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-line">
              <div className="h-full w-[68%] rounded-full bg-accent" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
