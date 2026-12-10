/**
 * HijiBusy Commerce API — Cloudflare Worker
 *
 * Handles:
 *   POST /webhooks/paddle   — Paddle payment webhook (transaction.completed etc.)
 *   GET  /download/:token   — Secure digital product download redirect
 *
 * Deployment: Cloudflare Workers (separate from the static Pages site)
 * Database:   Cloudflare D1 (SQLite at the edge) — zero additional cost on free tier
 * Storage:    Cloudflare R2 for product files — zero egress fees
 *
 * Product catalogue lives in the D1 `products` table (product_id → r2_key),
 * so downloads resolve without a redeploy. See schema.sql.
 *
 * Required Worker secrets (set via wrangler secret put <NAME>):
 *   PADDLE_WEBHOOK_SECRET   — from Paddle dashboard > Notifications > Webhook endpoint
 *   PADDLE_API_KEY          — from Paddle dashboard > Developer Tools > Authentication
 *   RESEND_API_KEY          — transactional email delivery
 *   EMAIL_FROM              — e.g. noreply@hijibusy.com.bd
 *
 * Required Worker bindings (wrangler.toml):
 *   DB       — D1 database binding
 *   ASSETS   — R2 bucket binding (product files)
 */

export interface Env {
  DB: D1Database;
  ASSETS: R2Bucket;
  PADDLE_WEBHOOK_SECRET: string;
  PADDLE_API_KEY: string;
  RESEND_API_KEY: string;
  EMAIL_FROM: string;
}

/** Reject webhooks whose signature timestamp is older than this (replay window). */
const WEBHOOK_MAX_AGE_MS = 5 * 60 * 1000;

// ─── Router ──────────────────────────────────────────────────────────────────

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "POST" && url.pathname === "/webhooks/paddle") {
      return handlePaddleWebhook(request, env);
    }

    if (request.method === "GET" && url.pathname.startsWith("/download/")) {
      const token = url.pathname.replace("/download/", "");
      return handleDownload(token, env);
    }

    return new Response("Not found", { status: 404 });
  },
};

// ─── Paddle webhook handler ───────────────────────────────────────────────────

