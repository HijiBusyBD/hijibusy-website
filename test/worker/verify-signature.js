/**
 * Extracted copy of the HMAC verification logic from
 * docs/paddle-worker/src/index.ts (verifyPaddleSignature).
 *
 * Kept in plain Node (web crypto) so the unit test can run with `node`
 * and no dependencies. If the Worker changes, update this copy.
 */

async function verifyPaddleSignature(rawBody, signatureHeader, secret) {
  try {
    // Paddle signature header format: ts=<timestamp>;h1=<hmac>
    const parts = Object.fromEntries(
      signatureHeader.split(";").map(p => p.split("="))
    );
    const { ts, h1 } = parts;
    if (!ts || !h1) return false;

    const payload = `${ts}:${rawBody}`;
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
    const computed = Array.from(new Uint8Array(signature))
      .map(b => b.toString(16).padStart(2, "0"))
      .join("");

    return computed === h1;
  } catch {
    return false;
  }
}

/** Sign a body the way Paddle does, for tests and send-webhook.mjs. */
async function signPaddlePayload(rawBody, ts, secret) {
  const payload = `${ts}:${rawBody}`;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  const computed = Array.from(new Uint8Array(signature))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
  return `ts=${ts};h1=${computed}`;
}

module.exports = { verifyPaddleSignature, signPaddlePayload };
