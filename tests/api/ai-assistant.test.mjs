import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../../api/worker/index.js";

function fakeDb() {
  const actors = new Map();
  const days = new Map();
  const sqlSeen = [];
  return {
    sqlSeen,
    prepare(sql) {
      return {
        async run() {
          sqlSeen.push({ sql, args: [] });
          return { success: true };
        },
        bind(...args) {
          return {
            async first() {
              sqlSeen.push({ sql, args });
              if (sql.includes("INSERT INTO ai_usage_actor_daily")) {
                const [day, actor, , limit] = args;
                const key = day + ":" + actor;
                const next = (actors.get(key) || 0) + 1;
                if (next > limit) return null;
                actors.set(key, next);
                return { request_count: next };
              }
              if (sql.includes("INSERT INTO ai_usage_daily")) {
                const [day, , limit] = args;
                const next = (days.get(day) || 0) + 1;
                if (next > limit) return null;
                days.set(day, next);
                return { request_count: next };
              }
              throw new Error("Unexpected D1 first() statement");
            },
            async run() {
              sqlSeen.push({ sql, args });
              return { success: true };
            }
          };
        }
      };
    }
  };
}

function envFor(answer = "謹疏\n伏願明理行善。") {
  return {
    AI_ENABLED: "true",
    PUBLIC_ORIGIN: "https://minh-triet.example",
    AI_RATE_LIMIT_HASH_SECRET: "test-only-secret",
    AI_DAILY_REQUEST_CAP: "2",
    AI_PER_IP_DAILY_LIMIT: "1",
    DB: fakeDb(),
    AI: {
      async run(model, input) {
        assert.equal(model, "@cf/meta/llama-3.1-8b-instruct");
        assert.ok(input.messages.some(message => message.role === "system"));
        return { response: answer };
      }
    }
  };
}

function request({ ip = "203.0.113.10", origin = "https://minh-triet.example", module = "han_nom", task = "draft_new_han_text", prompt = "Biên soạn một văn bản mới, không thuộc nghi quỹ cổ.", method = "POST" } = {}) {
  return new Request("https://api.minh-triet.example/api/v1/ai/assistant", {
    method,
    headers: {
      Origin: origin,
      "Content-Type": "application/json",
      "CF-Connecting-IP": ip
    },
    body: method === "POST" ? JSON.stringify({ module, task, prompt }) : undefined
  });
}

test("AI route is opt-in and disabled until owner configures it", async () => {
  const env = envFor();
  env.AI_ENABLED = "false";
  const response = await worker.fetch(request(), env);
  assert.equal(response.status, 503);
  assert.equal((await response.json()).error, "AI_NOT_CONFIGURED");
});

test("AI route rejects an origin outside the configured app origin", async () => {
  const response = await worker.fetch(request({ origin: "https://attacker.example" }), envFor());
  assert.equal(response.status, 403);
  assert.equal((await response.json()).error, "ORIGIN_NOT_ALLOWED");
});

test("AI preflight returns a bodyless 204 with a strict origin", async () => {
  const response = await worker.fetch(request({ method: "OPTIONS" }), envFor());
  assert.equal(response.status, 204);
  assert.equal(await response.text(), "");
  assert.equal(response.headers.get("access-control-allow-origin"), "https://minh-triet.example");
});

test("AI task allowlist rejects unsupported task names", async () => {
  const response = await worker.fetch(request({ module: "han_nom", task: "invent_traditional_khoa_nghi" }), envFor());
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error, "TASK_NOT_ALLOWED");
});

test("Han/Nom drafting accepts Han-only output and always requires human review", async () => {
  const env = envFor("謹疏\n伏願明理行善。");
  const response = await worker.fetch(request(), env);
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.answer, "謹疏\n伏願明理行善。");
  assert.equal(body.reviewRequired, true);
  assert.equal(body.printAllowed, false);
  assert.equal(body.usage.dailyCap, 2);
  assert.equal(env.DB.sqlSeen.some(entry => JSON.stringify(entry.args).includes("Biên soạn")), false, "D1 must not receive or store the prompt");
});

test("Han/Nom drafting rejects Quốc ngữ or Latin output from the model", async () => {
  const response = await worker.fetch(request(), envFor("Kính dâng Tam Bảo."));
  assert.equal(response.status, 502);
  assert.equal((await response.json()).error, "HAN_TEXT_OUTPUT_REJECTED");
});

test("AI usage is capped per caller and globally", async () => {
  const env = envFor();
  const first = await worker.fetch(request({ ip: "203.0.113.10" }), env);
  assert.equal(first.status, 200);
  const secondSameIp = await worker.fetch(request({ ip: "203.0.113.10" }), env);
  assert.equal(secondSameIp.status, 429);
  assert.equal((await secondSameIp.json()).error, "DAILY_CALLER_LIMIT");
  const secondIp = await worker.fetch(request({ ip: "203.0.113.11" }), env);
  assert.equal(secondIp.status, 200);
  const thirdIp = await worker.fetch(request({ ip: "203.0.113.12" }), env);
  assert.equal(thirdIp.status, 429);
  assert.equal((await thirdIp.json()).error, "DAILY_AI_LIMIT");
});
