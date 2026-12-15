const ITERATIONS = 310000;
const encoder = new TextEncoder();
const toHex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
const fromHex = (value) => {
  if (!/^(?:[a-f0-9]{2})+$/i.test(value)) throw new Error("INVALID_HASH");
  return Uint8Array.from(value.match(/.{2}/g), (part) => parseInt(part, 16));
};

async function derive(password, salt, iterations = ITERATIONS) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, 256
  ));
}

export async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const digest = await derive(password, salt);
  return `pbkdf2-sha256$${ITERATIONS}$${toHex(salt)}$${toHex(digest)}`;
}

export async function verifyPassword(password, encoded) {
  try {
    const [scheme, rounds, saltHex, digestHex] = String(encoded).split("$");
    if (scheme !== "pbkdf2-sha256" || Number(rounds) < 200000 || Number(rounds) > 1000000) return false;
    const expected = fromHex(digestHex);
    const actual = await derive(password, fromHex(saltHex), Number(rounds));
    if (actual.length !== expected.length) return false;
    let difference = 0;
    for (let i = 0; i < actual.length; i++) difference |= actual[i] ^ expected[i];
    return difference === 0;
  } catch {
    return false;
  }
}

export function randomSessionToken() {
  return toHex(crypto.getRandomValues(new Uint8Array(32)));
}
