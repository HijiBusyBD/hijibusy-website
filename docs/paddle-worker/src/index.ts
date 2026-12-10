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

  // 1. Verify Paddle webhook signature BEFORE processing anything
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

  // 4. Idempotency check — prevent double-processing on Paddle retries
  const existing = await env.DB.prepare(
    "SELECT id FROM orders WHERE transaction_id = ?"
  ).bind(txn.id).first();

  if (existing) {
    // Already processed — return 200 so Paddle stops retrying
    console.log(`Duplicate webhook for transaction ${txn.id} — skipping`);
    return new Response("OK", { status: 200 });
  }

  // 5. Extract customer details
  const customerEmail = txn.customer?.email ?? txn.billing_details?.email;
  if (!customerEmail) {
    console.error("No customer email in transaction", txn.id);
    return new Response("No customer email", { status: 400 });
  }

  const productName = txn.items?.[0]?.price?.description ?? "HijiBusy Digital Product";
  const productId = txn.items?.[0]?.price?.product_id ?? "";
  const amountUsd = Number(txn.details?.totals?.subtotal ?? 0) / 100; // Paddle amounts are in cents

  // 6. Generate secure download token
  const tokenBytes = new Uint8Array(32);
  crypto.getRandomValues(tokenBytes);
  const downloadToken = Array.from(tokenBytes).map(b => b.toString(16).padStart(2, "0")).join("");

  const downloadExpiry = new Date(Date.now() + 72 * 60 * 60 * 1000).toISOString(); // 72h

  // 7. Create order record in D1
  await env.DB.prepare(`
    INSERT INTO orders
      (transaction_id, customer_email, product_id, product_name, amount_usd,
       currency, paddle_status, download_token, download_count, download_limit, download_expiry)
    VALUES (?, ?, ?, ?, ?, ?, 'completed', ?, 0, 3, ?)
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

  // 8. Send delivery email
  await sendDeliveryEmail({
    to: customerEmail,
    productName,
    downloadToken,
    downloadExpiry,
    env,
  });

  console.log(`Order created for transaction ${txn.id}, email sent to ${customerEmail}`);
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

  // Map product_id to R2 file key
  const fileKey = getFileKey(order.product_id);
  if (!fileKey) {
    return new Response("Product file not found", { status: 404 });
  }

  // Fetch file from R2
  const object = await env.ASSETS.get(fileKey);
  if (!object) {
    return new Response("File not found in storage", { status: 404 });
  }

  // Increment download count
  await env.DB.prepare(
    "UPDATE orders SET download_count = download_count + 1, updated_at = datetime('now') WHERE download_token = ?"
  ).bind(token).run();

  // Stream file to customer
  const filename = fileKey.split("/").pop() ?? "hijibusy-product.zip";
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

/**
 * Map Paddle product_id to R2 file key.
 * Update this map when products are created in Paddle dashboard.
 */
function getFileKey(productId: string): string | null {
  const map: Record<string, string> = {
    // "pro_<paddle_product_id>": "products/hijibusy-ai-automation-starter-kit-v1.0.zip",
    // Add entries here when Paddle products are created
  };
  return map[productId] ?? null;
}

/**
 * Send delivery email via Resend.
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

  await fetch("https://api.resend.com/emails", {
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
}
