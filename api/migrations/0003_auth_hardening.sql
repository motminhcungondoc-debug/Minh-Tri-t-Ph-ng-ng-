PRAGMA foreign_keys = ON;

-- Authentication hardening: failed attempts are keyed by one-way hashes of email/IP.
CREATE TABLE IF NOT EXISTS auth_attempts (
  id TEXT PRIMARY KEY,
  key_hash TEXT NOT NULL,
  attempted_at TEXT NOT NULL,
  succeeded INTEGER NOT NULL DEFAULT 0 CHECK(succeeded IN (0,1))
);
CREATE INDEX IF NOT EXISTS idx_auth_attempts_key_time ON auth_attempts(key_hash, attempted_at);

CREATE INDEX IF NOT EXISTS idx_member_sessions_expiry ON member_sessions(expires_at, revoked_at);
CREATE INDEX IF NOT EXISTS idx_members_email_status ON members(email, status);
