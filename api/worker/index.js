/**
 * Minh Triết API — order creation and SePay webhook verification.
 * Runtime: Cloudflare Workers + D1.
 *
 * IMPORTANT:
 * - Requires an already-implemented, secure login flow that creates member_sessions.
 * - This file does NOT implement registration/login/password reset.
 * - Never enable webhook without HMAC secret and receiving-account allowlist.
 * - Bank account details are intentionally not hard-coded.
 */
const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

const hex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function sha256(value) {
  const bytes = new TextEncoder().encode(value);
  return hex(await crypto.subtle.digest("SHA-256", bytes));
}

function cookieValue(request, name) {
  const cookie = request.headers.get("Cookie") || "";
  for (const part of cookie.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=");
  }
  return null;
}

async function authenticatedMember(request, env) {
  const token = cookieValue(request, "mt_session");
  if (!token || token.length < 32) return null;
  const tokenHash = await sha256(token);
  const row = await env.DB.prepare(
    `SELECT m.id, m.status
       FROM member_sessions s
       JOIN members m ON m.id = s.member_id
      WHERE s.session_token_hash = ?
        AND s.revoked_at IS NULL
        AND s.expires_at > ?
        AND m.status = 'active'
      LIMIT 1`
  ).bind(tokenHash, new Date().toISOString()).first();
  return row || null;
}

function safeOrderCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(7));
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (const b of bytes) suffix += alphabet[b % alphabet.length];
  return "MT" + suffix;
}

function extractOrderCode(payload) {
  if (typeof payload.code === "string" && /^MT[A-HJ-NP-Z2-9]{7}$/.test(payload.code)) return payload.code;
  const text = String(payload.content || "");
  const match = text.match(/\bMT[A-HJ-NP-Z2-9]{7}\b/);
  return match ? match[0] : null;
}

async function verifySePayHmac(request, rawBody, secret) {
  const signature = request.headers.get("X-SePay-Signature") || "";
  const timestamp = request.headers.get("X-SePay-Timestamp") || "";
  if (!secret || !/^\d+$/.test(timestamp) || !/^sha256=[a-f0-9]{64}$/i.test(signature)) return false;
  const seconds = Number(timestamp);
  if (!Number.isFinite(seconds) || Math.abs(Date.now() / 1000 - seconds) > 300) return false;
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const signed = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(timestamp + "." + rawBody));
  const expected = "sha256=" + hex(signed);
  const a = new TextEncoder().encode(expected.toLowerCase());
  const b = new TextEncoder().encode(signature.toLowerCase());
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function createOrder(request, env) {
  const member = await authenticatedMember(request, env);
  if (!member) return json({ error: "UNAUTHENTICATED" }, 401);

  let body;
  try { body = await request.json(); } catch { return json({ error: "INVALID_JSON" }, 400); }
  const productId = String(body.productId || "");
  if (!["LIB-VAN-KHAN-LIFETIME", "LIB-KHOA-NGHI-COMMON-LIFETIME"].includes(productId)) {
    return json({ error: "PRODUCT_NOT_AVAILABLE" }, 400);
  }

  const product = await env.DB.prepare(
    "SELECT id, name, price_vnd FROM products WHERE id = ? AND status = 'active' LIMIT 1"
  ).bind(productId).first();
  if (!product) return json({ error: "PRODUCT_NOT_FOUND" }, 404);

  const now = new Date();
  const orderId = crypto.randomUUID();
  const orderCode = safeOrderCode();
  const expiresAt = new Date(now.getTime() + 30 * 60 * 1000).toISOString();
  const statements = [
    env.DB.prepare(
      "INSERT INTO orders(id, member_id, order_code, status, currency, total_vnd, created_at, expires_at) VALUES(?, ?, ?, 'pending', 'VND', ?, ?, ?)"
    ).bind(orderId, member.id, orderCode, product.price_vnd, now.toISOString(), expiresAt),
    env.DB.prepare(
      "INSERT INTO order_items(id, order_id, product_id, product_name_snapshot, unit_price_vnd, quantity) VALUES(?, ?, ?, ?, ?, 1)"
    ).bind(crypto.randomUUID(), orderId, product.id, product.name, product.price_vnd)
  ];
  await env.DB.batch(statements);

  const bankReady = Boolean(env.BANK_BIN && env.BANK_ACCOUNT_NUMBER && env.BANK_ACCOUNT_NAME);
  let qrUrl = null;
  if (bankReady) {
    const params = new URLSearchParams({
      amount: String(product.price_vnd),
      addInfo: orderCode,
      accountName: env.BANK_ACCOUNT_NAME
    });
    qrUrl = `https://img.vietqr.io/image/${encodeURIComponent(env.BANK_BIN)}-${encodeURIComponent(env.BANK_ACCOUNT_NUMBER)}-compact2.png?${params.toString()}`;
  }

  return json({
    orderId,
    orderCode,
    status: "pending",
    amountVnd: product.price_vnd,
    product: { id: product.id, name: product.name },
    expiresAt,
    qrUrl,
    paymentSetup: bankReady ? "configured" : "awaiting_owner_bank_configuration"
  }, 201);
}

