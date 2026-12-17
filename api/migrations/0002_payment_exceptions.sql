CREATE TABLE IF NOT EXISTS payment_exceptions (
  id TEXT PRIMARY KEY,
  provider TEXT NOT NULL,
  provider_transaction_id TEXT NOT NULL,
  reason TEXT NOT NULL,
  order_code TEXT,
  amount_vnd INTEGER,
  receiving_account_ref TEXT,
  payload_redacted TEXT,
  received_at TEXT NOT NULL,
  reviewed_at TEXT,
  reviewed_by TEXT,
  resolution_note TEXT,
  UNIQUE(provider, provider_transaction_id)
);
CREATE INDEX IF NOT EXISTS idx_payment_exceptions_review ON payment_exceptions(reviewed_at, received_at);
