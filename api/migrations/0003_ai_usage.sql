CREATE TABLE IF NOT EXISTS ai_usage_daily (
  usage_date TEXT PRIMARY KEY,
  request_count INTEGER NOT NULL DEFAULT 0 CHECK (request_count >= 0),
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_usage_actor_daily (
  usage_date TEXT NOT NULL,
  actor_hash TEXT NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0 CHECK (request_count >= 0),
  updated_at TEXT NOT NULL,
  PRIMARY KEY (usage_date, actor_hash)
);

CREATE INDEX IF NOT EXISTS idx_ai_usage_actor_daily_date
  ON ai_usage_actor_daily(usage_date);
