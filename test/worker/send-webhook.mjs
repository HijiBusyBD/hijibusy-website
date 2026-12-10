#!/usr/bin/env node
/**
 * send-webhook.mjs — POST a mock signed transaction.completed event
 * to a URL (local `wrangler dev` or a deployed Worker).
 *
 * Usage:
 *   node test/worker/send-webhook.mjs --url http://localhost:8787/webhooks/paddle \
 *        --secret paddle_sandbox_test_secret
 *
 * Options:
 *   --url <u>      Target endpoint (required)
 *   --secret <s>   Shared secret used to sign (default: paddle_sandbox_test_secret)
 *   --tamper      Change the body AFTER signing (must be rejected 401)
 *   --no-sign     Send without the paddle-signature header (must be rejected 401)
 *   --txn <id>    Transaction id (default txn_test_01) — reuse the same id to test idempotency
 *   --no-email    Remove the customer email (Worker should return 400)
 */

const args = process.argv.slice(2);
const get = (flag, def) => {
  const i = args.indexOf(flag);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : def;
};
const has = flag => args.includes(flag);

const url = get("--url");
const secret = get("--secret", "paddle_sandbox_test_secret");
const txnId = get("--txn", "txn_test_01");

function buildBody() {
  return {
    event_type: "transaction.completed",
    occurred_at: new Date().toISOString(),
    data: {
      id: txnId,
      status: "completed",
      currency_code: "USD",
      customer: has("--no-email") ? {} : { email: "buyer@example.com" },
      billing_details: has("--no-email") ? {} : { email: "buyer@example.com" },
      items: [{
        price: {
          description: "HijiBusy AI Automation Starter Kit",
          product_id: "pro_test123",
          unit_price: { amount: "2900", currency_code: "USD" },
        },
        quantity: 1,
      }],
      details: { totals: { subtotal: "2900", total: "2900" } },
    },
  };
}

// Same HMAC-SHA256 scheme the Worker uses (see test/worker/verify-signature.js)
async function sign(rawBody, secret) {
  const ts = String(Math.floor(Date.now() / 1000));
  const payload = `${ts}:${rawBody}`;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  const h1 = Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, "0")).join("");
  return `ts=${ts};h1=${h1}`;
}

async function main() {
  if (!url) {
    console.error("Missing --url <endpoint>");
    process.exit(2);
  }

  const event = buildBody();
  const rawBody = JSON.stringify(event);
  const signature = await sign(rawBody, secret);

  let bodyToSend = rawBody;
  if (has("--tamper")) {
    // mutate after signing
    bodyToSend = JSON.stringify({ ...event, data: { ...event.data, id: txnId + "_tampered" } });
  }

  const headers = { "Content-Type": "application/json" };
  if (!has("--no-sign")) headers["paddle-signature"] = signature;

  console.log(`POST ${url}`);
  console.log(`txn=${txnId} secret=${secret ? "***" : "(none)"} tamper=${has("--tamper")} no-sign=${has("--no-sign")}`);

  const res = await fetch(url, { method: "POST", headers, body: bodyToSend });
  const text = await res.text();
  console.log(`-> ${res.status} ${res.statusText}`);
  console.log(text ? `   body: ${text.slice(0, 200)}` : "   (empty body)");
  process.exit(res.status >= 200 && res.status < 300 ? 0 : 1);
}

main().catch(e => { console.error(e); process.exit(1); });
