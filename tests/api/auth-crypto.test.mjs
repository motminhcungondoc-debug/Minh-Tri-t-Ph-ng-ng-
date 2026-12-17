import test from "node:test";
import assert from "node:assert/strict";
import { hashPassword, verifyPassword, randomSessionToken } from "../../api/worker/auth-crypto.mjs";

test("password hashes are salted and verifiable", async () => {
  const a = await hashPassword("MinhTriet!2026_secure");
  const b = await hashPassword("MinhTriet!2026_secure");
  assert.notEqual(a, b, "each account must receive a unique salt");
  assert.equal(await verifyPassword("MinhTriet!2026_secure", a), true);
  assert.equal(await verifyPassword("wrong-password", a), false);
});
test("session token is cryptographically random and 256-bit hex", () => {
  const a = randomSessionToken();
  const b = randomSessionToken();
  assert.match(a, /^[a-f0-9]{64}$/);
  assert.notEqual(a, b);
});
