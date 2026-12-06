-- Shipsite site event record (owner-accounts.md, section "Events")
-- Applies to the D1 database bound as DB (preview and production).
CREATE TABLE IF NOT EXISTS shipsite_events (
  id TEXT PRIMARY KEY, -- 'evt_' + 16 hex chars
  name TEXT NOT NULL,
  path TEXT NOT NULL,
  props TEXT,          -- JSON object serialized as text
  occurred_at TEXT NOT NULL -- ISO 8601 timestamp
);

CREATE INDEX IF NOT EXISTS idx_shipsite_events_name_occurred
  ON shipsite_events (name, occurred_at);
