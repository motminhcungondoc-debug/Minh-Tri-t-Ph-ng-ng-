import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../../api/worker/index.js";

const orderId = "00000000-0000-4000-8000-000000000000";

test("payment and order routes are disabled by default", async () => {
  const requests = [
    new Request("https://minh-triet.invalid/api/v1/orders", { method: "POST", body: "{}" }),
    new Request(\`https://minh-triet.invalid/api/v1/orders/\${orderId}\`, { method: "GET" }),
    new Request("https://minh-triet.invalid/api/v1/payments/webhooks/sepay", { method: "POST", body: "{}" })
  ];
  for (const request of requests) {
    const response = await worker.fetch(request, {});
    assert.equal(response.status, 404);
    assert.equal((await response.json()).error, "PAYMENTS_DISABLED");
  }
});

test("payments remain disabled unless the flag is the exact string true", async () => {
  for (const value of [false, "false", "TRUE", 1, undefined]) {
    const response = await worker.fetch(
      new Request("https://minh-triet.invalid/api/v1/orders", { method: "POST", body: "{}" }),
      { PAYMENTS_ENABLED: value }
    );
    assert.equal(response.status, 404);
    assert.equal((await response.json()).error, "PAYMENTS_DISABLED");
  }
});
