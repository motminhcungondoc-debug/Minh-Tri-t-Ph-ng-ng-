import apiWorker from "./index.js";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-SePay-Signature, X-SePay-Timestamp",
    "Vary": "Origin"
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // One public front door: all API routes are dispatched to the existing API application.
    if (url.pathname.startsWith("/api/")) {
      const requestOrigin = request.headers.get("Origin");
      const allowedOrigin = env.ALLOWED_ORIGIN || url.origin;
      if (requestOrigin && requestOrigin !== allowedOrigin) {
        return json({ error: "ORIGIN_NOT_ALLOWED" }, 403);
      }

      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: requestOrigin ? corsHeaders(requestOrigin) : {}
        });
      }

      const response = await apiWorker.fetch(request, env);
      if (!requestOrigin) return response;
      const headers = new Headers(response.headers);
      for (const [key, value] of Object.entries(corsHeaders(requestOrigin))) {
        headers.set(key, value);
      }
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers
      });
    }

    // The same Worker serves the approved static asset directory for non-API paths.
    if (!env.ASSETS || typeof env.ASSETS.fetch !== "function") {
      return json({ error: "STATIC_ASSETS_NOT_CONFIGURED" }, 503);
    }
    return env.ASSETS.fetch(request);
  }
};
