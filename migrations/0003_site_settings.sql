-- The site's own settings, stored in the D1 the Worker already binds.
-- Applied beside the site's other migrations (after 0001 and 0002).

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT
);

-- The Clarity project id this change supplies, stored once as the site's
-- own setting (no lib/site-config.json is created).
INSERT INTO site_settings (key, value)
VALUES ('clarity_project_id', 'yourface.online')
ON CONFLICT(key) DO UPDATE SET value = excluded.value;
