import { iconByName, type IconName } from "@/components/icons";
import type { Capability } from "@/lib/content";

/** 单个产品能力卡片，一卡一目的 */
export function CapabilityCard({ item }: { item: Capability }) {
  const Icon = iconByName[item.icon as IconName];
  return (
    <div className="group flex h-full flex-col gap-4 rounded-lg border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong hover:bg-surface-hover">
      <div className="flex items-center justify-between">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent-soft text-accent">
          <Icon className="h-[22px] w-[22px]" />
        </span>
        <span className="text-eyebrow uppercase text-faint">{item.purpose}</span>
      </div>
      <h3 className="text-h3 font-semibold text-foreground">{item.title}</h3>
      <p className="text-sm leading-relaxed text-muted">{item.summary}</p>
    </div>
  );
}
