import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import type { SiteContent } from "@/lib/site-content-schema";

/** data/site-content.json 的绝对路径 */
export const CONTENT_PATH = path.join(process.cwd(), "data", "site-content.json");

export async function readContent(): Promise<SiteContent> {
  const raw = await fs.readFile(CONTENT_PATH, "utf-8");
  return JSON.parse(raw) as SiteContent;
}

/**
 * 写入内容。覆盖前把上一份备份到 site-content.json.bak，便于回滚。
 * 只读文件系统会抛错，调用方需捕获并给出降级提示。
 */
export async function writeContent(content: SiteContent): Promise<void> {
  try {
    const prev = await fs.readFile(CONTENT_PATH, "utf-8");
    await fs.writeFile(`${CONTENT_PATH}.bak`, prev, "utf-8");
  } catch {
    // 首次写入或无原文件时忽略
  }
  await fs.writeFile(CONTENT_PATH, `${JSON.stringify(content, null, 2)}\n`, "utf-8");
}
