-- HijiBusy Commerce — D1 database schema
-- Apply with: wrangler d1 execute hijibusy-orders --file=schema.sql

CREATE TABLE IF NOT EXISTS orders (
  id              TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  transaction_id  TEXT UNIQUE NOT NULL,     -- Paddle transaction ID (idempotency key)
  customer_email  TEXT NOT NULL,
  product_id      TEXT NOT NULL,            -- Paddle product ID
  product_name    TEXT NOT NULL,
  amount_usd      REAL,
  currency        TEXT DEFAULT 'USD',
  paddle_status   TEXT DEFAULT 'completed', -- completed | refunded | disputed
  download_token  TEXT UNIQUE NOT NULL,     -- 64-char hex token
  download_count  INTEGER DEFAULT 0,
  download_limit  INTEGER DEFAULT 3,
  download_expiry TEXT NOT NULL,            -- ISO 8601 datetime
  created_at      TEXT DEFAULT (datetime('now')),
  updated_at      TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_orders_download_token ON orders (download_token);
CREATE INDEX IF NOT EXISTS idx_orders_transaction_id ON orders (transaction_id);
CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON orders (customer_email);
