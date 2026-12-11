import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  getAdminPassword,
  makeToken,
} from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { password?: unknown };
  const password = typeof body.password === "string" ? body.password : "";

  const expectedPassword = getAdminPassword();
  if (!expectedPassword) {
    return NextResponse.json(
      { ok: false, error: "生产环境未配置 ADMIN_PASSWORD / ADMIN_SESSION_SECRET，后台已锁定" },
      { status: 503 }
    );
  }

  if (!password || password !== expectedPassword) {
    return NextResponse.json({ ok: false, error: "口令不正确" }, { status: 401 });
  }

  const token = await makeToken(password);
  if (!token) {
    return NextResponse.json(
      { ok: false, error: "生产环境未配置 ADMIN_SESSION_SECRET，后台已锁定" },
      { status: 503 }
    );
  }
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });

  return NextResponse.json({ ok: true });
}
