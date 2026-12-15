import { hashPassword, verifyPassword, randomSessionToken } from "./auth-crypto.mjs";

const json = (data, status = 200, extraHeaders = {}) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extraHeaders }
});
const encoder = new TextEncoder();
const hex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
async function sha256(value) { return hex(await crypto.subtle.digest("SHA-256", encoder.encode(value))); }
function cookieValue(request, name) {
  for (const part of (request.headers.get("Cookie") || "").split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=");
  }
  return null;
}
function originAllowed(request, env) {
  const origin = request.headers.get("Origin");
  return Boolean(origin) && origin === (env.APP_ORIGIN || new URL(request.url).origin);
}
function sessionCookie(token, age = 2592000) {
  return `mt_session=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`;
}
function validEmail(email) {
  return typeof email === "string" && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
async function rateLimited(env, email, ip) {
  const since = new Date(Date.now() - 15 * 60 * 1000).toISOString();
  const emailKey = await sha256("email:" + email);
  const ipKey = await sha256("ip:" + ip);
  const row = await env.DB.prepare(
    "SELECT COUNT(*) AS n FROM auth_attempts WHERE key_hash IN (?, ?) AND succeeded = 0 AND attempted_at > ?"
  ).bind(emailKey, ipKey, since).first();
  return Number(row?.n || 0) >= 20;
}
async function recordAttempt(env, email, ip, succeeded) {
  const now = new Date().toISOString();
  const keys = [await sha256("email:" + email), await sha256("ip:" + ip)];
  await env.DB.batch(keys.map((key) => env.DB.prepare(
    "INSERT INTO auth_attempts(id, key_hash, attempted_at, succeeded) VALUES(?, ?, ?, ?)"
  ).bind(crypto.randomUUID(), key, now, succeeded ? 1 : 0)));
  await env.DB.prepare("DELETE FROM auth_attempts WHERE attempted_at < ?")
    .bind(new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()).run();
}
async function createSession(request, env, memberId) {
  const token = randomSessionToken();
  const now = new Date();
  const expires = new Date(now.getTime() + 30 * 86400000);
  await env.DB.prepare(
    "INSERT INTO member_sessions(id, member_id, session_token_hash, device_label, created_at, expires_at, last_seen_at) VALUES(?, ?, ?, ?, ?, ?, ?)"
  ).bind(
    crypto.randomUUID(), memberId, await sha256(token),
    String(request.headers.get("User-Agent") || "Unknown device").slice(0, 160),
    now.toISOString(), expires.toISOString(), now.toISOString()
  ).run();
  await env.DB.prepare(
    "INSERT INTO audit_logs(id, actor_member_id, action, target_type, target_id, created_at) VALUES(?, ?, 'member.session_created', 'member', ?, ?)"
  ).bind(crypto.randomUUID(), memberId, memberId, now.toISOString()).run();
  return json({ authenticated: true, expiresAt: expires.toISOString() }, 200, { "set-cookie": sessionCookie(token) });
}
async function register(request, env) {
  if (!originAllowed(request, env)) return json({ error: "ORIGIN_NOT_ALLOWED" }, 403);
  let body; try { body = await request.json(); } catch { return json({ error: "INVALID_JSON" }, 400); }
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const displayName = String(body.displayName || "").trim().slice(0, 80);
  if (!validEmail(email)) return json({ error: "INVALID_EMAIL" }, 400);
  if (password.length < 12 || password.length > 128) return json({ error: "PASSWORD_POLICY", message: "Mật khẩu cần từ 12 đến 128 ký tự." }, 400);
  if (body.acceptTerms !== true) return json({ error: "CONSENT_REQUIRED" }, 400);
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  if (await rateLimited(env, email, ip)) return json({ error: "RATE_LIMITED" }, 429);
  const existing = await env.DB.prepare("SELECT id FROM members WHERE email = ? LIMIT 1").bind(email).first();
  if (existing) { await recordAttempt(env, email, ip, false); return json({ error: "REGISTRATION_UNAVAILABLE" }, 409); }
  const now = new Date().toISOString();
  const memberId = crypto.randomUUID();
  try {
    const passwordHash = await hashPassword(password);
    await env.DB.batch([
      env.DB.prepare("INSERT INTO members(id, email, display_name, password_hash, status, created_at, updated_at) VALUES(?, ?, ?, ?, 'active', ?, ?)")
        .bind(memberId, email, displayName || null, passwordHash, now, now),
      env.DB.prepare("INSERT INTO member_consents(id, member_id, policy_version, consent_type, granted, recorded_at) VALUES(?, ?, '2026-12-15', 'terms_and_privacy', 1, ?)")
        .bind(crypto.randomUUID(), memberId, now),
      env.DB.prepare("INSERT INTO audit_logs(id, actor_member_id, action, target_type, target_id, reason, created_at) VALUES(?, ?, 'member.register', 'member', ?, 'Self-service registration', ?)")
        .bind(crypto.randomUUID(), memberId, memberId, now)
    ]);
  } catch {
    await recordAttempt(env, email, ip, false);
    return json({ error: "REGISTRATION_UNAVAILABLE", message: "Không thể tạo tài khoản với thông tin này." }, 409);
  }
  await recordAttempt(env, email, ip, true);
  return createSession(request, env, memberId);
}
async function login(request, env) {
  if (!originAllowed(request, env)) return json({ error: "ORIGIN_NOT_ALLOWED" }, 403);
  let body; try { body = await request.json(); } catch { return json({ error: "INVALID_JSON" }, 400); }
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  if (!validEmail(email) || !password || password.length > 128) return json({ error: "INVALID_CREDENTIALS" }, 400);
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  if (await rateLimited(env, email, ip)) return json({ error: "RATE_LIMITED" }, 429);
  const member = await env.DB.prepare("SELECT id, password_hash, status FROM members WHERE email = ? LIMIT 1").bind(email).first();
  const dummyHash = "pbkdf2-sha256$310000$00112233445566778899aabbccddeeff$0000000000000000000000000000000000000000000000000000000000000000";
  const valid = await verifyPassword(password, member?.password_hash || dummyHash);
  if (!member || !valid || member.status !== "active") {
    await recordAttempt(env, email, ip, false);
    return json({ error: "INVALID_CREDENTIALS", message: "Email hoặc mật khẩu chưa chính xác." }, 401);
  }
  const now = new Date().toISOString();
  await env.DB.prepare("UPDATE members SET last_login_at = ?, updated_at = ? WHERE id = ?").bind(now, now, member.id).run();
  await env.DB.prepare("INSERT INTO audit_logs(id, actor_member_id, action, target_type, target_id, created_at) VALUES(?, ?, 'member.login', 'member', ?, ?)")
    .bind(crypto.randomUUID(), member.id, member.id, now).run();
  await recordAttempt(env, email, ip, true);
  return createSession(request, env, member.id);
}
async function currentMember(request, env) {
  const token = cookieValue(request, "mt_session");
  if (!token || token.length !== 64) return json({ error: "UNAUTHENTICATED" }, 401);
  const tokenHash = await sha256(token);
  const member = await env.DB.prepare(
    `SELECT m.id, m.email, m.display_name, m.email_verified_at
       FROM member_sessions s JOIN members m ON m.id = s.member_id
      WHERE s.session_token_hash = ? AND s.revoked_at IS NULL AND s.expires_at > ? AND m.status = 'active'
      LIMIT 1`
  ).bind(tokenHash, new Date().toISOString()).first();
  if (!member) return json({ error: "UNAUTHENTICATED" }, 401);
  await env.DB.prepare("UPDATE member_sessions SET last_seen_at = ? WHERE session_token_hash = ?")
    .bind(new Date().toISOString(), tokenHash).run();
  return json({ authenticated: true, member: { id: member.id, email: member.email, displayName: member.display_name, emailVerified: Boolean(member.email_verified_at) } });
}
async function logout(request, env) {
  if (!originAllowed(request, env)) return json({ error: "ORIGIN_NOT_ALLOWED" }, 403);
  const token = cookieValue(request, "mt_session");
  if (token && token.length === 64) {
    await env.DB.prepare("UPDATE member_sessions SET revoked_at = ? WHERE session_token_hash = ? AND revoked_at IS NULL")
      .bind(new Date().toISOString(), await sha256(token)).run();
  }
  return json({ authenticated: false }, 200, { "set-cookie": sessionCookie("", 0) });
}
export async function handleAuthRequest(request, env) {
  const path = new URL(request.url).pathname;
  if (request.method === "POST" && path === "/api/v1/auth/register") return register(request, env);
  if (request.method === "POST" && path === "/api/v1/auth/login") return login(request, env);
  if (request.method === "POST" && path === "/api/v1/auth/logout") return logout(request, env);
  if (request.method === "GET" && path === "/api/v1/members/me") return currentMember(request, env);
  return null;
}
