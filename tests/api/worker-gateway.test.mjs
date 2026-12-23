import test from "node:test";
import assert from "node:assert/strict";
import gateway from "../../api/worker/gateway.js";

test("non-API paths are served by the static asset binding", async () => {
  let called = false;
  const response = await gateway.fetch(new Request("https://minhtriet.example/"), {
    ASSETS: { fetch: async request => { called = request.url.endsWith("/"); return new Response("asset", { status: 200 }); } }
  });
  assert.equal(called, true);
  assert.equal(await response.text(), "asset");
});

test("API routes are dispatched to the existing API application", async () => {
  const response = await gateway.fetch(new Request("https://minhtriet.example/api/v1/orders", { method: "POST" }), {});
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "PAYMENTS_DISABLED" });
});

test("cross-origin API requests are rejected unless the exact origin is allowed", async () => {
  const request = new Request("https://minhtriet.example/api/v1/orders", {
    method: "POST", headers: { Origin: "https://attacker.example" }
  });
  const response = await gateway.fetch(request, {});
  assert.equal(response.status, 403);
  assert.deepEqual(await response.json(), { error: "ORIGIN_NOT_ALLOWED" });
});

test("same-origin preflight receives a constrained CORS response", async () => {
  const request = new Request("https://minhtriet.example/api/v1/orders", {
    method: "OPTIONS", headers: { Origin: "https://minhtriet.example" }
  });
  const response = await gateway.fetch(request, {});
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), "https://minhtriet.example");
  assert.equal(response.headers.get("Access-Control-Allow-Credentials"), "true");
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), "*", false);
});
