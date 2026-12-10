PRAGMA foreign_keys = ON;

-- Core schema v1. SQLite-compatible; D1 deployment is a later owner-approved step.
CREATE TABLE IF NOT EXISTS members (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE,
  phone TEXT UNIQUE,
  display_name TEXT,
  password_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','active','suspended','deleted')),
  email_verified_at TEXT,
  phone_verified_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  last_login_at TEXT
);

CREATE TABLE IF NOT EXISTS member_sessions (
  id TEXT PRIMARY KEY,
  member_id TEXT NOT NULL REFERENCES members(id),
  session_token_hash TEXT NOT NULL UNIQUE,
  device_label TEXT,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  revoked_at TEXT,
  last_seen_at TEXT
);

CREATE TABLE IF NOT EXISTS member_consents (
  id TEXT PRIMARY KEY,
  member_id TEXT NOT NULL REFERENCES members(id),
  policy_version TEXT NOT NULL,
  consent_type TEXT NOT NULL,
  granted INTEGER NOT NULL CHECK(granted IN (0,1)),
  recorded_at TEXT NOT NULL,
  withdrawn_at TEXT
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  price_vnd INTEGER NOT NULL CHECK(price_vnd >= 0),
  access_type TEXT NOT NULL CHECK(access_type IN ('lifetime','subscription','quote')),
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','active','retired')),
  description TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS content_items (
  id TEXT PRIMARY KEY,
  domain_id TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  summary TEXT,
  tradition TEXT,
  source_status TEXT NOT NULL DEFAULT 'UNVERIFIED_LEAD',
  publication_status TEXT NOT NULL DEFAULT 'draft' CHECK(publication_status IN ('draft','review','published','archived')),
  preview_policy TEXT NOT NULL DEFAULT 'none',
  product_id TEXT REFERENCES products(id),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS content_versions (
  id TEXT PRIMARY KEY,
  content_id TEXT NOT NULL REFERENCES content_items(id),
  version_no INTEGER NOT NULL,
  layer_type TEXT NOT NULL CHECK(layer_type IN ('original_scan','diplomatic_transcription','normalized_transcription','transliteration','translation','commentary','practice_note')),
  storage_key TEXT,
  text_body TEXT,
  checksum_sha256 TEXT,
  rights_status TEXT NOT NULL DEFAULT 'review_required',
  created_by TEXT,
  created_at TEXT NOT NULL,
  UNIQUE(content_id, version_no, layer_type)
);

CREATE TABLE IF NOT EXISTS content_sources (
  id TEXT PRIMARY KEY,
  content_id TEXT NOT NULL REFERENCES content_items(id),
  source_name TEXT NOT NULL,
  source_url TEXT,
  catalogue_id TEXT,
  edition TEXT,
  page_reference TEXT,
  access_date TEXT,
  rights_note TEXT,
  source_status TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  member_id TEXT NOT NULL REFERENCES members(id),
  order_code TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','paid','failed','expired','refunded','manual_review')),
  currency TEXT NOT NULL DEFAULT 'VND',
  total_vnd INTEGER NOT NULL CHECK(total_vnd > 0),
  created_at TEXT NOT NULL,
  expires_at TEXT,
  paid_at TEXT
);

CREATE TABLE IF NOT EXISTS order_items (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES orders(id),
  product_id TEXT NOT NULL REFERENCES products(id),
  product_name_snapshot TEXT NOT NULL,
  unit_price_vnd INTEGER NOT NULL CHECK(unit_price_vnd >= 0),
  quantity INTEGER NOT NULL DEFAULT 1 CHECK(quantity > 0)
);

CREATE TABLE IF NOT EXISTS payment_events (
  id TEXT PRIMARY KEY,
  order_id TEXT REFERENCES orders(id),
  provider TEXT NOT NULL,
  provider_transaction_id TEXT NOT NULL,
  receiving_account_ref TEXT,
  amount_vnd INTEGER NOT NULL,
  direction TEXT NOT NULL,
  raw_event_redacted TEXT,
  signature_verified INTEGER NOT NULL DEFAULT 0 CHECK(signature_verified IN (0,1)),
  processed_at TEXT,
  received_at TEXT NOT NULL,
  UNIQUE(provider, provider_transaction_id)
);

CREATE TABLE IF NOT EXISTS entitlements (
  id TEXT PRIMARY KEY,
  member_id TEXT NOT NULL REFERENCES members(id),
  product_id TEXT NOT NULL REFERENCES products(id),
  order_id TEXT REFERENCES orders(id),
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','revoked','expired')),
  granted_at TEXT NOT NULL,
  expires_at TEXT,
  UNIQUE(member_id, product_id, order_id)
);

CREATE TABLE IF NOT EXISTS admin_roles (
  member_id TEXT NOT NULL REFERENCES members(id),
  role TEXT NOT NULL CHECK(role IN ('OWNER','CONTENT_EDITOR','REVIEWER','SUPPORT','FINANCE')),
  granted_by TEXT,
  granted_at TEXT NOT NULL,
  PRIMARY KEY(member_id, role)
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  actor_member_id TEXT REFERENCES members(id),
  action TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id TEXT,
  reason TEXT,
  before_json TEXT,
  after_json TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS member_devices (
  id TEXT PRIMARY KEY,
  member_id TEXT NOT NULL REFERENCES members(id),
  device_label TEXT,
  first_seen_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL,
  revoked_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_sessions_member ON member_sessions(member_id);
CREATE INDEX IF NOT EXISTS idx_content_domain_status ON content_items(domain_id, publication_status);
CREATE INDEX IF NOT EXISTS idx_versions_content ON content_versions(content_id);
CREATE INDEX IF NOT EXISTS idx_orders_member_status ON orders(member_id, status);
CREATE INDEX IF NOT EXISTS idx_payment_order ON payment_events(order_id);
CREATE INDEX IF NOT EXISTS idx_entitlements_member_status ON entitlements(member_id, status);
CREATE INDEX IF NOT EXISTS idx_audit_target ON audit_logs(target_type, target_id);

INSERT OR IGNORE INTO products(id,slug,name,price_vnd,access_type,status,description,created_at,updated_at)
VALUES
('LIB-VAN-KHAN-LIFETIME','thu-vien-van-khan','Thư viện văn khấn trọn đời',200000,'lifetime','active','Phạm vi thư viện văn khấn được công bố; chỉ cấp quyền sau khi xác minh thanh toán.','2026-12-10T00:00:00Z','2026-12-10T00:00:00Z'),
('LIB-KHOA-NGHI-COMMON-LIFETIME','thu-vien-khoa-nghi-thong-thuong','Thư viện khoa nghi thông thường trọn đời',1990000,'lifetime','active','Không bao gồm khoa nghi chuyên sâu, đại đàn hoặc dịch vụ trực tiếp.','2026-12-10T00:00:00Z','2026-12-10T00:00:00Z');