async function getOrder(request, env, orderId) {
  const member = await authenticatedMember(request, env);
  if (!member) return json({ error: "UNAUTHENTICATED" }, 401);
  const row = await env.DB.prepare(
    "SELECT id, order_code, status, total_vnd, created_at, expires_at, paid_at FROM orders WHERE id = ? AND member_id = ? LIMIT 1"
  ).bind(orderId, member.id).first();
  if (!row) return json({ error: "ORDER_NOT_FOUND" }, 404);
  return json(row);
}

async function recordException(env, payload, reason, orderCode) {
  const transactionId = String(payload.id ?? "");
  if (!transactionId) return;
  const redacted = {
    id: transactionId,
    gateway: payload.gateway || null,
    code: payload.code || null,
    transferType: payload.transferType || null,
    transferAmount: Number(payload.transferAmount || 0),
    referenceCode: payload.referenceCode || null
  };
  await env.DB.prepare(
    `INSERT OR IGNORE INTO payment_exceptions
      (id, provider, provider_transaction_id, reason, order_code, amount_vnd, receiving_account_ref, payload_redacted, received_at)
     VALUES (?, 'sepay', ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    crypto.randomUUID(), transactionId, reason, orderCode,
    Number(payload.transferAmount || 0), String(payload.accountNumber || ""),
    JSON.stringify(redacted), new Date().toISOString()
  ).run();
}

async function sepayWebhook(request, env) {
  const rawBody = await request.text();
  if (!(await verifySePayHmac(request, rawBody, env.SEPAY_WEBHOOK_SECRET))) {
    return json({ success: false, error: "INVALID_SIGNATURE" }, 401);
  }

  let payload;
  try { payload = JSON.parse(rawBody); } catch { return json({ success: false, error: "INVALID_JSON" }, 400); }

  const orderCode = extractOrderCode(payload);
  if (payload.transferType !== "in") {
    await recordException(env, payload, "NOT_INCOMING_TRANSFER", orderCode);
    return json({ success: true });
  }
  if (!env.SEPAY_RECEIVING_ACCOUNT || String(payload.accountNumber || "") !== String(env.SEPAY_RECEIVING_ACCOUNT)) {
    await recordException(env, payload, "RECEIVING_ACCOUNT_MISMATCH", orderCode);
    return json({ success: true });
  }
  if (!orderCode || !Number.isSafeInteger(Number(payload.transferAmount)) || Number(payload.transferAmount) <= 0 || payload.id == null) {
    await recordException(env, payload, "MISSING_ORDER_CODE_OR_INVALID_AMOUNT_OR_TRANSACTION_ID", orderCode);
    return json({ success: true });
  }

  const order = await env.DB.prepare(
    "SELECT id, status, total_vnd FROM orders WHERE order_code = ? LIMIT 1"
  ).bind(orderCode).first();
  if (!order) {
    await recordException(env, payload, "ORDER_NOT_FOUND", orderCode);
    return json({ success: true });
  }
  if (Number(payload.transferAmount) !== Number(order.total_vnd)) {
    await recordException(env, payload, "AMOUNT_MISMATCH", orderCode);
    return json({ success: true });
  }
  if (order.status !== "pending" && order.status !== "paid") {
    await recordException(env, payload, "ORDER_NOT_PAYABLE_" + order.status.toUpperCase(), orderCode);
    return json({ success: true });
  }

  const txId = String(payload.id);
  const priorEvent = await env.DB.prepare(
    "SELECT order_id FROM payment_events WHERE provider = 'sepay' AND provider_transaction_id = ? LIMIT 1"
  ).bind(txId).first();
  if (priorEvent) {
    if (priorEvent.order_id === order.id) return json({ success: true });
    await recordException(env, payload, "TRANSACTION_ID_ALREADY_USED_FOR_ANOTHER_ORDER", orderCode);
    return json({ success: true });
  }
  if (order.status === "paid") {
    await recordException(env, payload, "ORDER_ALREADY_PAID_ADDITIONAL_PAYMENT", orderCode);
    return json({ success: true });
  }

  const now = new Date().toISOString();
  await env.DB.batch([
    env.DB.prepare(
      `INSERT OR IGNORE INTO payment_events
       (id, order_id, provider, provider_transaction_id, receiving_account_ref, amount_vnd, direction, raw_event_redacted, signature_verified, processed_at, received_at)
       VALUES (?, ?, 'sepay', ?, ?, ?, 'in', ?, 1, ?, ?)`
    ).bind(
      crypto.randomUUID(), order.id, txId, String(payload.accountNumber),
      Number(payload.transferAmount),
      JSON.stringify({ id: txId, gateway: payload.gateway || null, code: payload.code || null, referenceCode: payload.referenceCode || null, transferAmount: Number(payload.transferAmount) }),
      now, now
    ),
    env.DB.prepare(
      `UPDATE orders SET status = 'paid', paid_at = COALESCE(paid_at, ?)
       WHERE id = ? AND status = 'pending'
         AND EXISTS (SELECT 1 FROM payment_events e WHERE e.provider = 'sepay' AND e.provider_transaction_id = ? AND e.order_id = orders.id AND e.signature_verified = 1)`
    ).bind(now, order.id, txId),
    env.DB.prepare(
      `INSERT OR IGNORE INTO entitlements(id, member_id, product_id, order_id, status, granted_at)
       SELECT ?, o.member_id, oi.product_id, o.id, 'active', ?
         FROM orders o JOIN order_items oi ON oi.order_id = o.id
        WHERE o.id = ? AND o.status = 'paid'
          AND EXISTS (SELECT 1 FROM payment_events e WHERE e.provider = 'sepay' AND e.provider_transaction_id = ? AND e.order_id = o.id AND e.signature_verified = 1)`
    ).bind(crypto.randomUUID(), now, order.id, txId)
  ]);
  return json({ success: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
        // === BỘ MÁY TÍNH TOÁN MA TRẬN 108 TRẠNG THÁI (PHÂN TẦNG 40/60) ===
    if (url.pathname === "/api/phat-so-108") {
      const allowedOrigins = ["https://onrender.com", "https://minhtrietphuongdong.vn"];
      const origin = request.headers.get("Origin");
      const corsHeaders = {
        "Access-Control-Allow-Origin": allowedOrigins.includes(origin) ? origin : allowedOrigins[0],
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      };
      if (request.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
      if (request.method !== "POST") {
        return new Response(JSON.stringify({ error: "Method Not Allowed" }), { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
      try {
        const { fullName, birthDate, birthHour, queryTimestamp, accessTier, token } = await request.json();
        const nameVector = (fullName || "A").trim().split("").reduce((a, c) => a + c.charCodeAt(0), 0);
        const dateSum = (birthDate || "1").replace(/\D/g, "").split("").reduce((a, d) => a + parseInt(d, 10), 0);
        const nhanDuyen = ((nameVector + dateSum) % 12) + 1;
        const canDoc = ((parseInt(birthHour || 12, 10) + nameVector) % 3) + 1;
        const chuyenHoa = ((Math.floor((queryTimestamp || Date.now()) / 3600000) + nhanDuyen) % 3) + 1;
        const stateIndex = ((nhanDuyen - 1) * 9) + ((canDoc - 1) * 3) + chuyenHoa;
        const stateCode = `PSH-${String(stateIndex).padStart(3, '0')}`;

        let isPremium = false;
        if (accessTier === "PREMIUM_60" && token && env.SECRET_SIGNING_KEY) {
          const parts = token.split(".");
          if (parts.length === 2) {
            const enc = new TextEncoder();
            const key = await crypto.subtle.importKey("raw", enc.encode(env.SECRET_SIGNING_KEY), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
            const sig = new Uint8Array(parts[1].match(/.{1,2}/g).map(b => parseInt(b, 16)));
            isPremium = await crypto.subtle.verify("HMAC", key, sig, enc.encode(parts[0]));
          }
        }

        const result = {
          tier: isPremium ? "PREMIUM_60" : "FREE_40",
          stateCode,
          summaryDiagnosis: "Nhận diện cấu trúc nhận thức nền tảng và điểm nghẽn tâm lý hiện tại.",
          coreFocus: "Định vị năng lực tự chủ — Cô tịch bất cô độc."
        };

        if (isPremium) {
          result.deepAnalysis = {
            axes: { nhanDuyen, canDoc, chuyenHoa },
            clinicalPsychologyProfile: "Báo cáo phân tích cơ chế nhận thức – hành vi chi tiết theo tọa độ.",
            easternMetaphysicsMapping: "Đối chiếu hào động Kinh Dịch, cung Mệnh Tử Vi và Dụng thần Bát Tự.",
            actionableProtocol: "Lộ trình chuyển hóa hành vi thực tiễn theo từng tuần."
          };
        } else {
          result.lockedModules = [
            "Phân tích tương tác đa tầng (Tử Vi + Bát Tự + Sinh Trắc + Dịch Lý)",
            "Chẩn đoán cơ chế phòng vệ thần kinh & thiên kiến nhận thức",
            "Phác đồ điều chỉnh hành vi & thực hành thiền quán 90 ngày"
          ];
        }
        return new Response(JSON.stringify(result), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      } catch (e) {
        return new Response(JSON.stringify({ error: "Lỗi xử lý dữ liệu" }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
    }
    // === KẾT THÚC BỘ MÁY 108 TRẠNG THÁI ===

    const isPaymentRoute = url.pathname === "/api/v1/orders" || /^\/api\/v1\/orders\/[0-9a-f-]{36}$/i.test(url.pathname) || url.pathname.startsWith("/api/v1/payments/");
    if (isPaymentRoute && env.PAYMENTS_ENABLED !== "true") return json({ error: "PAYMENTS_DISABLED" }, 404);
    if (request.method === "POST" && url.pathname === "/api/v1/orders") return createOrder(request, env);
    const orderMatch = url.pathname.match(/^\/api\/v1\/orders\/([0-9a-f-]{36})$/i);
    if (request.method === "GET" && orderMatch) return getOrder(request, env, orderMatch[1]);
    if (request.method === "POST" && url.pathname === "/api/v1/payments/webhooks/sepay") return sepayWebhook(request, env);
    return json({ error: "NOT_FOUND" }, 404);
  }
};