async function handlePaddleWebhook(request: Request, env: Env): Promise<Response> {
  const rawBody = await request.text();

  // 1. Verify Paddle webhook signature (HMAC + 5-minute replay window) BEFORE anything else
  const signatureHeader = request.headers.get("paddle-signature");
  if (!signatureHeader) {
    return new Response("Missing signature", { status: 401 });
  }

  const isValid = await verifyPaddleSignature(rawBody, signatureHeader, env.PADDLE_WEBHOOK_SECRET);
  if (!isValid) {
    console.error("Paddle webhook signature verification failed");
    return new Response("Invalid signature", { status: 401 });
  }

  // 2. Parse event
  let event: PaddleEvent;
  try {
    event = JSON.parse(rawBody) as PaddleEvent;
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  // 3. Handle only transaction.completed events
  if (event.event_type !== "transaction.completed") {
    // Acknowledge other events without processing
    return new Response("OK", { status: 200 });
  }

  const txn = event.data;

  // 4. Idempotency check — Paddle retries the same event on any non-200.
  //    If the order exists but the delivery email was never sent, resend it here
  //    (Paddle's retry is the recovery path for a failed Resend call).
  const existing = await env.DB.prepare(
    "SELECT * FROM orders WHERE transaction_id = ?"
  ).bind(txn.id).first<Order>();

  if (existing) {
    if (existing.email_sent === 0) {
      try {
        await sendDeliveryEmail({
          to: existing.customer_email,
          productName: existing.product_name,
          downloadToken: existing.download_token,
          downloadExpiry: existing.download_expiry,
          env,
        });
        await env.DB.prepare(
          "UPDATE orders SET email_sent = 1, updated_at = datetime('now') WHERE id = ?"
        ).bind(existing.id).run();
        console.log(`Email resent on retry for transaction ${txn.id}`);
      } catch (err) {
        console.error(`Email resend failed again for transaction ${txn.id}:`, err);
      }
    } else {
      console.log(`Duplicate webhook for transaction ${txn.id} — skipping`);
    }
    // Return 200 either way so Paddle stops retrying; a later retry can still
    // pick up the email if it keeps failing.
    return new Response("OK", { status: 200 });
  }

  // 5. Extract customer details (payload, else Paddle API)
  const customerEmail = await resolveCustomerEmail(txn, env);
  if (!customerEmail) {
    console.error(`No customer email for transaction ${txn.id} in payload or Paddle API`);
    return new Response("No customer email", { status: 400 });
  }

  const productName = txn.items?.[0]?.price?.description ?? "HijiBusy Digital Product";
  const productId = txn.items?.[0]?.price?.product_id ?? "";
  const amountUsd = Number(txn.details?.totals?.subtotal ?? 0) / 100; // Paddle amounts are in cents

  // 6. Look up the product so we fail early and clearly on an unmapped product
  const product = await env.DB.prepare(
    "SELECT name, r2_key FROM products WHERE product_id = ? AND active = 1"
  ).bind(productId).first<Product>();

  if (!product) {
    // Log with the id so the operator can add the product row / fix the Paddle product.
    console.error(`Unknown or inactive product_id "${productId}" for transaction ${txn.id} — not in D1 products table`);
    return new Response("Unknown product", { status: 404 });
  }

  // 7. Generate secure download token
  const tokenBytes = new Uint8Array(32);
  crypto.getRandomValues(tokenBytes);
  const downloadToken = Array.from(tokenBytes).map(b => b.toString(16).padStart(2, "0")).join("");

  const downloadExpiry = new Date(Date.now() + 72 * 60 * 60 * 1000).toISOString(); // 72h

  // 8. Create order record in D1 (BEFORE the email, so a Resend failure
  //    never loses the order; email_sent stays 0 until the email succeeds)
  await env.DB.prepare(`
    INSERT INTO orders
      (transaction_id, customer_email, product_id, product_name, amount_usd,
       currency, paddle_status, download_token, download_count, download_limit,
       download_expiry, email_sent)
    VALUES (?, ?, ?, ?, ?, ?, 'completed', ?, 0, 3, ?, 0)
  `).bind(
    txn.id,
    customerEmail,
    productId,
    productName,
    amountUsd,
    txn.currency_code ?? "USD",
    downloadToken,
    downloadExpiry
  ).run();

  // 9. Send delivery email — failure is logged, never fatal.
  try {
    await sendDeliveryEmail({
      to: customerEmail,
      productName: product.name || productName,
      downloadToken,
      downloadExpiry,
      env,
    });
    await env.DB.prepare(
      "UPDATE orders SET email_sent = 1, updated_at = datetime('now') WHERE transaction_id = ?"
    ).bind(txn.id).run();
  } catch (err) {
    // Order is saved with email_sent = 0. Paddle will retry the webhook and
    // the idempotency branch above resends the email.
    console.error(`Delivery email failed for transaction ${txn.id} — will retry on next webhook:`, err);
  }

  console.log(`Order created for transaction ${txn.id}, email to ${customerEmail}`);
  return new Response("OK", { status: 200 });
}

// ─── Download handler ─────────────────────────────────────────────────────────

async function handleDownload(token: string, env: Env): Promise<Response> {
  if (!token || token.length < 32) {
    return new Response("Invalid download link", { status: 400 });
  }

  // Look up order by token
  const order = await env.DB.prepare(
    "SELECT * FROM orders WHERE download_token = ?"
  ).bind(token).first<Order>();

  if (!order) {
    return new Response("Download link not found", { status: 404 });
  }

  // Check expiry
  if (new Date(order.download_expiry) < new Date()) {
    return new Response("Download link has expired. Contact support@hijibusy.com.bd to request a new link.", { status: 410 });
  }

  // Check download limit
  if (order.download_count >= order.download_limit) {
    return new Response("Download limit reached. Contact support@hijibusy.com.bd if you need assistance.", { status: 403 });
  }

  // Resolve the R2 file key from the D1 products table
  const product = await env.DB.prepare(
    "SELECT r2_key FROM products WHERE product_id = ? AND active = 1"
  ).bind(order.product_id).first<Product>();

  if (!product?.r2_key) {
    console.error(`Download requested for order of product_id "${order.product_id}" but no active row exists in the products table (transaction ${order.transaction_id})`);
    return new Response("Product file not found — this purchase has no file mapping. Contact support@hijibusy.com.bd.", { status: 404 });
  }

  // Fetch file from R2
  const object = await env.ASSETS.get(product.r2_key);
  if (!object) {
    console.error(`R2 object "${product.r2_key}" for product_id "${order.product_id}" missing`);
    return new Response("File not found in storage — contact support@hijibusy.com.bd.", { status: 404 });
  }

  // Increment download count
  await env.DB.prepare(
    "UPDATE orders SET download_count = download_count + 1, updated_at = datetime('now') WHERE download_token = ?"
  ).bind(token).run();

  // Stream file to customer
  const filename = product.r2_key.split("/").pop() ?? "hijibusy-product.zip";
  return new Response(object.body, {
    headers: {
      "Content-Type": object.httpMetadata?.contentType ?? "application/zip",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Verify Paddle webhook HMAC-SHA256 signature.
 * - Rejects signatures older than WEBHOOK_MAX_AGE_MS (replay protection).
 * - Compares digests in constant time (XOR accumulate, no early exit).
 * https://developer.paddle.com/webhooks/signature-verification
 */
async function verifyPaddleSignature(
  rawBody: string,
  signatureHeader: string,
  secret: string
): Promise<boolean> {
  try {
    // Paddle signature header format: ts=<timestamp>;h1=<hmac>
    const parts = Object.fromEntries(
      signatureHeader.split(";").map(p => p.split("=") as [string, string])
    );
    const { ts, h1 } = parts;
    if (!ts || !h1) return false;

    // Replay window: a captured webhook cannot be replayed after 5 minutes.
    const tsMs = Number(ts);
    if (!Number.isFinite(tsMs)) return false;
    if (Date.now() - tsMs > WEBHOOK_MAX_AGE_MS) {
      console.error("Paddle webhook rejected: signature timestamp older than 5 minutes");
      return false;
    }

    const payload = `${ts}:${rawBody}`;
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
    const computed = new Uint8Array(signature);

    const expected = new Uint8Array(h1.length / 2);
    for (let i = 0; i < expected.length; i++) {
      expected[i] = parseInt(h1.substring(i * 2, i * 2 + 2), 16);
    }

    // Constant-time compare: XOR every byte into a diff accumulator.
    if (computed.length !== expected.length) return false;
    let diff = 0;
    for (let i = 0; i < computed.length; i++) {
      diff |= computed[i] ^ expected[i];
    }
    return diff === 0;
  } catch {
    return false;
  }
}

/**
 * Resolve the customer email: webhook payload first, then the Paddle API
 * (the default transaction.completed webhook does not always expand customer).
 * Returns null when neither source has an email.
 */
async function resolveCustomerEmail(txn: PaddleEvent["data"], env: Env): Promise<string | null> {
  const payloadEmail = txn.customer?.email ?? txn.billing_details?.email;
  if (payloadEmail) return payloadEmail;

  try {
    const res = await fetch(`https://api.paddle.com/transactions/${txn.id}`, {
      headers: { Authorization: `Bearer ${env.PADDLE_API_KEY}` },
    });
    if (!res.ok) {
      console.error(`Paddle API transaction fetch failed (${res.status}) for ${txn.id}`);
      return null;
    }
    const body = await res.json() as {
      data?: {
        customer?: { email?: string };
        customer_id?: string;
      };
    };
    const apiEmail = body.data?.customer?.email;
    if (apiEmail) return apiEmail;

    // Not expanded: resolve via the customer endpoint.
    const customerId = body.data?.customer_id;
    if (!customerId) return null;
    const custRes = await fetch(`https://api.paddle.com/customers/${customerId}`, {
      headers: { Authorization: `Bearer ${env.PADDLE_API_KEY}` },
    });
    if (!custRes.ok) {
      console.error(`Paddle API customer fetch failed (${custRes.status}) for ${customerId}`);
      return null;
    }
    const cust = await custRes.json() as { data?: { email?: string } };
    return cust.data?.email ?? null;
  } catch (err) {
    console.error(`Paddle API email lookup errored for ${txn.id}:`, err);
    return null;
  }
}

/**
 * Send delivery email via Resend. Throws on transport/HTTP error so the
 * caller can log and leave email_sent = 0 for the retry path.
 */
async function sendDeliveryEmail({
  to, productName, downloadToken, downloadExpiry, env,
}: {
  to: string;
  productName: string;
  downloadToken: string;
  downloadExpiry: string;
  env: Env;
}) {
  const downloadUrl = `https://api.hijibusy.com.bd/download/${downloadToken}`;
  const expiryDate = new Date(downloadExpiry).toUTCString();

  const html = `
    <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#111;">
      <h2 style="color:#0B2D7B;">Your HijiBusy download is ready</h2>
      <p>Thank you for your purchase of <strong>${productName}</strong>.</p>
      <p>
        <a href="${downloadUrl}"
           style="display:inline-block;background:#FF7A00;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;">
          Download ${productName}
        </a>
      </p>
      <p style="color:#666;font-size:14px;">
        This link expires on ${expiryDate} and can be used up to 3 times.<br>
        If you have any issues, reply to this email or contact
        <a href="mailto:support@hijibusy.com.bd">support@hijibusy.com.bd</a>.
      </p>
      <hr style="border:none;border-top:1px solid #eee;margin:24px 0;">
      <p style="color:#999;font-size:12px;">HijiBusy Biz & Tech Center · hijibusy.com.bd</p>
    </div>
  `;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      to,
      subject: `Your download: ${productName} — HijiBusy`,
      html,
    }),
  });
  if (!res.ok) {
    throw new Error(`Resend API returned ${res.status}`);
  }
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface PaddleEvent {
  event_type: string;
  data: {
    id: string;
    currency_code?: string;
    customer?: { email?: string };
    billing_details?: { email?: string };
    items?: Array<{
      price?: { description?: string; product_id?: string };
    }>;
    details?: { totals?: { subtotal?: string } };
  };
}

interface Product {
  name: string;
  r2_key: string;
}

interface Order {
  id: string;
  transaction_id: string;
  customer_email: string;
  product_id: string;
  product_name: string;
  download_token: string;
  download_count: number;
  download_limit: number;
  download_expiry: string;
  email_sent: number;
}
