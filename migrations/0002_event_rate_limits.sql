-- Shared across Pages isolates; no visitor address is stored in plaintext.
CREATE TABLE IF NOT EXISTS shipsite_event_rate_limits (
  visitor TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL
);
