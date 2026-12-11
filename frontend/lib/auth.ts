/**
 * 一期鉴权：环境变量口令 + 基于 WebCrypto 的会话令牌（Cookie）。
 * 仅用 Web 标准 API（TextEncoder / crypto.subtle），可在 Edge 中间件与
 * Node Route Handler 中共用，零依赖。生产环境请设置强口令与随机密钥。
 */

export const SESSION_COOKIE = "nc_admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 小时

const IS_PRODUCTION = process.env.NODE_ENV === "production";

export function getAdminPassword(): string | null {
  const configured = process.env.ADMIN_PASSWORD?.trim();
  if (configured) return configured;
  return IS_PRODUCTION ? null : "qiling-storefront-admin";
}

function getSecret(): string | null {
  const configured = process.env.ADMIN_SESSION_SECRET?.trim();
  if (configured) return configured;
  return IS_PRODUCTION ? null : "dev-insecure-secret-change-me";
}

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** 令牌 = sha256(password :: secret)，随口令与密钥变化而失效；生产环境未配置时 fail-closed 返回 null */
export async function makeToken(password: string): Promise<string | null> {
  const secret = getSecret();
  if (!secret) return null;
  const enc = new TextEncoder().encode(`${password}::${secret}`);
  const digest = await crypto.subtle.digest("SHA-256", enc);
  return toHex(digest);
}

export async function currentToken(): Promise<string | null> {
  const pwd = getAdminPassword();
  if (!pwd) return null;
  return makeToken(pwd);
}

/** 定长比较，避免时序泄露 */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function isValidToken(token: string | undefined | null): Promise<boolean> {
  if (!token) return false;
  const expected = await currentToken();
  if (!expected) return false;
  return safeEqual(token, expected);
}
