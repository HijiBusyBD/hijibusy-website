-- HijiBusy Commerce — D1 database schema
-- Apply with: wrangler d1 execute hijibusy-orders --file=schema.sql --remote
-- (use --local for local dev)

-- Product catalogue: Paddle product_id -> R2 file key.
-- The download handler looks up r2_key here, so adding/repairing a product
-- is a data change, not a Worker redeploy.
CREATE TABLE IF NOT EXISTS products (
  product_id  TEXT PRIMARY KEY,     -- Paddle product ID (e.g. pro_xxxxxxxx)
  name        TEXT NOT NULL,        -- Display name used in the delivery email
  r2_key      TEXT NOT NULL,         -- R2 object key, e.g. products/starter-kit-v1.0.0.zip
  active      INTEGER DEFAULT 1     -- 1 = sellable, 0 = hidden
);

CREATE TABLE IF NOT EXISTS orders (
  id              TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  transaction_id  TEXT UNIQUE NOT NULL,     -- Paddle transaction ID (idempotency key)
  customer_email  TEXT NOT NULL,
  product_id      TEXT NOT NULL,            -- Paddle product ID (FK to products.product_id)
  product_name    TEXT NOT NULL,
  amount_usd      REAL,
  currency        TEXT DEFAULT 'USD',
  paddle_status   TEXT DEFAULT 'completed', -- completed | refunded | disputed
  download_token  TEXT UNIQUE NOT NULL,     -- 64-char hex token
  download_count  INTEGER DEFAULT 0,
  download_limit  INTEGER DEFAULT 3,
  download_expiry TEXT NOT NULL,            -- ISO 8601 datetime
  email_sent      INTEGER DEFAULT 0,         -- 1 after delivery email succeeds; 0 = retry on next webhook
  created_at      TEXT DEFAULT (datetime('now')),
  updated_at      TEXT DEFAULT (datetime('now')),
);

CREATE INDEX IF NOT EXISTS idx_orders_download_token ON orders (download_token);
CREATE INDEX IF NOT EXISTS idx_orders_transaction_id ON orders (transaction_id);
CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON orders (customer_email);

-- ─── Seed ────────────────────────────────────────────────────────────────────
-- PLACEHOLDER: replace pro_PLACEHOLDER_STARTER_KIT with the real Paddle product
-- ID once the product is created in the Paddle Catalog, and ensure the R2
-- object key below matches the uploaded zip.
INSERT OR IGNORE INTO products (product_id, name, r2_key, active) VALUES
  ('pro_PLACEHOLDER_STARTER_KIT', 'HijiBusy AI Automation Starter Kit', 'products/hijibusy-ai-automation-starter-kit-v1.0.0.zip', 1);
