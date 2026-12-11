import { NextResponse } from "next/server";
import { readContent, writeContent } from "@/lib/content-file";
import { validateSiteContent } from "@/lib/site-content-schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const content = await readContent();
    return NextResponse.json({ ok: true, content });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: `读取内容失败：${(e as Error).message}` },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  const body = (await req.json().catch(() => null)) as { content?: unknown } | null;
  const result = validateSiteContent(body?.content);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
  }
  try {
    await writeContent(result.value);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json(
      {
        ok: false,
        error: `写入失败（只读环境无法保存）：${(e as Error).message}`,
      },
      { status: 500 }
    );
  }
}
